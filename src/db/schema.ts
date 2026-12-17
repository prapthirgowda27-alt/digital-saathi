import {
  boolean,
  integer,
  jsonb,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';
import type { LocalizedList, LocalizedText, QuizQuestion } from '../types.ts';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  role: text('role').notNull().default('learner'), // 'learner' | 'family' | 'admin'
  preferredLanguage: text('preferred_language').notNull().default('en'),
  textScale: text('text_scale').notNull().default('large'),
  highContrast: boolean('high_contrast').notNull().default(false),
  speechRate: real('speech_rate').notNull().default(0.9),
  familyCode: text('family_code'),
  allowFamilyView: boolean('allow_family_view').notNull().default(true),
  allowFamilyRecommend: boolean('allow_family_recommend').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  lastActiveAt: timestamp('last_active_at').defaultNow().notNull(),
});

export const lessons = pgTable('lessons', {
  id: text('id').primaryKey(),
  category: text('category').notNull(),
  orderIndex: integer('order_index').notNull(),
  subGroup: text('sub_group'),
  titleJson: jsonb('title_json').$type<LocalizedText>().notNull(),
  summaryJson: jsonb('summary_json').$type<LocalizedText>().notNull(),
  stepsJson: jsonb('steps_json').$type<LocalizedList>().notNull(),
  androidTipJson: jsonb('android_tip_json').$type<LocalizedText | null>(),
  iphoneTipJson: jsonb('iphone_tip_json').$type<LocalizedText | null>(),
  officialUrl: text('official_url'),
  imageUrl: text('image_url'),
  audioUrl: text('audio_url'),
  videoUrl: text('video_url'),
  practiceId: text('practice_id'),
  appVersion: text('app_version').notNull().default('2026.1'),
  lastReviewed: text('last_reviewed').notNull().default('2026-12-01'),
  isPopular: boolean('is_popular').notNull().default(false),
});

export const quizzes = pgTable('quizzes', {
  id: text('id').primaryKey(),
  category: text('category').notNull(),
  titleJson: jsonb('title_json').$type<LocalizedText>().notNull(),
  descriptionJson: jsonb('description_json').$type<LocalizedText>().notNull(),
  questionsJson: jsonb('questions_json').$type<QuizQuestion[]>().notNull(),
});

export const lessonProgress = pgTable(
  'lesson_progress',
  {
    id: serial('id').primaryKey(),
    userUid: text('user_uid')
      .references(() => users.uid, { onDelete: 'cascade' })
      .notNull(),
    lessonId: text('lesson_id').notNull(),
    completedAt: timestamp('completed_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('lesson_progress_user_lesson_idx').on(table.userUid, table.lessonId)]
);

export const quizAttempts = pgTable('quiz_attempts', {
  id: serial('id').primaryKey(),
  userUid: text('user_uid')
    .references(() => users.uid, { onDelete: 'cascade' })
    .notNull(),
  quizId: text('quiz_id').notNull(),
  score: integer('score').notNull(),
  total: integer('total').notNull(),
  completedAt: timestamp('completed_at').defaultNow().notNull(),
});

export const userBadges = pgTable(
  'user_badges',
  {
    id: serial('id').primaryKey(),
    userUid: text('user_uid')
      .references(() => users.uid, { onDelete: 'cascade' })
      .notNull(),
    badgeId: text('badge_id').notNull(),
    earnedAt: timestamp('earned_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('user_badges_user_badge_idx').on(table.userUid, table.badgeId)]
);

export const familyLinks = pgTable(
  'family_links',
  {
    id: serial('id').primaryKey(),
    learnerUid: text('learner_uid')
      .references(() => users.uid, { onDelete: 'cascade' })
      .notNull(),
    helperUid: text('helper_uid')
      .references(() => users.uid, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('family_links_pair_idx').on(table.learnerUid, table.helperUid)]
);

export const lessonRecommendations = pgTable('lesson_recommendations', {
  id: serial('id').primaryKey(),
  learnerUid: text('learner_uid')
    .references(() => users.uid, { onDelete: 'cascade' })
    .notNull(),
  recommendedBy: text('recommended_by').notNull(),
  lessonId: text('lesson_id').notNull(),
  note: text('note'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const announcements = pgTable('announcements', {
  id: text('id').primaryKey(),
  titleJson: jsonb('title_json').$type<LocalizedText>().notNull(),
  messageJson: jsonb('message_json').$type<LocalizedText>().notNull(),
  severity: text('severity').notNull().default('info'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const feedback = pgTable('feedback', {
  id: text('id').primaryKey(),
  userUid: text('user_uid'),
  userName: text('user_name').notNull(),
  contact: text('contact'),
  language: text('language').notNull().default('en'),
  type: text('type').notNull().default('help'),
  message: text('message').notNull(),
  status: text('status').notNull().default('open'),
  adminReply: text('admin_reply'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const translationOverrides = pgTable(
  'translation_overrides',
  {
    id: serial('id').primaryKey(),
    language: text('language').notNull(),
    key: text('key').notNull(),
    value: text('value').notNull(),
  },
  (table) => [uniqueIndex('translation_lang_key_idx').on(table.language, table.key)]
);

export const appSettings = pgTable('app_settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
