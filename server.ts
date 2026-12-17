import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  completeLessonForUser,
  createFeedbackRecord,
  createRecommendationByHelper,
  deleteAnnouncementRecord,
  deleteLessonRecord,
  deleteQuizRecord,
  generateFamilyCodeForUser,
  getAdminAnalyticsAndLists,
  getAdminCredentialHash,
  getAllAnnouncements,
  getAllLessons,
  getAllQuizzes,
  getLinkedLearnersForHelper,
  getOrCreateFirebaseUser,
  getTranslationOverridesMap,
  insertAnnouncementRecord,
  linkFamilyHelper,
  recordQuizAttemptForUser,
  revokeFamilyAccessForLearner,
  setAdminCredentialHash,
  updateFeedbackStatusRecord,
  updateUserPreferences,
  upsertLessonRecord,
  upsertQuizRecord,
  upsertTranslationOverrideRecord,
} from './src/db/repository.ts';
import { verifyFirebaseBearer } from './src/middleware/auth.ts';
import { askLearningAssistant } from './server/geminiAssistant.ts';
import type { LanguageCode, Lesson, ModuleCategoryId, Quiz, QuizQuestion, UserProfile } from './src/types.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');
const VALID_LANGS: LanguageCode[] = ['en', 'hi'];
const ALLOWED_UPLOAD_MIME: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'audio/mpeg': '.mp3',
  'audio/wav': '.wav',
  'audio/ogg': '.ogg',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
};

const RUNTIME_ADMIN_KEY =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasscode(passcode: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function constantTimeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash('sha256').update(a).digest();
  const hb = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: 'admin', role: 'admin', exp: Date.now() + 12 * 3600 * 1000 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', RUNTIME_ADMIN_KEY).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const expected = crypto.createHmac('sha256', RUNTIME_ADMIN_KEY).update(payload).digest('base64url');
  const sb = Buffer.from(sig);
  const eb = Buffer.from(expected);
  if (sb.length !== eb.length || !crypto.timingSafeEqual(sb, eb)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && Boolean(parsed.exp && parsed.exp > Date.now());
  } catch {
    return false;
  }
}

interface AuthedReq extends Request {
  uid?: string;
  email?: string;
  displayName?: string;
}

async function requireUserAuth(req: AuthedReq, res: Response, next: NextFunction): Promise<void> {
  const decoded = await verifyFirebaseBearer(req.headers.authorization);
  if (!decoded) {
    res.status(401).json({ error: 'Please sign in with Google to save your progress.' });
    return;
  }
  req.uid = decoded.uid;
  req.email = decoded.email ?? '';
  req.displayName = decoded.name ?? decoded.email?.split('@')[0] ?? 'Learner';
  next();
}

async function requireAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Administrator sign-in required.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  if (verifyAdminToken(token)) {
    next();
    return;
  }
  // Also allow Firebase-authenticated initial admin email
  const decoded = await verifyFirebaseBearer(header);
  if (decoded && decoded.email?.toLowerCase() === 'mehrishnuha@gmail.com') {
    next();
    return;
  }
  res.status(403).json({ error: 'Administrator permission required.' });
}

async function startServer(): Promise<void> {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '8mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR, { fallthrough: true, index: false }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Public curriculum bootstrap from PostgreSQL
  app.get('/api/bootstrap', async (_req, res) => {
    try {
      const [lessonsList, quizzesList, announcementsList, translationsMap] = await Promise.all([
        getAllLessons(),
        getAllQuizzes(),
        getAllAnnouncements(),
        getTranslationOverridesMap(),
      ]);
      res.json({
        lessons: lessonsList,
        quizzes: quizzesList,
        announcements: announcementsList,
        translationOverrides: translationsMap,
      });
    } catch (err) {
      console.error('Bootstrap error:', err);
      res.status(500).json({ error: 'Could not load curriculum.' });
    }
  });

  // Sync Firebase Auth user into PostgreSQL atomically
  app.post('/api/auth/sync', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      const { preferredLanguage, role } = req.body as {
        preferredLanguage?: LanguageCode;
        role?: 'learner' | 'family';
      };
      const lang = preferredLanguage && VALID_LANGS.includes(preferredLanguage) ? preferredLanguage : 'en';
      const chosenRole = role === 'family' ? 'family' : 'learner';
      const user = await getOrCreateFirebaseUser(
        req.uid!,
        req.email!,
        req.displayName!,
        lang,
        chosenRole
      );
      res.json({ user });
    } catch (err) {
      console.error('Auth sync error:', err);
      res.status(500).json({ error: 'Could not sync user account.' });
    }
  });

  app.get('/api/auth/me', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      const user = await getOrCreateFirebaseUser(req.uid!, req.email!, req.displayName!);
      res.json({ user });
    } catch (err) {
      console.error('Auth me error:', err);
      res.status(500).json({ error: 'Could not load profile.' });
    }
  });

  // Admin Passcode status & claim flow backed by PostgreSQL app_settings
  app.get('/api/auth/admin-status', async (_req, res) => {
    try {
      const envSet = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
      const dbHash = await getAdminCredentialHash();
      res.json({
        configured: envSet || Boolean(dbHash),
        canClaim: !envSet && !dbHash,
      });
    } catch (err) {
      console.error('Admin status error:', err);
      res.status(500).json({ error: 'Could not verify admin status.' });
    }
  });

  app.post('/api/auth/claim-admin', async (req, res) => {
    try {
      const envSet = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
      const dbHash = await getAdminCredentialHash();
      if (envSet || dbHash) {
        res.status(409).json({ error: 'Administrator passcode is already configured.' });
        return;
      }
      const { passcode } = req.body as { passcode?: string };
      if (typeof passcode !== 'string' || passcode.trim().length < 6) {
        res.status(400).json({ error: 'Choose an admin passcode of at least 6 characters.' });
        return;
      }
      await setAdminCredentialHash(hashPasscode(passcode.trim()));
      res.status(201).json({ token: signAdminToken() });
    } catch (err) {
      console.error('Claim admin error:', err);
      res.status(500).json({ error: 'Could not claim administrator access.' });
    }
  });

  app.post('/api/auth/admin-login', async (req, res) => {
    try {
      const { passcode } = req.body as { passcode?: string };
      if (typeof passcode !== 'string' || !passcode.trim()) {
        res.status(400).json({ error: 'Please enter the administrator passcode.' });
        return;
      }
      const envPass = process.env.ADMIN_PASSCODE?.trim();
      let valid = false;
      if (envPass) {
        valid = constantTimeEqual(passcode.trim(), envPass);
      } else {
        const dbHash = await getAdminCredentialHash();
        if (dbHash) valid = verifyPasscode(passcode.trim(), dbHash);
      }
      if (!valid) {
        res.status(401).json({ error: 'Incorrect administrator passcode.' });
        return;
      }
      res.json({ token: signAdminToken() });
    } catch (err) {
      console.error('Admin login error:', err);
      res.status(500).json({ error: 'Could not sign in.' });
    }
  });

  app.patch('/api/profile/preferences', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      const body = req.body as Partial<UserProfile>;
      const user = await updateUserPreferences(req.uid!, {
        preferredLanguage:
          body.preferredLanguage && VALID_LANGS.includes(body.preferredLanguage)
            ? body.preferredLanguage
            : undefined,
        textScale: body.textScale,
        highContrast: body.highContrast,
        speechRate: body.speechRate,
        allowFamilyView: body.allowFamilyView,
        allowFamilyRecommend: body.allowFamilyRecommend,
        role: body.role === 'family' || body.role === 'learner' ? body.role : undefined,
      });
      res.json({ user });
    } catch (err) {
      console.error('Update preferences error:', err);
      res.status(500).json({ error: 'Could not save preferences.' });
    }
  });

  app.post('/api/progress/complete', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      const { lessonId } = req.body as { lessonId?: string };
      if (!lessonId || typeof lessonId !== 'string') {
        res.status(400).json({ error: 'Lesson ID is required.' });
        return;
      }
      await getOrCreateFirebaseUser(req.uid!, req.email!, req.displayName!);
      const user = await completeLessonForUser(req.uid!, lessonId);
      res.json({ user });
    } catch (err) {
      console.error('Complete lesson error:', err);
      res.status(500).json({ error: 'Could not save lesson progress.' });
    }
  });

  app.post('/api/quizzes/submit', async (req, res) => {
    try {
      const { quizId, answers } = req.body as { quizId?: string; answers?: number[] };
      const allQuizzes = await getAllQuizzes();
      const quiz = allQuizzes.find((q) => q.id === quizId);
      if (!quiz || !Array.isArray(answers)) {
        res.status(400).json({ error: 'Valid quiz and answers are required.' });
        return;
      }

      let score = 0;
      const results = quiz.questions.map((q, idx) => {
        const selected = typeof answers[idx] === 'number' ? answers[idx] : -1;
        const isCorrect = selected === q.correctIndex;
        if (isCorrect) score += 1;
        return {
          questionId: q.id,
          selectedIndex: selected,
          correctIndex: q.correctIndex,
          isCorrect,
          explanation: q.explanation,
        };
      });

      let updatedUser: UserProfile | undefined;
      const decoded = await verifyFirebaseBearer(req.headers.authorization);
      if (decoded) {
        await getOrCreateFirebaseUser(
          decoded.uid,
          decoded.email ?? '',
          decoded.name ?? 'Learner'
        );
        updatedUser = await recordQuizAttemptForUser(
          decoded.uid,
          quiz.id,
          score,
          quiz.questions.length
        );
      }

      res.json({
        quizId: quiz.id,
        score,
        total: quiz.questions.length,
        results,
        user: updatedUser,
      });
    } catch (err) {
      console.error('Submit quiz error:', err);
      res.status(500).json({ error: 'Could not grade quiz.' });
    }
  });

  app.post('/api/assistant/ask', async (req, res) => {
    try {
      const { question, language } = req.body as { question?: string; language?: LanguageCode };
      const cleanQ = typeof question === 'string' ? question.trim() : '';
      const lang: LanguageCode = language && VALID_LANGS.includes(language) ? language : 'en';
      if (cleanQ.length < 2 || cleanQ.length > 400) {
        res.status(400).json({ error: 'Please ask a short, clear question.' });
        return;
      }
      const allLessons = await getAllLessons();
      const reply = await askLearningAssistant(cleanQ, lang, allLessons);
      res.json(reply);
    } catch (err) {
      console.error('Assistant error:', err);
      res.status(500).json({ error: 'Voice assistant is resting right now. Please try again.' });
    }
  });

  app.post('/api/feedback', async (req, res) => {
    try {
      const { userName, contact, language, type, message } = req.body as {
        userName?: string;
        contact?: string;
        language?: LanguageCode;
        type?: 'feedback' | 'help';
        message?: string;
      };
      const cleanMsg = typeof message === 'string' ? message.trim() : '';
      if (cleanMsg.length < 3 || cleanMsg.length > 1000) {
        res.status(400).json({ error: 'Please write a short message (3 to 1000 characters).' });
        return;
      }
      const decoded = await verifyFirebaseBearer(req.headers.authorization);
      const item = await createFeedbackRecord({
        userUid: decoded?.uid,
        userName: typeof userName === 'string' && userName.trim() ? userName.trim() : 'Guest Learner',
        contact: typeof contact === 'string' ? contact.trim() : undefined,
        language: language && VALID_LANGS.includes(language) ? language : 'en',
        type: type === 'feedback' ? 'feedback' : 'help',
        message: cleanMsg,
      });
      res.status(201).json({ item });
    } catch (err) {
      console.error('Feedback error:', err);
      res.status(500).json({ error: 'Could not submit your message.' });
    }
  });

  // Family & Volunteer Support Routes
  app.post('/api/family/generate-code', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      await getOrCreateFirebaseUser(req.uid!, req.email!, req.displayName!);
      const user = await generateFamilyCodeForUser(req.uid!);
      res.json({ familyCode: user.familyCode, user });
    } catch (err) {
      console.error('Generate family code error:', err);
      res.status(500).json({ error: 'Could not generate invite code.' });
    }
  });

  app.post('/api/family/link', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      const { code } = req.body as { code?: string };
      const cleanCode = typeof code === 'string' ? code.trim().toUpperCase() : '';
      if (!cleanCode) {
        res.status(400).json({ error: 'Please enter the learner’s Invite Code.' });
        return;
      }
      await getOrCreateFirebaseUser(req.uid!, req.email!, req.displayName!, 'en', 'family');
      const result = await linkFamilyHelper(req.uid!, cleanCode);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Could not link learner.' });
    }
  });

  app.get('/api/family/learners', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      const learners = await getLinkedLearnersForHelper(req.uid!);
      res.json({ learners });
    } catch (err) {
      console.error('Linked learners error:', err);
      res.status(500).json({ error: 'Could not load linked learners.' });
    }
  });

  app.post('/api/family/recommend', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      const { learnerId, lessonId, note, setLanguage } = req.body as {
        learnerId?: string;
        lessonId?: string;
        note?: string;
        setLanguage?: LanguageCode;
      };
      if (!learnerId) {
        res.status(400).json({ error: 'Learner ID is required.' });
        return;
      }
      await createRecommendationByHelper(
        req.uid!,
        learnerId,
        lessonId,
        note,
        setLanguage && VALID_LANGS.includes(setLanguage) ? setLanguage : undefined
      );
      res.json({ ok: true });
    } catch (err) {
      res.status(403).json({
        error: err instanceof Error ? err.message : 'Could not save recommendation.',
      });
    }
  });

  app.post('/api/family/revoke', requireUserAuth, async (req: AuthedReq, res) => {
    try {
      const user = await revokeFamilyAccessForLearner(req.uid!);
      res.json({ user });
    } catch (err) {
      console.error('Revoke error:', err);
      res.status(500).json({ error: 'Could not revoke family access.' });
    }
  });

  // Administrator Dashboard Routes
  app.get('/api/admin/overview', requireAdmin, async (_req, res) => {
    try {
      const data = await getAdminAnalyticsAndLists();
      res.json(data);
    } catch (err) {
      console.error('Admin overview error:', err);
      res.status(500).json({ error: 'Could not load admin analytics.' });
    }
  });

  app.post('/api/admin/lessons', requireAdmin, async (req, res) => {
    try {
      const body = req.body as Partial<Lesson>;
      if (!body.title?.en || !body.category || !body.summary?.en) {
        res.status(400).json({ error: 'Category, English title, and summary are required.' });
        return;
      }
      const existing = await getAllLessons();
      const lesson: Lesson = {
        id: `custom_${crypto.randomUUID().slice(0, 6)}`,
        category: body.category as ModuleCategoryId,
        order: Number(body.order || existing.length + 1),
        title: {
          en: body.title.en.trim(),
          hi: body.title.hi?.trim() || body.title.en.trim(),
        },
        summary: {
          en: body.summary.en.trim(),
          hi: body.summary.hi?.trim() || body.summary.en.trim(),
        },
        steps: {
          en: body.steps?.en?.length ? body.steps.en : ['Open the app calmly and follow on-screen buttons.'],
          hi: body.steps?.hi?.length ? body.steps.hi : body.steps?.en ?? ['ऐप खोलें और निर्देशों का पालन करें।'],
        },
        imageUrl: body.imageUrl,
        audioUrl: body.audioUrl,
        videoUrl: body.videoUrl,
        appVersion: body.appVersion || '2026.2',
        lastReviewed: new Date().toISOString().slice(0, 10),
        isPopular: Boolean(body.isPopular),
      };
      await upsertLessonRecord(lesson);
      res.status(201).json({ lesson });
    } catch (err) {
      console.error('Create lesson error:', err);
      res.status(500).json({ error: 'Could not create lesson.' });
    }
  });

  app.put('/api/admin/lessons/:id', requireAdmin, async (req, res) => {
    try {
      const all = await getAllLessons();
      const existing = all.find((l) => l.id === req.params.id);
      if (!existing) {
        res.status(404).json({ error: 'Lesson not found.' });
        return;
      }
      const patch = req.body as Partial<Lesson>;
      const updated: Lesson = {
        ...existing,
        ...patch,
        id: existing.id,
        lastReviewed: new Date().toISOString().slice(0, 10),
      };
      await upsertLessonRecord(updated);
      res.json({ lesson: updated });
    } catch (err) {
      console.error('Update lesson error:', err);
      res.status(500).json({ error: 'Could not update lesson.' });
    }
  });

  app.delete('/api/admin/lessons/:id', requireAdmin, async (req, res) => {
    try {
      await deleteLessonRecord(req.params.id);
      res.json({ ok: true });
    } catch (err) {
      console.error('Delete lesson error:', err);
      res.status(500).json({ error: 'Could not delete lesson.' });
    }
  });

  app.post('/api/admin/quizzes', requireAdmin, async (req, res) => {
    try {
      const body = req.body as Partial<Quiz>;
      if (!body.title?.en || !body.category || !Array.isArray(body.questions) || body.questions.length === 0) {
        res.status(400).json({ error: 'Quiz category, title, and at least one question are required.' });
        return;
      }
      const cleanQuestions: QuizQuestion[] = body.questions.map((q, idx) => ({
        id: q.id || `q_${crypto.randomUUID().slice(0, 6)}_${idx}`,
        iconHint: q.iconHint || 'help-circle',
        question: {
          en: q.question?.en?.trim() || 'Question',
          hi: q.question?.hi?.trim() || q.question?.en?.trim() || 'प्रश्न',
        },
        options: {
          en: q.options?.en?.length ? q.options.en : ['Option A', 'Option B'],
          hi: q.options?.hi?.length ? q.options.hi : q.options?.en ?? ['विकल्प 1', 'विकल्प 2'],
        },
        correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
        explanation: {
          en: q.explanation?.en?.trim() || 'Good practice!',
          hi: q.explanation?.hi?.trim() || q.explanation?.en?.trim() || 'अच्छा प्रयास!',
        },
      }));
      const quiz: Quiz = {
        id: `quiz_${crypto.randomUUID().slice(0, 6)}`,
        category: body.category,
        title: {
          en: body.title.en.trim(),
          hi: body.title.hi?.trim() || body.title.en.trim(),
        },
        description: {
          en: body.description?.en?.trim() || 'Practice quiz',
          hi: body.description?.hi?.trim() || body.description?.en?.trim() || 'अभ्यास प्रश्नोत्तरी',
        },
        questions: cleanQuestions,
      };
      await upsertQuizRecord(quiz);
      res.status(201).json({ quiz });
    } catch (err) {
      console.error('Create quiz error:', err);
      res.status(500).json({ error: 'Could not create quiz.' });
    }
  });

  app.delete('/api/admin/quizzes/:id', requireAdmin, async (req, res) => {
    try {
      await deleteQuizRecord(req.params.id);
      res.json({ ok: true });
    } catch (err) {
      console.error('Delete quiz error:', err);
      res.status(500).json({ error: 'Could not delete quiz.' });
    }
  });

  app.post('/api/admin/announcements', requireAdmin, async (req, res) => {
    try {
      const { title, message, severity } = req.body as {
        title?: { en?: string; hi?: string };
        message?: { en?: string; hi?: string };
        severity?: 'info' | 'warning';
      };
      if (!title?.en || !message?.en) {
        res.status(400).json({ error: 'Announcement title and message are required.' });
        return;
      }
      const ann = {
        id: `ann_${crypto.randomUUID().slice(0, 6)}`,
        title: {
          en: title.en.trim(),
          hi: title.hi?.trim() || title.en.trim(),
        },
        message: {
          en: message.en.trim(),
          hi: message.hi?.trim() || message.en.trim(),
        },
        severity: severity === 'warning' ? ('warning' as const) : ('info' as const),
        createdAt: new Date().toISOString(),
      };
      await insertAnnouncementRecord(ann);
      res.status(201).json({ announcement: ann });
    } catch (err) {
      console.error('Announcement error:', err);
      res.status(500).json({ error: 'Could not publish announcement.' });
    }
  });

  app.delete('/api/admin/announcements/:id', requireAdmin, async (req, res) => {
    try {
      await deleteAnnouncementRecord(req.params.id);
      res.json({ ok: true });
    } catch (err) {
      console.error('Delete announcement error:', err);
      res.status(500).json({ error: 'Could not delete announcement.' });
    }
  });

  app.patch('/api/admin/feedback/:id', requireAdmin, async (req, res) => {
    try {
      const { status, adminReply } = req.body as { status?: 'open' | 'resolved'; adminReply?: string };
      await updateFeedbackStatusRecord(
        req.params.id,
        status === 'resolved' ? 'resolved' : 'open',
        typeof adminReply === 'string' ? adminReply.trim() : undefined
      );
      res.json({ ok: true });
    } catch (err) {
      console.error('Update feedback error:', err);
      res.status(500).json({ error: 'Could not update feedback.' });
    }
  });

  app.patch('/api/admin/translations', requireAdmin, async (req, res) => {
    try {
      const { language, key, value } = req.body as {
        language?: LanguageCode;
        key?: string;
        value?: string;
      };
      if (!language || !VALID_LANGS.includes(language) || !key || typeof value !== 'string') {
        res.status(400).json({ error: 'Language, key, and translation value are required.' });
        return;
      }
      await upsertTranslationOverrideRecord(language, key, value.trim());
      res.json({ ok: true });
    } catch (err) {
      console.error('Translation update error:', err);
      res.status(500).json({ error: 'Could not update translation.' });
    }
  });

  app.post('/api/admin/upload', requireAdmin, (req, res) => {
    try {
      const { mimeType, base64Data, fileName } = req.body as {
        mimeType?: string;
        base64Data?: string;
        fileName?: string;
      };
      if (!mimeType || !ALLOWED_UPLOAD_MIME[mimeType]) {
        res.status(400).json({ error: 'Unsupported file type.' });
        return;
      }
      if (!base64Data || typeof base64Data !== 'string') {
        res.status(400).json({ error: 'File data is required.' });
        return;
      }
      const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
      const buffer = Buffer.from(cleanBase64, 'base64');
      if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
        res.status(400).json({ error: 'File must be under 5 MB.' });
        return;
      }
      const ext = ALLOWED_UPLOAD_MIME[mimeType];
      const safeStem =
        path
          .basename(fileName || 'media', path.extname(fileName || ''))
          .replace(/[^a-zA-Z0-9_-]/g, '')
          .slice(0, 32) || 'media';
      const targetName = `${safeStem}_${crypto.randomUUID().slice(0, 8)}${ext}`;
      const resolved = path.resolve(UPLOADS_DIR, targetName);
      if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid upload path.' });
        return;
      }
      fs.writeFileSync(resolved, buffer);
      res.status(201).json({ url: `/uploads/${targetName}` });
    } catch (err) {
      console.error('Upload error:', err);
      res.status(500).json({ error: 'File upload failed.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Digital Saathi server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
