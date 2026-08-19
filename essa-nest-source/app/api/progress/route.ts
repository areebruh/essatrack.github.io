import { env } from "cloudflare:workers";

const schema = [
  `CREATE TABLE IF NOT EXISTS subjects (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, code TEXT NOT NULL, color TEXT NOT NULL, target TEXT NOT NULL, forecast TEXT NOT NULL, mastery INTEGER NOT NULL, next_review TEXT NOT NULL, focus TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS study_sessions (id INTEGER PRIMARY KEY AUTOINCREMENT, subject TEXT NOT NULL, method TEXT NOT NULL, minutes INTEGER NOT NULL, score INTEGER NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS activities (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, category TEXT NOT NULL, role TEXT NOT NULL, impact TEXT NOT NULL, evidence TEXT NOT NULL, hours INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS checkins (id INTEGER PRIMARY KEY AUTOINCREMENT, mood INTEGER NOT NULL, sleep REAL NOT NULL, note TEXT NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS practice_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, subject TEXT NOT NULL, component TEXT NOT NULL, attempted INTEGER NOT NULL, correct INTEGER NOT NULL, minutes INTEGER NOT NULL, error_type TEXT NOT NULL DEFAULT '', details TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_practice_logs_component_id ON practice_logs(component, id)`,
  `CREATE TABLE IF NOT EXISTS time_blocks (id INTEGER PRIMARY KEY AUTOINCREMENT, start_time TEXT NOT NULL, end_time TEXT NOT NULL, label TEXT NOT NULL, subject TEXT NOT NULL, color TEXT NOT NULL, planned_minutes INTEGER NOT NULL, done_minutes INTEGER NOT NULL DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS idx_time_blocks_start ON time_blocks(start_time)`,
  `CREATE TABLE IF NOT EXISTS focus_media (id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT NOT NULL, content TEXT NOT NULL DEFAULT '', label TEXT NOT NULL DEFAULT '', storage_key TEXT, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS focus_feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, note TEXT NOT NULL, rating INTEGER NOT NULL, task TEXT NOT NULL, minutes INTEGER NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS component_settings (component_id TEXT PRIMARY KEY, custom_title TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS recall_cards (id INTEGER PRIMARY KEY AUTOINCREMENT, subject TEXT NOT NULL, question TEXT NOT NULL, answer TEXT NOT NULL, next_review TEXT NOT NULL, interval_days INTEGER NOT NULL DEFAULT 0, last_rating INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_recall_cards_next_review ON recall_cards(next_review, id)`,
  `CREATE TABLE IF NOT EXISTS recall_reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, card_id INTEGER NOT NULL, rating INTEGER NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_recall_reviews_card_id ON recall_reviews(card_id, id)`,
  `CREATE TABLE IF NOT EXISTS habit_checkins (id INTEGER PRIMARY KEY AUTOINCREMENT, habit_id TEXT NOT NULL, checkin_date TEXT NOT NULL, completed INTEGER NOT NULL DEFAULT 0)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS idx_habit_checkins_habit_date ON habit_checkins(habit_id, checkin_date)`,
];

const dayKey = () => new Date().toISOString().slice(0, 10);
const addDays = (days: number) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

async function init() {
  for (const sql of schema) await env.DB.prepare(sql).run();
  const a = await env.DB.prepare(
    "SELECT COUNT(*) count FROM activities",
  ).first<{ count: number }>();
  if (!a?.count)
    await env.DB.prepare(
      "INSERT INTO activities(title,category,role,impact,evidence,hours) VALUES(?,?,?,?,?,?)",
    )
      .bind(
        "Robotics Club",
        "STEM leadership",
        "Team lead",
        "Led 6 students to prototype a low-cost irrigation sensor.",
        "Prototype photos + mentor note",
        42,
      )
      .run();
  const c = await env.DB.prepare("SELECT COUNT(*) count FROM checkins").first<{
    count: number;
  }>();
  if (!c?.count)
    await env.DB.prepare(
      "INSERT INTO checkins(mood,sleep,note,created_at) VALUES(?,?,?,?)",
    )
      .bind(
        4,
        7.6,
        "Saturday morning is protected for a full Maths paper.",
        "Today, 18:10",
      )
      .run();
  const p = await env.DB.prepare(
    "SELECT COUNT(*) count FROM practice_logs",
  ).first<{ count: number }>();
  if (!p?.count)
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO practice_logs(subject,component,attempted,correct,minutes,error_type,created_at) VALUES(?,?,?,?,?,?,?)",
      ).bind("Physics", "phy-p1", 15, 10, 31, "Careless", "Today"),
      env.DB.prepare(
        "INSERT INTO practice_logs(subject,component,attempted,correct,minutes,error_type,created_at) VALUES(?,?,?,?,?,?,?)",
      ).bind("Mathematics", "math-p3", 18, 14, 42, "Algebra", "Yesterday"),
      env.DB.prepare(
        "INSERT INTO practice_logs(subject,component,attempted,correct,minutes,error_type,created_at) VALUES(?,?,?,?,?,?,?)",
      ).bind("Computer Science", "cs-p4", 1, 1, 48, "Testing", "Mon"),
      env.DB.prepare(
        "INSERT INTO practice_logs(subject,component,attempted,correct,minutes,error_type,created_at) VALUES(?,?,?,?,?,?,?)",
      ).bind("Physics", "phy-p4", 25, 16, 45, "Concept", "Sun"),
    ]);
  const b = await env.DB.prepare(
    "SELECT COUNT(*) count FROM time_blocks",
  ).first<{ count: number }>();
  if (!b?.count)
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO time_blocks(start_time,end_time,label,subject,color,planned_minutes,done_minutes) VALUES(?,?,?,?,?,?,?)",
      ).bind(
        "08:30",
        "09:20",
        "Physics P1 · 20 MCQs",
        "Physics",
        "#f2b7a8",
        50,
        31,
      ),
      env.DB.prepare(
        "INSERT INTO time_blocks(start_time,end_time,label,subject,color,planned_minutes,done_minutes) VALUES(?,?,?,?,?,?,?)",
      ).bind(
        "09:35",
        "10:25",
        "Maths P3 · mixed questions",
        "Mathematics",
        "#aecaf3",
        50,
        50,
      ),
      env.DB.prepare(
        "INSERT INTO time_blocks(start_time,end_time,label,subject,color,planned_minutes,done_minutes) VALUES(?,?,?,?,?,?,?)",
      ).bind(
        "11:00",
        "11:50",
        "CS P4 · one working task",
        "Computer Science",
        "#a8dcca",
        50,
        0,
      ),
      env.DB.prepare(
        "INSERT INTO time_blocks(start_time,end_time,label,subject,color,planned_minutes,done_minutes) VALUES(?,?,?,?,?,?,?)",
      ).bind(
        "16:00",
        "16:25",
        "Error-log reattempts",
        "Review",
        "#e8cb8c",
        25,
        0,
      ),
    ]);
  const m = await env.DB.prepare(
    "SELECT COUNT(*) count FROM focus_media",
  ).first<{ count: number }>();
  if (!m?.count)
    await env.DB.prepare(
      "INSERT INTO focus_media(type,content,label,created_at) VALUES(?,?,?,?)",
    )
      .bind(
        "text",
        "One question at a time. You do not need to feel ready.",
        "Start cue",
        "Today",
      )
      .run();
  const f = await env.DB.prepare(
    "SELECT COUNT(*) count FROM focus_feedback",
  ).first<{ count: number }>();
  if (!f?.count)
    await env.DB.prepare(
      "INSERT INTO focus_feedback(note,rating,task,minutes,created_at) VALUES(?,?,?,?,?)",
    )
      .bind(
        "Putting the mark scheme out of sight helped. Start with 10 minutes tomorrow.",
        4,
        "Physics P1",
        25,
        "Yesterday",
      )
      .run();
  const r = await env.DB.prepare(
    "SELECT COUNT(*) count FROM recall_cards",
  ).first<{ count: number }>();
  if (!r?.count)
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO recall_cards(subject,question,answer,next_review,created_at) VALUES(?,?,?,?,?)",
      ).bind(
        "Physics",
        "State Newton’s second law in momentum form.",
        "The resultant force equals the rate of change of momentum: F = dp/dt.",
        dayKey(),
        dayKey(),
      ),
      env.DB.prepare(
        "INSERT INTO recall_cards(subject,question,answer,next_review,created_at) VALUES(?,?,?,?,?)",
      ).bind(
        "Mathematics",
        "What condition must be checked before using a normal approximation to a binomial distribution?",
        "np and n(1−p) should both be sufficiently large; use the syllabus convention taught by the school.",
        dayKey(),
        dayKey(),
      ),
      env.DB.prepare(
        "INSERT INTO recall_cards(subject,question,answer,next_review,created_at) VALUES(?,?,?,?,?)",
      ).bind(
        "Economics",
        "Give one chain from higher interest rates to lower inflation.",
        "Higher rates raise borrowing costs → consumption/investment fall → aggregate demand falls → demand-pull inflation eases, ceteris paribus.",
        dayKey(),
        dayKey(),
      ),
      env.DB.prepare(
        "INSERT INTO recall_cards(subject,question,answer,next_review,created_at) VALUES(?,?,?,?,?)",
      ).bind(
        "Computer Science",
        "What is the purpose of a dry run?",
        "To trace an algorithm with test data, verify state changes and expose logic errors before or during implementation.",
        dayKey(),
        dayKey(),
      ),
      env.DB.prepare(
        "INSERT INTO recall_cards(subject,question,answer,next_review,created_at) VALUES(?,?,?,?,?)",
      ).bind(
        "Business",
        "What turns an analysis paragraph into evaluation?",
        "A contextual judgement that weighs significance, assumptions, time scale and stakeholder or strategic trade-offs.",
        dayKey(),
        dayKey(),
      ),
    ]);
}

async function snapshot() {
  const today = dayKey();
  const [
    logs,
    activities,
    blocks,
    media,
    feedback,
    checkin,
    titles,
    recall,
    habits,
    recallCount,
  ] = await Promise.all([
    env.DB.prepare(
      "SELECT id,subject,component,attempted,correct,minutes,error_type errorType,details,created_at createdAt FROM practice_logs ORDER BY id DESC LIMIT 100",
    ).all(),
    env.DB.prepare(
      "SELECT id,title,category,role,impact,evidence,hours FROM activities ORDER BY id DESC",
    ).all(),
    env.DB.prepare(
      "SELECT id,start_time startTime,end_time endTime,label,subject,color,planned_minutes plannedMinutes,done_minutes doneMinutes FROM time_blocks ORDER BY start_time",
    ).all(),
    env.DB.prepare(
      "SELECT id,type,content,label FROM focus_media ORDER BY id DESC LIMIT 30",
    ).all(),
    env.DB.prepare(
      "SELECT id,note,rating,created_at createdAt FROM focus_feedback ORDER BY id DESC LIMIT 20",
    ).all(),
    env.DB.prepare(
      "SELECT mood,sleep,note,created_at updatedAt FROM checkins ORDER BY id DESC LIMIT 1",
    ).first(),
    env.DB.prepare(
      "SELECT component_id componentId,custom_title customTitle FROM component_settings",
    ).all(),
    env.DB.prepare(
      "SELECT id,subject,question,answer,next_review nextReview,interval_days intervalDays,last_rating lastRating FROM recall_cards WHERE next_review<=? ORDER BY next_review,id LIMIT 30",
    )
      .bind(today)
      .all(),
    env.DB.prepare(
      "SELECT habit_id habitId,completed FROM habit_checkins WHERE checkin_date=?",
    )
      .bind(today)
      .all(),
    env.DB.prepare("SELECT COUNT(*) count FROM recall_reviews").first<{
      count: number;
    }>(),
  ]);
  return {
    logs: logs.results,
    activities: activities.results,
    blocks: blocks.results,
    media: media.results,
    feedback: feedback.results,
    componentTitles: Object.fromEntries(
      (
        titles.results as Array<{ componentId: string; customTitle: string }>
      ).map((t) => [t.componentId, t.customTitle]),
    ),
    recall: recall.results,
    recallReviewed: recallCount?.count ?? 0,
    habits: Object.fromEntries(
      (habits.results as Array<{ habitId: string; completed: number }>).map(
        (h) => [h.habitId, Boolean(h.completed)],
      ),
    ),
    mood: checkin?.mood ?? 4,
    sleep: checkin?.sleep ?? 7.6,
    note: checkin?.note ?? "",
    updatedAt: `${today} · ${new Date().toISOString().slice(11, 16)} UTC`,
  };
}

export async function GET() {
  try {
    await init();
    return Response.json(await snapshot());
  } catch {
    return Response.json({ error: "Unavailable" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await init();
    const p = (await req.json()) as Record<string, string>;
    if (p.action === "practice")
      await env.DB.prepare(
        "INSERT INTO practice_logs(subject,component,attempted,correct,minutes,error_type,details,created_at) VALUES(?,?,?,?,?,?,?,?)",
      )
        .bind(
          p.subject,
          p.component,
          Number(p.attempted),
          Number(p.correct),
          Number(p.minutes),
          p.errorType ?? "",
          p.details ?? "",
          dayKey(),
        )
        .run();
    if (p.action === "focus")
      await env.DB.prepare(
        "INSERT INTO practice_logs(subject,component,attempted,correct,minutes,error_type,details,created_at) VALUES(?,?,?,?,?,?,?,?)",
      )
        .bind("Focus", "focus", 0, 0, Number(p.minutes), "", "", dayKey())
        .run();
    if (p.action === "block_add")
      await env.DB.prepare(
        "INSERT INTO time_blocks(start_time,end_time,label,subject,color,planned_minutes,done_minutes) VALUES(?,?,?,?,?,?,0)",
      )
        .bind(
          p.startTime,
          p.endTime,
          p.label,
          p.subject,
          p.color,
          Number(p.plannedMinutes),
        )
        .run();
    if (p.action === "block_progress")
      await env.DB.prepare(
        "UPDATE time_blocks SET done_minutes=MIN(planned_minutes,done_minutes+?) WHERE id=?",
      )
        .bind(Number(p.minutes), Number(p.id))
        .run();
    if (p.action === "feedback")
      await env.DB.batch([
        env.DB.prepare(
          "INSERT INTO focus_feedback(note,rating,task,minutes,created_at) VALUES(?,?,?,?,?)",
        ).bind(p.note, Number(p.rating), p.task, Number(p.minutes), dayKey()),
        env.DB.prepare(
          "INSERT INTO practice_logs(subject,component,attempted,correct,minutes,error_type,details,created_at) VALUES(?,?,?,?,?,?,?,?)",
        ).bind("Focus", "focus", 0, 0, Number(p.minutes), "", "", dayKey()),
      ]);
    if (p.action === "activity_add")
      await env.DB.prepare(
        "INSERT INTO activities(title,category,role,impact,evidence,hours) VALUES(?,?,?,?,?,?)",
      )
        .bind(
          p.title,
          p.category,
          p.role,
          p.impact,
          p.evidence,
          Number(p.hours),
        )
        .run();
    if (p.action === "component_title")
      await env.DB.prepare(
        "INSERT INTO component_settings(component_id,custom_title) VALUES(?,?) ON CONFLICT(component_id) DO UPDATE SET custom_title=excluded.custom_title",
      )
        .bind(p.component, p.title.trim())
        .run();
    if (p.action === "habit_toggle")
      await env.DB.prepare(
        "INSERT INTO habit_checkins(habit_id,checkin_date,completed) VALUES(?,?,?) ON CONFLICT(habit_id,checkin_date) DO UPDATE SET completed=excluded.completed",
      )
        .bind(p.habitId, dayKey(), Number(p.completed))
        .run();
    if (p.action === "recall_add")
      await env.DB.prepare(
        "INSERT INTO recall_cards(subject,question,answer,next_review,created_at) VALUES(?,?,?,?,?)",
      )
        .bind(p.subject, p.question, p.answer, dayKey(), dayKey())
        .run();
    if (p.action === "recall_review") {
      const rating = Number(p.rating);
      const current = await env.DB.prepare(
        "SELECT interval_days intervalDays FROM recall_cards WHERE id=?",
      )
        .bind(Number(p.id))
        .first<{ intervalDays: number }>();
      const base = current?.intervalDays ?? 0;
      const interval =
        rating === 1
          ? 0
          : rating === 2
            ? Math.max(1, Math.round(base * 1.2) || 1)
            : rating === 3
              ? Math.max(2, Math.round(base * 2) || 3)
              : Math.max(4, Math.round(base * 2.5) || 7);
      await env.DB.batch([
        env.DB.prepare(
          "UPDATE recall_cards SET next_review=?,interval_days=?,last_rating=? WHERE id=?",
        ).bind(addDays(interval), interval, rating, Number(p.id)),
        env.DB.prepare(
          "INSERT INTO recall_reviews(card_id,rating,created_at) VALUES(?,?,?)",
        ).bind(Number(p.id), rating, dayKey()),
      ]);
    }
    return Response.json(await snapshot());
  } catch {
    return Response.json({ error: "Could not save" }, { status: 400 });
  }
}
