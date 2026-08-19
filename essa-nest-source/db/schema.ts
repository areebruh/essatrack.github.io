import {
  index,
  integer,
  real,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const subjects = sqliteTable("subjects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  code: text("code").notNull(),
  color: text("color").notNull(),
  target: text("target").notNull(),
  forecast: text("forecast").notNull(),
  mastery: integer("mastery").notNull(),
  nextReview: text("next_review").notNull(),
  focus: text("focus").notNull(),
});
export const studySessions = sqliteTable("study_sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  subject: text("subject").notNull(),
  method: text("method").notNull(),
  minutes: integer("minutes").notNull(),
  score: integer("score").notNull(),
  createdAt: text("created_at").notNull(),
});
export const activities = sqliteTable("activities", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  category: text("category").notNull(),
  role: text("role").notNull(),
  impact: text("impact").notNull(),
  evidence: text("evidence").notNull(),
  hours: integer("hours").notNull(),
});
export const checkins = sqliteTable("checkins", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  mood: integer("mood").notNull(),
  sleep: real("sleep").notNull(),
  note: text("note").notNull(),
  createdAt: text("created_at").notNull(),
});

export const practiceLogs = sqliteTable(
  "practice_logs",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    subject: text("subject").notNull(),
    component: text("component").notNull(),
    attempted: integer("attempted").notNull(),
    correct: integer("correct").notNull(),
    minutes: integer("minutes").notNull(),
    errorType: text("error_type").notNull().default(""),
    details: text("details").notNull().default(""),
    createdAt: text("created_at").notNull(),
  },
  (table) => [
    index("idx_practice_logs_component_id").on(table.component, table.id),
  ],
);

export const timeBlocks = sqliteTable(
  "time_blocks",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    startTime: text("start_time").notNull(),
    endTime: text("end_time").notNull(),
    label: text("label").notNull(),
    subject: text("subject").notNull(),
    color: text("color").notNull(),
    plannedMinutes: integer("planned_minutes").notNull(),
    doneMinutes: integer("done_minutes").notNull().default(0),
  },
  (table) => [index("idx_time_blocks_start").on(table.startTime)],
);

export const focusMedia = sqliteTable("focus_media", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  type: text("type").notNull(),
  content: text("content").notNull().default(""),
  label: text("label").notNull().default(""),
  storageKey: text("storage_key"),
  createdAt: text("created_at").notNull(),
});

export const focusFeedback = sqliteTable("focus_feedback", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  note: text("note").notNull(),
  rating: integer("rating").notNull(),
  task: text("task").notNull(),
  minutes: integer("minutes").notNull(),
  createdAt: text("created_at").notNull(),
});

export const componentSettings = sqliteTable("component_settings", {
  componentId: text("component_id").primaryKey(),
  customTitle: text("custom_title").notNull(),
});

export const recallCards = sqliteTable(
  "recall_cards",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    subject: text("subject").notNull(),
    question: text("question").notNull(),
    answer: text("answer").notNull(),
    nextReview: text("next_review").notNull(),
    intervalDays: integer("interval_days").notNull().default(0),
    lastRating: integer("last_rating").notNull().default(0),
    createdAt: text("created_at").notNull(),
  },
  (table) => [
    index("idx_recall_cards_next_review").on(table.nextReview, table.id),
  ],
);

export const recallReviews = sqliteTable(
  "recall_reviews",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    cardId: integer("card_id").notNull(),
    rating: integer("rating").notNull(),
    createdAt: text("created_at").notNull(),
  },
  (table) => [index("idx_recall_reviews_card_id").on(table.cardId, table.id)],
);

export const habitCheckins = sqliteTable(
  "habit_checkins",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    habitId: text("habit_id").notNull(),
    checkinDate: text("checkin_date").notNull(),
    completed: integer("completed").notNull().default(0),
  },
  (table) => [
    uniqueIndex("idx_habit_checkins_habit_date").on(
      table.habitId,
      table.checkinDate,
    ),
  ],
);
