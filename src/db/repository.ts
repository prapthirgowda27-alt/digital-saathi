import crypto from 'node:crypto';
import { asc, desc, eq, and } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from './index.ts';
import {
  announcements,
  appSettings,
  familyLinks,
  feedback,
  lessonProgress,
  lessonRecommendations,
  lessons,
  quizAttempts,
  quizzes,
  translationOverrides,
  userBadges,
  users,
} from './schema.ts';
import {
  ALL_INITIAL_LESSONS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_QUIZZES,
} from '../data/quizzesData.ts';
import type {
  AdminAnalytics,
  FeedbackItem,
  LanguageCode,
  Lesson,
  LinkedLearnerSummary,
  ModuleCategoryId,
  Quiz,
  SafetyAnnouncement,
  TextScale,
  UserProfile,
  UserRole,
} from '../types.ts';

const INITIAL_ADMIN_EMAIL = 'mehrishnuha@gmail.com';
let seededPromise: Promise<void> | null = null;

interface MemoryStore {
  lessons: Lesson[];
  quizzes: Quiz[];
  announcements: SafetyAnnouncement[];
  translationOverrides: Record<LanguageCode, Record<string, string>>;
  users: Map<string, UserProfile>;
  familyLinks: Array<{ learnerUid: string; helperUid: string }>;
  feedback: FeedbackItem[];
  adminCredentialHash: string | null;
}

const memStore: MemoryStore = {
  lessons: [...ALL_INITIAL_LESSONS],
  quizzes: [...INITIAL_QUIZZES],
  announcements: [...INITIAL_ANNOUNCEMENTS],
  translationOverrides: { en: {}, hi: {} },
  users: new Map(),
  familyLinks: [],
  feedback: [],
  adminCredentialHash: null,
};

function syncMemoryBadges(profile: UserProfile): void {
  const completedSet = new Set(profile.completedLessons);
  const quizIds = new Set(Object.keys(profile.quizScores));
  const badges = new Set(profile.badges);

  if (completedSet.size >= 1) badges.add('first_step');
  if (memStore.lessons.filter((l) => l.category === 'smartphone' && completedSet.has(l.id)).length >= 5) {
    badges.add('smartphone_star');
  }
  if (
    memStore.lessons.filter((l) => l.category === 'upi' && completedSet.has(l.id)).length >= 3 ||
    quizIds.has('quiz-upi')
  ) {
    badges.add('upi_guardian');
  }
  if (
    memStore.lessons.filter((l) => l.category === 'safety' && completedSet.has(l.id)).length >= 3 ||
    quizIds.has('quiz-safety')
  ) {
    badges.add('cyber_shield');
  }
  if (quizIds.size >= 1) badges.add('quiz_champion');

  profile.badges = Array.from(badges);
}

export async function ensureSeeded(): Promise<void> {
  if (!isDatabaseConfigured()) {
    return;
  }
  const db = getDb();
  if (!seededPromise) {
    seededPromise = (async () => {
      try {
        const existingLessons = await db.select({ id: lessons.id }).from(lessons).limit(1);
        if (existingLessons.length === 0) {
          for (const l of ALL_INITIAL_LESSONS) {
            await db
              .insert(lessons)
              .values({
                id: l.id,
                category: l.category,
                orderIndex: l.order,
                subGroup: l.subGroup ?? null,
                titleJson: l.title,
                summaryJson: l.summary,
                stepsJson: l.steps,
                androidTipJson: l.androidTip ?? null,
                iphoneTipJson: l.iphoneTip ?? null,
                officialUrl: l.officialUrl ?? null,
                imageUrl: l.imageUrl ?? null,
                audioUrl: l.audioUrl ?? null,
                videoUrl: l.videoUrl ?? null,
                practiceId: l.practiceId ?? null,
                appVersion: l.appVersion,
                lastReviewed: l.lastReviewed,
                isPopular: Boolean(l.isPopular),
              })
              .onConflictDoNothing();
          }
        }

        const existingQuizzes = await db.select({ id: quizzes.id }).from(quizzes).limit(1);
        if (existingQuizzes.length === 0) {
          for (const q of INITIAL_QUIZZES) {
            await db
              .insert(quizzes)
              .values({
                id: q.id,
                category: q.category,
                titleJson: q.title,
                descriptionJson: q.description,
                questionsJson: q.questions,
              })
              .onConflictDoNothing();
          }
        }

        const existingAnn = await db.select({ id: announcements.id }).from(announcements).limit(1);
        if (existingAnn.length === 0) {
          for (const a of INITIAL_ANNOUNCEMENTS) {
            await db
              .insert(announcements)
              .values({
                id: a.id,
                titleJson: a.title,
                messageJson: a.message,
                severity: a.severity,
              })
              .onConflictDoNothing();
          }
        }
      } catch (err) {
        seededPromise = null;
        console.error('Failed to seed PostgreSQL database:', err);
        throw new Error('Database initialization failed. Please try again.', { cause: err });
      }
    })();
  }
  return seededPromise;
}

function mapLessonRow(row: typeof lessons.$inferSelect): Lesson {
  return {
    id: row.id,
    category: row.category as ModuleCategoryId,
    order: row.orderIndex,
    subGroup: row.subGroup ?? undefined,
    title: row.titleJson,
    summary: row.summaryJson,
    steps: row.stepsJson,
    androidTip: row.androidTipJson ?? undefined,
    iphoneTip: row.iphoneTipJson ?? undefined,
    officialUrl: row.officialUrl ?? undefined,
    imageUrl: row.imageUrl ?? undefined,
    audioUrl: row.audioUrl ?? undefined,
    videoUrl: row.videoUrl ?? undefined,
    practiceId: row.practiceId ?? undefined,
    appVersion: row.appVersion,
    lastReviewed: row.lastReviewed,
    isPopular: row.isPopular,
  };
}

export async function getAllLessons(): Promise<Lesson[]> {
  if (!isDatabaseConfigured()) {
    return [...memStore.lessons].sort((a, b) => a.order - b.order);
  }
  try {
    await ensureSeeded();
    const db = getDb();
    const rows = await db.select().from(lessons).orderBy(asc(lessons.orderIndex));
    return rows.map(mapLessonRow);
  } catch (err) {
    console.error('Query lessons failed:', err);
    throw new Error('Database query failed. Please try again.', { cause: err });
  }
}

export async function getAllQuizzes(): Promise<Quiz[]> {
  if (!isDatabaseConfigured()) {
    return [...memStore.quizzes];
  }
  try {
    await ensureSeeded();
    const db = getDb();
    const rows = await db.select().from(quizzes);
    return rows.map((r) => ({
      id: r.id,
      category: r.category as Quiz['category'],
      title: r.titleJson,
      description: r.descriptionJson,
      questions: r.questionsJson,
    }));
  } catch (err) {
    console.error('Query quizzes failed:', err);
    throw new Error('Database query failed. Please try again.', { cause: err });
  }
}

export async function getAllAnnouncements(): Promise<SafetyAnnouncement[]> {
  if (!isDatabaseConfigured()) {
    return [...memStore.announcements];
  }
  try {
    await ensureSeeded();
    const db = getDb();
    const rows = await db.select().from(announcements).orderBy(desc(announcements.createdAt));
    return rows.map((r) => ({
      id: r.id,
      title: r.titleJson,
      message: r.messageJson,
      severity: r.severity === 'warning' ? 'warning' : 'info',
      createdAt: r.createdAt.toISOString(),
    }));
  } catch (err) {
    console.error('Query announcements failed:', err);
    throw new Error('Database query failed. Please try again.', { cause: err });
  }
}

export async function getTranslationOverridesMap(): Promise<
  Record<LanguageCode, Record<string, string>>
> {
  if (!isDatabaseConfigured()) {
    return {
      en: { ...memStore.translationOverrides.en },
      hi: { ...memStore.translationOverrides.hi },
    };
  }
  try {
    const db = getDb();
    const rows = await db.select().from(translationOverrides);
    const map: Record<LanguageCode, Record<string, string>> = { en: {}, hi: {} };
    for (const r of rows) {
      const lang = r.language as LanguageCode;
      if (map[lang]) map[lang][r.key] = r.value;
    }
    return map;
  } catch (err) {
    console.error('Query translations failed:', err);
    throw new Error('Database query failed. Please try again.', { cause: err });
  }
}

export async function getOrCreateFirebaseUser(
  uid: string,
  email: string,
  name: string,
  preferredLanguage: LanguageCode = 'en',
  requestedRole: 'learner' | 'family' = 'learner'
): Promise<UserProfile> {
  const cleanEmail = email.trim().toLowerCase();
  if (!isDatabaseConfigured()) {
    const existing = memStore.users.get(uid);
    const isInitialAdmin = cleanEmail === INITIAL_ADMIN_EMAIL;
    const assignedRole: UserRole =
      existing?.role === 'admin' || isInitialAdmin
        ? 'admin'
        : existing?.role === 'family' || requestedRole === 'family'
        ? 'family'
        : 'learner';
    const nowIso = new Date().toISOString();
    const profile: UserProfile = existing
      ? {
          ...existing,
          contact: cleanEmail,
          role: assignedRole,
          lastActiveAt: nowIso,
        }
      : {
          id: uid,
          name: name.trim() || 'Digital Saathi Learner',
          contact: cleanEmail,
          role: assignedRole,
          preferredLanguage,
          textScale: 'large',
          highContrast: false,
          speechRate: 0.9,
          completedLessons: [],
          badges: [],
          quizScores: {},
          allowFamilyView: true,
          allowFamilyRecommend: true,
          recommendedLessons: [],
          linkedLearnerIds: [],
          createdAt: nowIso,
          lastActiveAt: nowIso,
        };
    memStore.users.set(uid, profile);
    return profile;
  }

  try {
    const db = getDb();
    const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    const isInitialAdmin = cleanEmail === INITIAL_ADMIN_EMAIL;
    const assignedRole: UserRole =
      existing[0]?.role === 'admin' || isInitialAdmin
        ? 'admin'
        : existing[0]?.role === 'family' || requestedRole === 'family'
        ? 'family'
        : 'learner';

    const upserted = await db
      .insert(users)
      .values({
        uid,
        name: name.trim() || 'Digital Saathi Learner',
        email: cleanEmail,
        role: assignedRole,
        preferredLanguage,
        lastActiveAt: new Date(),
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: cleanEmail,
          lastActiveAt: new Date(),
        },
      })
      .returning();

    return await buildUserProfile(upserted[0]);
  } catch (err) {
    console.error('User upsert failed:', err);
    throw new Error('Could not sync user account.', { cause: err });
  }
}

export async function buildUserProfile(row: typeof users.$inferSelect): Promise<UserProfile> {
  const db = getDb();
  const [progRows, badgeRows, quizRows, recRows, linkRows] = await Promise.all([
    db.select().from(lessonProgress).where(eq(lessonProgress.userUid, row.uid)),
    db.select().from(userBadges).where(eq(userBadges.userUid, row.uid)),
    db
      .select()
      .from(quizAttempts)
      .where(eq(quizAttempts.userUid, row.uid))
      .orderBy(desc(quizAttempts.completedAt)),
    db
      .select()
      .from(lessonRecommendations)
      .where(eq(lessonRecommendations.learnerUid, row.uid))
      .orderBy(desc(lessonRecommendations.createdAt)),
    db.select().from(familyLinks).where(eq(familyLinks.helperUid, row.uid)),
  ]);

  const quizScores: UserProfile['quizScores'] = {};
  for (const qa of quizRows) {
    if (!quizScores[qa.quizId]) {
      quizScores[qa.quizId] = {
        score: qa.score,
        total: qa.total,
        completedAt: qa.completedAt.toISOString(),
      };
    }
  }

  return {
    id: row.uid,
    name: row.name,
    contact: row.email,
    role: row.role as UserRole,
    preferredLanguage: row.preferredLanguage === 'hi' ? 'hi' : 'en',
    textScale: row.textScale as TextScale,
    highContrast: row.highContrast,
    speechRate: row.speechRate,
    completedLessons: progRows.map((p) => p.lessonId),
    badges: badgeRows.map((b) => b.badgeId),
    quizScores,
    familyCode: row.familyCode ?? undefined,
    allowFamilyView: row.allowFamilyView,
    allowFamilyRecommend: row.allowFamilyRecommend,
    recommendedLessons: recRows.map((r) => ({
      lessonId: r.lessonId,
      recommendedBy: r.recommendedBy,
      note: r.note ?? undefined,
      createdAt: r.createdAt.toISOString(),
    })),
    linkedLearnerIds: linkRows.map((l) => l.learnerUid),
    createdAt: row.createdAt.toISOString(),
    lastActiveAt: row.lastActiveAt.toISOString(),
  };
}

export async function updateUserPreferences(
  uid: string,
  patch: Partial<{
    preferredLanguage: LanguageCode;
    textScale: TextScale;
    highContrast: boolean;
    speechRate: number;
    allowFamilyView: boolean;
    allowFamilyRecommend: boolean;
    role: 'learner' | 'family';
  }>
): Promise<UserProfile> {
  if (!isDatabaseConfigured()) {
    const existing = memStore.users.get(uid);
    if (!existing) throw new Error('User not found.');
    const updated: UserProfile = {
      ...existing,
      preferredLanguage: patch.preferredLanguage ?? existing.preferredLanguage,
      textScale: patch.textScale ?? existing.textScale,
      highContrast: typeof patch.highContrast === 'boolean' ? patch.highContrast : existing.highContrast,
      speechRate: typeof patch.speechRate === 'number' ? patch.speechRate : existing.speechRate,
      allowFamilyView:
        typeof patch.allowFamilyView === 'boolean' ? patch.allowFamilyView : existing.allowFamilyView,
      allowFamilyRecommend:
        typeof patch.allowFamilyRecommend === 'boolean'
          ? patch.allowFamilyRecommend
          : existing.allowFamilyRecommend,
      role: patch.role === 'learner' || patch.role === 'family' ? patch.role : existing.role,
      lastActiveAt: new Date().toISOString(),
    };
    memStore.users.set(uid, updated);
    return updated;
  }

  try {
    const db = getDb();
    const updateSet: Record<string, unknown> = { lastActiveAt: new Date() };
    if (patch.preferredLanguage) updateSet.preferredLanguage = patch.preferredLanguage;
    if (patch.textScale) updateSet.textScale = patch.textScale;
    if (typeof patch.highContrast === 'boolean') updateSet.highContrast = patch.highContrast;
    if (typeof patch.speechRate === 'number') updateSet.speechRate = patch.speechRate;
    if (typeof patch.allowFamilyView === 'boolean') updateSet.allowFamilyView = patch.allowFamilyView;
    if (typeof patch.allowFamilyRecommend === 'boolean') {
      updateSet.allowFamilyRecommend = patch.allowFamilyRecommend;
    }
    if (patch.role === 'learner' || patch.role === 'family') {
      updateSet.role = patch.role;
    }

    const updated = await db
      .update(users)
      .set(updateSet)
      .where(eq(users.uid, uid))
      .returning();
    if (!updated[0]) throw new Error('User not found.');
    return await buildUserProfile(updated[0]);
  } catch (err) {
    console.error('Update preferences failed:', err);
    throw new Error('Could not save preferences.', { cause: err });
  }
}

export async function syncBadgesForUser(uid: string): Promise<void> {
  if (!isDatabaseConfigured()) {
    const profile = memStore.users.get(uid);
    if (profile) syncMemoryBadges(profile);
    return;
  }
  const db = getDb();
  const [progRows, quizRows, allLessonRows] = await Promise.all([
    db.select().from(lessonProgress).where(eq(lessonProgress.userUid, uid)),
    db.select().from(quizAttempts).where(eq(quizAttempts.userUid, uid)),
    db.select({ id: lessons.id, category: lessons.category }).from(lessons),
  ]);

  const completedSet = new Set(progRows.map((p) => p.lessonId));
  const quizIds = new Set(quizRows.map((q) => q.quizId));

  const toAward: string[] = [];
  if (completedSet.size >= 1) toAward.push('first_step');
  if (allLessonRows.filter((l) => l.category === 'smartphone' && completedSet.has(l.id)).length >= 5) {
    toAward.push('smartphone_star');
  }
  if (
    allLessonRows.filter((l) => l.category === 'upi' && completedSet.has(l.id)).length >= 3 ||
    quizIds.has('quiz-upi')
  ) {
    toAward.push('upi_guardian');
  }
  if (
    allLessonRows.filter((l) => l.category === 'safety' && completedSet.has(l.id)).length >= 3 ||
    quizIds.has('quiz-safety')
  ) {
    toAward.push('cyber_shield');
  }
  if (quizIds.size >= 1) toAward.push('quiz_champion');

  for (const badgeId of toAward) {
    await db.insert(userBadges).values({ userUid: uid, badgeId }).onConflictDoNothing();
  }
}

export async function completeLessonForUser(uid: string, lessonId: string): Promise<UserProfile> {
  if (!isDatabaseConfigured()) {
    const profile = memStore.users.get(uid);
    if (!profile) throw new Error('User not found.');
    if (!profile.completedLessons.includes(lessonId)) {
      profile.completedLessons.push(lessonId);
    }
    syncMemoryBadges(profile);
    profile.lastActiveAt = new Date().toISOString();
    return { ...profile };
  }

  try {
    const db = getDb();
    await db.insert(lessonProgress).values({ userUid: uid, lessonId }).onConflictDoNothing();
    await syncBadgesForUser(uid);
    const updated = await db
      .update(users)
      .set({ lastActiveAt: new Date() })
      .where(eq(users.uid, uid))
      .returning();
    return await buildUserProfile(updated[0]);
  } catch (err) {
    console.error('Complete lesson failed:', err);
    throw new Error('Could not save lesson progress.', { cause: err });
  }
}

export async function recordQuizAttemptForUser(
  uid: string,
  quizId: string,
  score: number,
  total: number
): Promise<UserProfile> {
  if (!isDatabaseConfigured()) {
    const profile = memStore.users.get(uid);
    if (!profile) throw new Error('User not found.');
    profile.quizScores[quizId] = {
      score,
      total,
      completedAt: new Date().toISOString(),
    };
    syncMemoryBadges(profile);
    profile.lastActiveAt = new Date().toISOString();
    return { ...profile };
  }

  try {
    const db = getDb();
    await db.insert(quizAttempts).values({ userUid: uid, quizId, score, total });
    await syncBadgesForUser(uid);
    const updated = await db
      .update(users)
      .set({ lastActiveAt: new Date() })
      .where(eq(users.uid, uid))
      .returning();
    return await buildUserProfile(updated[0]);
  } catch (err) {
    console.error('Record quiz attempt failed:', err);
    throw new Error('Could not save quiz score.', { cause: err });
  }
}

export async function generateFamilyCodeForUser(uid: string): Promise<UserProfile> {
  if (!isDatabaseConfigured()) {
    const profile = memStore.users.get(uid);
    if (!profile) throw new Error('User not found.');
    profile.familyCode = crypto.randomBytes(3).toString('hex').toUpperCase();
    return { ...profile };
  }

  try {
    const db = getDb();
    const code = crypto.randomBytes(3).toString('hex').toUpperCase();
    const updated = await db
      .update(users)
      .set({ familyCode: code })
      .where(eq(users.uid, uid))
      .returning();
    return await buildUserProfile(updated[0]);
  } catch (err) {
    console.error('Generate family code failed:', err);
    throw new Error('Could not generate invite code.', { cause: err });
  }
}

export async function linkFamilyHelper(helperUid: string, code: string): Promise<{
  user: UserProfile;
  linkedName: string;
}> {
  if (!isDatabaseConfigured()) {
    const learner = Array.from(memStore.users.values()).find((u) => u.familyCode === code);
    if (!learner) throw new Error('No learner found with that Invite Code.');
    if (learner.id === helperUid) throw new Error('You cannot link to your own account.');
    if (!memStore.familyLinks.some((l) => l.learnerUid === learner.id && l.helperUid === helperUid)) {
      memStore.familyLinks.push({ learnerUid: learner.id, helperUid });
    }
    const helper = memStore.users.get(helperUid);
    if (!helper) throw new Error('Helper user not found.');
    if (!helper.linkedLearnerIds.includes(learner.id)) {
      helper.linkedLearnerIds.push(learner.id);
    }
    return { user: { ...helper }, linkedName: learner.name };
  }

  try {
    const db = getDb();
    const learnerRows = await db.select().from(users).where(eq(users.familyCode, code)).limit(1);
    const learner = learnerRows[0];
    if (!learner) {
      throw new Error('No learner found with that Invite Code.');
    }
    if (learner.uid === helperUid) {
      throw new Error('You cannot link to your own account.');
    }
    await db
      .insert(familyLinks)
      .values({ learnerUid: learner.uid, helperUid })
      .onConflictDoNothing();
    const helperRows = await db.select().from(users).where(eq(users.uid, helperUid)).limit(1);
    return { user: await buildUserProfile(helperRows[0]), linkedName: learner.name };
  } catch (err) {
    console.error('Link family failed:', err);
    throw err instanceof Error ? err : new Error('Could not link learner.', { cause: err });
  }
}

export async function getLinkedLearnersForHelper(helperUid: string): Promise<LinkedLearnerSummary[]> {
  if (!isDatabaseConfigured()) {
    return memStore.familyLinks
      .filter((l) => l.helperUid === helperUid)
      .map((l) => memStore.users.get(l.learnerUid))
      .filter((u): u is UserProfile => Boolean(u))
      .map((profile) => ({
        id: profile.id,
        name: profile.name,
        preferredLanguage: profile.preferredLanguage,
        completedLessons: profile.allowFamilyView ? profile.completedLessons : [],
        badges: profile.allowFamilyView ? profile.badges : [],
        quizScores: profile.allowFamilyView ? profile.quizScores : {},
        allowFamilyView: profile.allowFamilyView,
        allowFamilyRecommend: profile.allowFamilyRecommend,
        recommendedLessons: profile.recommendedLessons,
      }));
  }

  try {
    const db = getDb();
    const links = await db.select().from(familyLinks).where(eq(familyLinks.helperUid, helperUid));
    const summaries: LinkedLearnerSummary[] = [];
    for (const link of links) {
      const learnerRows = await db.select().from(users).where(eq(users.uid, link.learnerUid)).limit(1);
      if (!learnerRows[0]) continue;
      const profile = await buildUserProfile(learnerRows[0]);
      summaries.push({
        id: profile.id,
        name: profile.name,
        preferredLanguage: profile.preferredLanguage,
        completedLessons: profile.allowFamilyView ? profile.completedLessons : [],
        badges: profile.allowFamilyView ? profile.badges : [],
        quizScores: profile.allowFamilyView ? profile.quizScores : {},
        allowFamilyView: profile.allowFamilyView,
        allowFamilyRecommend: profile.allowFamilyRecommend,
        recommendedLessons: profile.recommendedLessons,
      });
    }
    return summaries;
  } catch (err) {
    console.error('Get linked learners failed:', err);
    throw new Error('Could not load linked learners.', { cause: err });
  }
}

export async function createRecommendationByHelper(
  helperUid: string,
  learnerUid: string,
  lessonId?: string,
  note?: string,
  setLanguage?: LanguageCode
): Promise<void> {
  if (!isDatabaseConfigured()) {
    const linked = memStore.familyLinks.some(
      (l) => l.helperUid === helperUid && l.learnerUid === learnerUid
    );
    if (!linked) throw new Error('You are not linked to this learner.');
    const learner = memStore.users.get(learnerUid);
    const helper = memStore.users.get(helperUid);
    if (!learner || !learner.allowFamilyRecommend) {
      throw new Error('This learner has turned off family recommendations.');
    }
    if (setLanguage) {
      learner.preferredLanguage = setLanguage;
    }
    if (lessonId) {
      learner.recommendedLessons.unshift({
        lessonId,
        recommendedBy: helper?.name || 'Family Helper',
        note: note ?? undefined,
        createdAt: new Date().toISOString(),
      });
    }
    return;
  }

  try {
    const db = getDb();
    const linkCheck = await db
      .select()
      .from(familyLinks)
      .where(and(eq(familyLinks.helperUid, helperUid), eq(familyLinks.learnerUid, learnerUid)))
      .limit(1);
    if (!linkCheck[0]) throw new Error('You are not linked to this learner.');

    const learnerRows = await db.select().from(users).where(eq(users.uid, learnerUid)).limit(1);
    const helperRows = await db.select().from(users).where(eq(users.uid, helperUid)).limit(1);
    if (!learnerRows[0] || !learnerRows[0].allowFamilyRecommend) {
      throw new Error('This learner has turned off family recommendations.');
    }
    if (setLanguage) {
      await db
        .update(users)
        .set({ preferredLanguage: setLanguage })
        .where(eq(users.uid, learnerUid));
    }
    if (lessonId) {
      await db.insert(lessonRecommendations).values({
        learnerUid,
        recommendedBy: helperRows[0]?.name || 'Family Helper',
        lessonId,
        note: note ?? null,
      });
    }
  } catch (err) {
    console.error('Create recommendation failed:', err);
    throw err instanceof Error ? err : new Error('Could not save recommendation.', { cause: err });
  }
}

export async function revokeFamilyAccessForLearner(uid: string): Promise<UserProfile> {
  if (!isDatabaseConfigured()) {
    memStore.familyLinks = memStore.familyLinks.filter((l) => l.learnerUid !== uid);
    const profile = memStore.users.get(uid);
    if (!profile) throw new Error('User not found.');
    profile.familyCode = undefined;
    return { ...profile };
  }

  try {
    const db = getDb();
    await db.delete(familyLinks).where(eq(familyLinks.learnerUid, uid));
    const updated = await db
      .update(users)
      .set({ familyCode: null })
      .where(eq(users.uid, uid))
      .returning();
    return await buildUserProfile(updated[0]);
  } catch (err) {
    console.error('Revoke family access failed:', err);
    throw new Error('Could not revoke family access.', { cause: err });
  }
}

export async function createFeedbackRecord(input: {
  userUid?: string;
  userName: string;
  contact?: string;
  language: LanguageCode;
  type: 'feedback' | 'help';
  message: string;
}): Promise<FeedbackItem> {
  if (!isDatabaseConfigured()) {
    const item: FeedbackItem = {
      id: `fb_${crypto.randomUUID().slice(0, 8)}`,
      userId: input.userUid,
      userName: input.userName,
      contact: input.contact,
      language: input.language,
      type: input.type,
      message: input.message,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    memStore.feedback.unshift(item);
    return item;
  }

  try {
    const db = getDb();
    const id = `fb_${crypto.randomUUID().slice(0, 8)}`;
    const inserted = await db
      .insert(feedback)
      .values({
        id,
        userUid: input.userUid ?? null,
        userName: input.userName,
        contact: input.contact ?? null,
        language: input.language,
        type: input.type,
        message: input.message,
        status: 'open',
      })
      .returning();
    const row = inserted[0];
    return {
      id: row.id,
      userId: row.userUid ?? undefined,
      userName: row.userName,
      contact: row.contact ?? undefined,
      language: row.language === 'hi' ? 'hi' : 'en',
      type: row.type === 'feedback' ? 'feedback' : 'help',
      message: row.message,
      status: row.status === 'resolved' ? 'resolved' : 'open',
      adminReply: row.adminReply ?? undefined,
      createdAt: row.createdAt.toISOString(),
    };
  } catch (err) {
    console.error('Create feedback failed:', err);
    throw new Error('Could not submit message.', { cause: err });
  }
}

export async function getAdminCredentialHash(): Promise<string | null> {
  if (!isDatabaseConfigured()) {
    return memStore.adminCredentialHash;
  }
  const db = getDb();
  const rows = await db
    .select()
    .from(appSettings)
    .where(eq(appSettings.key, 'admin_credential_hash'))
    .limit(1);
  return rows[0]?.value ?? null;
}

export async function setAdminCredentialHash(hash: string): Promise<void> {
  if (!isDatabaseConfigured()) {
    memStore.adminCredentialHash = hash;
    return;
  }
  const db = getDb();
  await db
    .insert(appSettings)
    .values({ key: 'admin_credential_hash', value: hash })
    .onConflictDoUpdate({
      target: appSettings.key,
      set: { value: hash },
    });
}

export async function getAdminAnalyticsAndLists(): Promise<{
  analytics: AdminAnalytics;
  users: UserProfile[];
  feedback: FeedbackItem[];
}> {
  if (!isDatabaseConfigured()) {
    const allUsers = Array.from(memStore.users.values());
    const nonAdmins = allUsers.filter((u) => u.role !== 'admin');
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    const activeLearners = nonAdmins.filter(
      (u) => now - new Date(u.lastActiveAt).getTime() <= sevenDaysMs
    ).length;

    const languageBreakdown: Record<LanguageCode, number> = { en: 0, hi: 0 };
    for (const u of nonAdmins) {
      languageBreakdown[u.preferredLanguage === 'hi' ? 'hi' : 'en'] += 1;
    }

    const lessonById = new Map(memStore.lessons.map((l) => [l.id, l]));
    const completionCounts = new Map<string, number>();
    const categoryProgress: Record<ModuleCategoryId, number> = {
      smartphone: 0,
      upi: 0,
      whatsapp: 0,
      social: 0,
      everyday: 0,
      safety: 0,
    };

    let totalCompletedLessons = 0;
    let totalQuizzesAttempted = 0;
    let ratioSum = 0;

    for (const u of allUsers) {
      totalCompletedLessons += u.completedLessons.length;
      for (const lid of u.completedLessons) {
        completionCounts.set(lid, (completionCounts.get(lid) ?? 0) + 1);
        const lesson = lessonById.get(lid);
        if (lesson) {
          categoryProgress[lesson.category] = (categoryProgress[lesson.category] ?? 0) + 1;
        }
      }
      for (const qa of Object.values(u.quizScores)) {
        totalQuizzesAttempted += 1;
        if (qa.total > 0) ratioSum += qa.score / qa.total;
      }
    }

    const mostPopularLessons = Array.from(completionCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([lessonId, completions]) => ({
        lessonId,
        title: lessonById.get(lessonId)?.title.en ?? lessonId,
        completions,
      }));

    return {
      analytics: {
        totalLearners: nonAdmins.length,
        activeLearners,
        totalCompletedLessons,
        totalQuizzesAttempted,
        averageQuizRate:
          totalQuizzesAttempted > 0 ? Math.round((ratioSum / totalQuizzesAttempted) * 100) : 0,
        mostPopularLessons,
        languageBreakdown,
        categoryProgress,
      },
      users: allUsers,
      feedback: [...memStore.feedback],
    };
  }

  try {
    await ensureSeeded();
    const db = getDb();
    const [allUsers, allProg, allAttempts, allLessons, allFeedback] = await Promise.all([
      db.select().from(users),
      db.select().from(lessonProgress),
      db.select().from(quizAttempts),
      db.select().from(lessons),
      db.select().from(feedback).orderBy(desc(feedback.createdAt)),
    ]);

    const nonAdmins = allUsers.filter((u) => u.role !== 'admin');
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    const activeLearners = nonAdmins.filter(
      (u) => now - u.lastActiveAt.getTime() <= sevenDaysMs
    ).length;

    const languageBreakdown: Record<LanguageCode, number> = { en: 0, hi: 0 };
    for (const u of nonAdmins) {
      const lang: LanguageCode = u.preferredLanguage === 'hi' ? 'hi' : 'en';
      languageBreakdown[lang] += 1;
    }

    const lessonById = new Map(allLessons.map((l) => [l.id, l]));
    const completionCounts = new Map<string, number>();
    const categoryProgress: Record<ModuleCategoryId, number> = {
      smartphone: 0,
      upi: 0,
      whatsapp: 0,
      social: 0,
      everyday: 0,
      safety: 0,
    };

    for (const p of allProg) {
      completionCounts.set(p.lessonId, (completionCounts.get(p.lessonId) ?? 0) + 1);
      const lesson = lessonById.get(p.lessonId);
      if (lesson) {
        const cat = lesson.category as ModuleCategoryId;
        categoryProgress[cat] = (categoryProgress[cat] ?? 0) + 1;
      }
    }

    const mostPopularLessons = Array.from(completionCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([lessonId, completions]) => ({
        lessonId,
        title: lessonById.get(lessonId)?.titleJson.en ?? lessonId,
        completions,
      }));

    let ratioSum = 0;
    for (const qa of allAttempts) {
      if (qa.total > 0) ratioSum += qa.score / qa.total;
    }
    const averageQuizRate =
      allAttempts.length > 0 ? Math.round((ratioSum / allAttempts.length) * 100) : 0;

    const userProfiles = await Promise.all(allUsers.map(buildUserProfile));

    return {
      analytics: {
        totalLearners: nonAdmins.length,
        activeLearners,
        totalCompletedLessons: allProg.length,
        totalQuizzesAttempted: allAttempts.length,
        averageQuizRate,
        mostPopularLessons,
        languageBreakdown,
        categoryProgress,
      },
      users: userProfiles,
      feedback: allFeedback.map((row) => ({
        id: row.id,
        userId: row.userUid ?? undefined,
        userName: row.userName,
        contact: row.contact ?? undefined,
        language: row.language === 'hi' ? 'hi' : 'en',
        type: row.type === 'feedback' ? 'feedback' : 'help',
        message: row.message,
        status: row.status === 'resolved' ? 'resolved' : 'open',
        adminReply: row.adminReply ?? undefined,
        createdAt: row.createdAt.toISOString(),
      })),
    };
  } catch (err) {
    console.error('Admin analytics failed:', err);
    throw new Error('Could not load admin analytics.', { cause: err });
  }
}

export async function upsertLessonRecord(lesson: Lesson): Promise<Lesson> {
  if (!isDatabaseConfigured()) {
    const idx = memStore.lessons.findIndex((l) => l.id === lesson.id);
    if (idx >= 0) memStore.lessons[idx] = lesson;
    else memStore.lessons.push(lesson);
    return lesson;
  }

  const db = getDb();
  await db
    .insert(lessons)
    .values({
      id: lesson.id,
      category: lesson.category,
      orderIndex: lesson.order,
      subGroup: lesson.subGroup ?? null,
      titleJson: lesson.title,
      summaryJson: lesson.summary,
      stepsJson: lesson.steps,
      androidTipJson: lesson.androidTip ?? null,
      iphoneTipJson: lesson.iphoneTip ?? null,
      officialUrl: lesson.officialUrl ?? null,
      imageUrl: lesson.imageUrl ?? null,
      audioUrl: lesson.audioUrl ?? null,
      videoUrl: lesson.videoUrl ?? null,
      practiceId: lesson.practiceId ?? null,
      appVersion: lesson.appVersion,
      lastReviewed: lesson.lastReviewed,
      isPopular: Boolean(lesson.isPopular),
    })
    .onConflictDoUpdate({
      target: lessons.id,
      set: {
        category: lesson.category,
        orderIndex: lesson.order,
        subGroup: lesson.subGroup ?? null,
        titleJson: lesson.title,
        summaryJson: lesson.summary,
        stepsJson: lesson.steps,
        androidTipJson: lesson.androidTip ?? null,
        iphoneTipJson: lesson.iphoneTip ?? null,
        officialUrl: lesson.officialUrl ?? null,
        imageUrl: lesson.imageUrl ?? null,
        audioUrl: lesson.audioUrl ?? null,
        videoUrl: lesson.videoUrl ?? null,
        practiceId: lesson.practiceId ?? null,
        appVersion: lesson.appVersion,
        lastReviewed: lesson.lastReviewed,
        isPopular: Boolean(lesson.isPopular),
      },
    });
  return lesson;
}

export async function deleteLessonRecord(id: string): Promise<void> {
  if (!isDatabaseConfigured()) {
    memStore.lessons = memStore.lessons.filter((l) => l.id !== id);
    return;
  }
  const db = getDb();
  await db.delete(lessons).where(eq(lessons.id, id));
}

export async function insertAnnouncementRecord(ann: SafetyAnnouncement): Promise<void> {
  if (!isDatabaseConfigured()) {
    memStore.announcements.unshift(ann);
    return;
  }
  const db = getDb();
  await db.insert(announcements).values({
    id: ann.id,
    titleJson: ann.title,
    messageJson: ann.message,
    severity: ann.severity,
  });
}

export async function deleteAnnouncementRecord(id: string): Promise<void> {
  if (!isDatabaseConfigured()) {
    memStore.announcements = memStore.announcements.filter((a) => a.id !== id);
    return;
  }
  const db = getDb();
  await db.delete(announcements).where(eq(announcements.id, id));
}

export async function updateFeedbackStatusRecord(
  id: string,
  status: 'open' | 'resolved',
  adminReply?: string
): Promise<void> {
  if (!isDatabaseConfigured()) {
    const item = memStore.feedback.find((f) => f.id === id);
    if (item) {
      item.status = status;
      if (adminReply !== undefined) item.adminReply = adminReply;
    }
    return;
  }
  const db = getDb();
  await db
    .update(feedback)
    .set({ status, adminReply: adminReply ?? null })
    .where(eq(feedback.id, id));
}

export async function upsertTranslationOverrideRecord(
  language: LanguageCode,
  key: string,
  value: string
): Promise<void> {
  if (!isDatabaseConfigured()) {
    memStore.translationOverrides[language][key] = value;
    return;
  }
  const db = getDb();
  await db
    .insert(translationOverrides)
    .values({ language, key, value })
    .onConflictDoUpdate({
      target: [translationOverrides.language, translationOverrides.key],
      set: { value },
    });
}

export async function upsertQuizRecord(quiz: Quiz): Promise<Quiz> {
  if (!isDatabaseConfigured()) {
    const idx = memStore.quizzes.findIndex((q) => q.id === quiz.id);
    if (idx >= 0) memStore.quizzes[idx] = quiz;
    else memStore.quizzes.push(quiz);
    return quiz;
  }
  const db = getDb();
  await db
    .insert(quizzes)
    .values({
      id: quiz.id,
      category: quiz.category,
      titleJson: quiz.title,
      descriptionJson: quiz.description,
      questionsJson: quiz.questions,
    })
    .onConflictDoUpdate({
      target: quizzes.id,
      set: {
        category: quiz.category,
        titleJson: quiz.title,
        descriptionJson: quiz.description,
        questionsJson: quiz.questions,
      },
    });
  return quiz;
}

export async function deleteQuizRecord(id: string): Promise<void> {
  if (!isDatabaseConfigured()) {
    memStore.quizzes = memStore.quizzes.filter((q) => q.id !== id);
    return;
  }
  const db = getDb();
  await db.delete(quizzes).where(eq(quizzes.id, id));
}
