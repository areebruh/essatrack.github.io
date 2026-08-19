/* eslint-disable jsx-a11y/no-autofocus, jsx-a11y/no-static-element-interactions */ "use client";
import { useEffect, useMemo, useState } from "react";
type SubjectKey =
  | "all"
  | "Physics"
  | "Mathematics"
  | "Economics"
  | "Computer Science"
  | "Business";
type Component = {
  id: string;
  subject: Exclude<SubjectKey, "all">;
  level: "AS" | "A2";
  paper: string;
  title: string;
  format: string;
  target: string;
  metric: string;
  why: string;
  accent: string;
  attemptedLabel: string;
  scoreLabel: string;
  defaultAttempted: number;
  defaultScore: number;
  checks: string[];
  errors: string[];
};
type Log = {
  id: number;
  subject: string;
  component: string;
  attempted: number;
  correct: number;
  minutes: number;
  errorType: string;
  details?: string;
  createdAt: string;
};
type Activity = {
  id: number;
  title: string;
  category: string;
  role: string;
  impact: string;
  evidence: string;
  hours: number;
};
type TimeBlock = {
  id: number;
  startTime: string;
  endTime: string;
  label: string;
  subject: string;
  color: string;
  plannedMinutes: number;
  doneMinutes: number;
};
type FocusMedia = {
  id: number;
  type: "text" | "image" | "video";
  content: string;
  label: string;
};
type Feedback = { id: number; note: string; rating: number; createdAt: string };
type RecallCard = {
  id: number;
  subject: string;
  question: string;
  answer: string;
  nextReview: string;
  intervalDays: number;
  lastRating: number;
};
type Data = {
  logs: Log[];
  activities: Activity[];
  blocks: TimeBlock[];
  media: FocusMedia[];
  feedback: Feedback[];
  componentTitles: Record<string, string>;
  recall: RecallCard[];
  recallReviewed: number;
  habits: Record<string, boolean>;
  mood: number;
  sleep: number;
  note: string;
  updatedAt: string;
};
const common = {
  errors: [
    "Concept gap",
    "Careless / reading",
    "Time pressure",
    "Mark-scheme wording",
    "Calculation / algebra",
    "Couldn’t start",
  ],
};
const components: Component[] = [
  {
    id: "math-p1",
    subject: "Mathematics",
    level: "AS",
    paper: "P1",
    title: "Pure Mathematics 1",
    format: "10–12 structured · 75 marks · 1h 50",
    target: "20 marks / session",
    metric: "marks, pace, algebra/trig/calculus errors",
    why: "Redo every method error from a blank page; record the topic that caused it.",
    accent: "#3d6cc9",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 20,
    defaultScore: 14,
    checks: [
      "Finished each part without hints",
      "Reattempted misses from blank",
      "Checked exact values and notation",
    ],
    ...common,
  },
  {
    id: "math-p2",
    subject: "Mathematics",
    level: "AS",
    paper: "P2",
    title: "Pure Mathematics 2",
    format: "6–8 structured · 50 marks · 1h 15",
    target: "15 marks / session",
    metric: "marks, method completion, numerical iteration",
    why: "This is the AS-only route paper; log numerical-solution and log/exponential slips separately.",
    accent: "#3d6cc9",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 15,
    defaultScore: 10,
    checks: [
      "Showed every method step",
      "Checked numerical iterations",
      "Reattempted the weakest topic",
    ],
    ...common,
  },
  {
    id: "math-p3",
    subject: "Mathematics",
    level: "A2",
    paper: "P3",
    title: "Pure Mathematics 3",
    format: "9–11 structured · 75 marks · 1h 50",
    target: "25 marks / day",
    metric: "marks, long-part completion, topic error",
    why: "Rotate calculus, vectors, complex numbers and differential equations; measure pace per mark.",
    accent: "#3d6cc9",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 25,
    defaultScore: 17,
    checks: [
      "Completed a long multi-part question",
      "Used exact notation throughout",
      "Reattempted without the mark scheme",
    ],
    ...common,
  },
  {
    id: "math-p4",
    subject: "Mathematics",
    level: "AS",
    paper: "P4",
    title: "Mechanics",
    format: "6–8 structured · 50 marks · 1h 15",
    target: "15 marks / session",
    metric: "marks, force diagrams, modelling and signs",
    why: "Draw the force diagram first; distinguish modelling, direction/sign and algebra errors.",
    accent: "#3d6cc9",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 15,
    defaultScore: 10,
    checks: [
      "Drew a force diagram first",
      "Defined positive direction",
      "Checked units and physical sense",
    ],
    errors: [
      "Force diagram / modelling",
      "Direction / sign",
      "Equation choice",
      "Algebra / calculation",
      "Time pressure",
      "Couldn’t start",
    ],
  },
  {
    id: "math-p5",
    subject: "Mathematics",
    level: "AS",
    paper: "P5",
    title: "Probability & Statistics 1",
    format: "6–8 structured · 50 marks · 1h 15",
    target: "15 marks / session",
    metric: "marks, distribution choice, conditions",
    why: "Name the distribution and parameters before calculating; tag calculator transcription errors.",
    accent: "#3d6cc9",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 15,
    defaultScore: 10,
    checks: [
      "Named distribution and parameters",
      "Showed probability method",
      "Checked calculator transcription",
    ],
    errors: [
      "Wrong distribution",
      "Probability setup",
      "Permutation / combination",
      "Normal approximation",
      "Calculator / transcription",
      "Time pressure",
    ],
  },
  {
    id: "math-p6",
    subject: "Mathematics",
    level: "A2",
    paper: "P6",
    title: "Probability & Statistics 2",
    format: "6–8 structured · 50 marks · 1h 15",
    target: "15 marks / session",
    metric: "marks, test setup, conclusion in context",
    why: "Track critical regions or p-values, approximation conditions and contextual conclusions.",
    accent: "#3d6cc9",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 15,
    defaultScore: 10,
    checks: [
      "Stated hypotheses correctly",
      "Checked approximation conditions",
      "Concluded in context",
    ],
    errors: [
      "Hypotheses / parameter",
      "Critical region / p-value",
      "Approximation conditions",
      "Contextual conclusion",
      "Calculation",
      "Time pressure",
    ],
  },
  {
    id: "phy-p1",
    subject: "Physics",
    level: "AS",
    paper: "P1",
    title: "Multiple Choice",
    format: "40 MCQs · 40 marks · 1h 15",
    target: "20 MCQs / day",
    metric: "MCQs, accuracy, pace, wrong + uncertain review",
    why: "Solve before viewing options; review every wrong answer and every lucky guess.",
    accent: "#d45b46",
    attemptedLabel: "MCQs attempted",
    scoreLabel: "MCQs correct",
    defaultAttempted: 10,
    defaultScore: 7,
    checks: [
      "Solved before looking at options",
      "Reviewed every wrong answer",
      "Reviewed uncertain guesses",
    ],
    errors: [
      "Concept gap",
      "Calculation",
      "Graph / data reading",
      "Question wording",
      "Careless / units",
      "Time pressure",
    ],
  },
  {
    id: "phy-p2",
    subject: "Physics",
    level: "AS",
    paper: "P2",
    title: "AS Structured Questions",
    format: "Structured · 60 marks · 1h 15",
    target: "25 marks / session",
    metric: "marks, min/mark, definitions and working",
    why: "Separate concept, calculation, graph and exact-wording losses; redo misses unaided.",
    accent: "#d45b46",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 25,
    defaultScore: 17,
    checks: [
      "Showed formula substitution",
      "Included units and significant figures",
      "Reattempted misses unaided",
    ],
    errors: [
      "Concept gap",
      "Definition wording",
      "Calculation",
      "Graph / data",
      "Units / significant figures",
      "Time pressure",
    ],
  },
  {
    id: "phy-p3",
    subject: "Physics",
    level: "AS",
    paper: "P3",
    title: "Advanced Practical Skills",
    format: "2 experiments · 40 marks · 2h",
    target: "1 practical skill / week",
    metric: "readings, graph/gradient, uncertainty, improvements",
    why: "Audit tables, units, significant figures, gradient construction and limitations separately.",
    accent: "#d45b46",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 20,
    defaultScore: 14,
    checks: [
      "Table headings, units and s.f. checked",
      "Graph uses good scale and best-fit line",
      "Uncertainty / improvement is specific",
    ],
    errors: [
      "Measurements / readings",
      "Table / units / s.f.",
      "Graph / gradient",
      "Uncertainty",
      "Limitations / improvements",
      "Time pressure",
    ],
  },
  {
    id: "phy-p4",
    subject: "Physics",
    level: "A2",
    paper: "P4",
    title: "A Level Structured Questions",
    format: "Structured · 100 marks · 2h",
    target: "30 marks / day",
    metric: "marks, multi-step completion, explanation vs calculation",
    why: "Practise multi-step A2 questions and redo each miss without the mark scheme.",
    accent: "#d45b46",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 30,
    defaultScore: 20,
    checks: [
      "Completed a multi-step question",
      "Explained with precise physics language",
      "Reattempted misses unaided",
    ],
    errors: [
      "Concept gap",
      "Explanation wording",
      "Multi-step calculation",
      "Graph / data",
      "Units / significant figures",
      "Time pressure",
    ],
  },
  {
    id: "phy-p5",
    subject: "Physics",
    level: "A2",
    paper: "P5",
    title: "Planning, Analysis & Evaluation",
    format: "2 compulsory questions · 30 marks · 1h 15",
    target: "2 questions / week",
    metric: "plan quality, analysis, uncertainty and evaluation",
    why: "Alternate planning and data-analysis questions; record exactly which scoring element was absent.",
    accent: "#d45b46",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 15,
    defaultScore: 10,
    checks: [
      "Variables, controls and method specified",
      "Analysis / gradient method explained",
      "Uncertainty and limitations quantified",
    ],
    errors: [
      "Planning method",
      "Variables / controls",
      "Graph / analysis",
      "Uncertainty",
      "Evaluation / improvement",
      "Time pressure",
    ],
  },
  {
    id: "econ-p1",
    subject: "Economics",
    level: "AS",
    paper: "P1",
    title: "AS Multiple Choice",
    format: "30 MCQs · 30 marks · 1h",
    target: "15 MCQs / day",
    metric: "MCQs, accuracy, pace, guessed-answer review",
    why: "Review wrong and guessed answers by diagram, calculation or concept—not just the score.",
    accent: "#c58a32",
    attemptedLabel: "MCQs attempted",
    scoreLabel: "MCQs correct",
    defaultAttempted: 15,
    defaultScore: 10,
    checks: [
      "Drew a diagram where useful",
      "Reviewed every wrong answer",
      "Reviewed uncertain guesses",
    ],
    errors: [
      "Micro concept",
      "Macro concept",
      "Diagram shift / labels",
      "Calculation / data",
      "Question wording",
      "Time pressure",
    ],
  },
  {
    id: "econ-p2",
    subject: "Economics",
    level: "AS",
    paper: "P2",
    title: "AS Data Response & Essays",
    format: "Data response + 2 essays · 60 marks · 2h",
    target: "1 data set or essay / session",
    metric: "source use, diagrams, analysis chains, evaluation",
    why: "Log Section A evidence use and Section B/C analysis and evaluation separately.",
    accent: "#c58a32",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 20,
    defaultScore: 13,
    checks: [
      "Used data/source evidence",
      "Drew accurate labelled diagrams",
      "Built analysis chains",
      "Added supported evaluation / judgement",
    ],
    errors: [
      "Knowledge / definition",
      "Source / data use",
      "Diagram",
      "Analysis chain",
      "Evaluation / judgement",
      "Time allocation",
    ],
  },
  {
    id: "econ-p3",
    subject: "Economics",
    level: "A2",
    paper: "P3",
    title: "A Level Multiple Choice",
    format: "30 MCQs · 30 marks · 1h 15",
    target: "15 MCQs / day",
    metric: "MCQs, A2-topic accuracy, pace and review",
    why: "Tag weak questions by A2 micro, macro, international or quantitative skill, then redo them.",
    accent: "#c58a32",
    attemptedLabel: "MCQs attempted",
    scoreLabel: "MCQs correct",
    defaultAttempted: 15,
    defaultScore: 10,
    checks: [
      "Solved quantitative items fully",
      "Reviewed every wrong answer",
      "Reviewed uncertain guesses",
    ],
    errors: [
      "A2 micro",
      "A2 macro",
      "International economics",
      "Calculation / data",
      "Diagram / model",
      "Time pressure",
    ],
  },
  {
    id: "econ-p4",
    subject: "Economics",
    level: "A2",
    paper: "P4",
    title: "A Level Data Response & Essays",
    format: "Data response + 2 essays · 60 marks · 2h",
    target: "1 timed section / session",
    metric: "context, analytical chains, evaluation and judgement",
    why: "Measure whether each answer uses context, develops a chain and reaches a supported judgement.",
    accent: "#c58a32",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 20,
    defaultScore: 13,
    checks: [
      "Used case/data context",
      "Integrated accurate diagrams",
      "Compared alternatives / assumptions",
      "Reached a supported final judgement",
    ],
    errors: [
      "Knowledge / definition",
      "Context / data use",
      "Diagram / model",
      "Analysis chain",
      "Evaluation / judgement",
      "Time allocation",
    ],
  },
  {
    id: "cs-p1",
    subject: "Computer Science",
    level: "AS",
    paper: "P1",
    title: "Theory Fundamentals",
    format: "Written · 75 marks · 1h 30",
    target: "15 marks recalled / day",
    metric: "marks, keyword misses, precise explanation",
    why: "Answer from memory, then add only the missing technical phrases from the mark scheme.",
    accent: "#31836f",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 15,
    defaultScore: 10,
    checks: [
      "Answered from memory first",
      "Checked technical keywords",
      "Recalled the miss later without notes",
    ],
    errors: [
      "Knowledge recall",
      "Technical vocabulary",
      "Explain / apply",
      "Data representation",
      "Logic / hardware",
      "Time pressure",
    ],
  },
  {
    id: "cs-p2",
    subject: "Computer Science",
    level: "AS",
    paper: "P2",
    title: "Problem-solving & Pseudocode",
    format: "Written pseudocode · 75 marks · 2h",
    target: "2 pseudocode tasks / day",
    metric: "tasks, trace accuracy, logic errors, dry runs",
    why: "Dry-run every algorithm with normal and boundary data before checking the solution.",
    accent: "#31836f",
    attemptedLabel: "Tasks / mark parts",
    scoreLabel: "Tasks correct",
    defaultAttempted: 2,
    defaultScore: 1,
    checks: [
      "Dry-ran with a trace table",
      "Tested boundary data",
      "Rewrote logic errors from scratch",
    ],
    errors: [
      "Algorithm design",
      "Pseudocode syntax",
      "Trace / dry run",
      "Data structure",
      "File handling",
      "Time pressure",
    ],
  },
  {
    id: "cs-p3",
    subject: "Computer Science",
    level: "A2",
    paper: "P3",
    title: "Advanced Theory",
    format: "Written · 75 marks · 1h 30",
    target: "20 marks / day",
    metric: "marks, advanced calculations, precise explanations",
    why: "Rotate data representation, communications, hardware, system software, security and AI.",
    accent: "#31836f",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 20,
    defaultScore: 13,
    checks: [
      "Attempted a calculation / logic item",
      "Used exact technical vocabulary",
      "Recalled the weakest answer later",
    ],
    errors: [
      "Knowledge recall",
      "Calculation / representation",
      "Logic / BNF",
      "Explain / compare",
      "Algorithm / paradigm",
      "Time pressure",
    ],
  },
  {
    id: "cs-p4",
    subject: "Computer Science",
    level: "A2",
    paper: "P4",
    title: "Practical Programming",
    format: "On-computer practical · 75 marks · 2h 30",
    target: "1 working task / day",
    metric: "working tasks, test cases, evidence, debug time",
    why: "Code in the chosen language, test normal/boundary/invalid cases and save evidence.",
    accent: "#31836f",
    attemptedLabel: "Programming tasks",
    scoreLabel: "Tasks working",
    defaultAttempted: 1,
    defaultScore: 1,
    checks: [
      "Program ran end-to-end",
      "Tested normal, boundary and invalid data",
      "Saved required evidence",
    ],
    errors: [
      "Program design",
      "Syntax / language",
      "Logic / algorithm",
      "Data structure / OOP",
      "Testing / evidence",
      "Time pressure",
    ],
  },
  {
    id: "bus-p1",
    subject: "Business",
    level: "AS",
    paper: "P1",
    title: "Business Concepts 1",
    format: "4 short answers + 1 essay · 40 marks · 1h 15",
    target: "4 short parts + 1 plan / session",
    metric: "knowledge, application, analysis, evaluation",
    why: "Track short-answer precision separately from essay context, analysis and conclusion.",
    accent: "#8c5aa7",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 20,
    defaultScore: 13,
    checks: [
      "Definitions were precise",
      "Applied points to the business context",
      "Essay had analysis chains and a judgement",
    ],
    errors: [
      "Knowledge / definition",
      "Application / context",
      "Analysis chain",
      "Evaluation / judgement",
      "Structure",
      "Time allocation",
    ],
  },
  {
    id: "bus-p2",
    subject: "Business",
    level: "AS",
    paper: "P2",
    title: "Business Concepts 2",
    format: "2 data responses · 60 marks · 1h 30",
    target: "1 full data response / session",
    metric: "case evidence, calculations, analysis and evaluation",
    why: "Record completion of all six parts, use of case data and accuracy of quantitative work.",
    accent: "#8c5aa7",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 30,
    defaultScore: 20,
    checks: [
      "Used figures / facts from the data",
      "Showed calculations and units",
      "Applied analysis and evaluation to context",
      "Completed every sub-part",
    ],
    errors: [
      "Knowledge / definition",
      "Case application",
      "Calculation / ratio",
      "Analysis chain",
      "Evaluation / judgement",
      "Time allocation",
    ],
  },
  {
    id: "bus-p3",
    subject: "Business",
    level: "A2",
    paper: "P3",
    title: "Business Decision-Making",
    format: "5 case-study questions · 60 marks · 1h 45",
    target: "1 timed case section / session",
    metric: "case application, quantitative tools, recommendation",
    why: "Count case evidence, decision criteria, analytical links and the quality of the recommendation.",
    accent: "#8c5aa7",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 20,
    defaultScore: 13,
    checks: [
      "Used case evidence in every major answer",
      "Applied quantitative techniques correctly",
      "Compared options and decision criteria",
      "Gave a justified recommendation",
    ],
    errors: [
      "Knowledge / technique",
      "Case application",
      "Quantitative analysis",
      "Analysis chain",
      "Evaluation / recommendation",
      "Time allocation",
    ],
  },
  {
    id: "bus-p4",
    subject: "Business",
    level: "A2",
    paper: "P4",
    title: "Business Strategy",
    format: "2 case-study essays · 40 marks · 1h 15",
    target: "1 timed strategy essay / session",
    metric: "strategic tools, context, trade-offs, judgement",
    why: "Apply tools rather than name-drop them; compare alternatives and defend a contextual recommendation.",
    accent: "#8c5aa7",
    attemptedLabel: "Marks attempted",
    scoreLabel: "Marks earned",
    defaultAttempted: 20,
    defaultScore: 13,
    checks: [
      "Applied strategic tools to the case",
      "Compared alternatives and trade-offs",
      "Sustained evaluation throughout",
      "Finished with a justified recommendation",
    ],
    errors: [
      "Strategic knowledge",
      "Case application",
      "Tool use",
      "Analysis chain",
      "Evaluation / judgement",
      "Essay timing",
    ],
  },
];
const seed: Data = {
  logs: [
    {
      id: 1,
      subject: "Physics",
      component: "phy-p1",
      attempted: 15,
      correct: 10,
      minutes: 31,
      errorType: "Careless",
      createdAt: "Today",
    },
    {
      id: 2,
      subject: "Mathematics",
      component: "math-p3",
      attempted: 18,
      correct: 14,
      minutes: 42,
      errorType: "Algebra",
      createdAt: "Yesterday",
    },
    {
      id: 3,
      subject: "Computer Science",
      component: "cs-p4",
      attempted: 1,
      correct: 1,
      minutes: 48,
      errorType: "Testing",
      createdAt: "Mon",
    },
    {
      id: 4,
      subject: "Physics",
      component: "phy-p4",
      attempted: 25,
      correct: 16,
      minutes: 45,
      errorType: "Concept",
      createdAt: "Sun",
    },
  ],
  activities: [
    {
      id: 1,
      title: "Robotics Club",
      category: "STEM leadership",
      role: "Team lead",
      impact: "Led 6 students to prototype a low-cost irrigation sensor.",
      evidence: "Prototype photos + mentor note",
      hours: 42,
    },
  ],
  blocks: [
    {
      id: 1,
      startTime: "08:30",
      endTime: "09:20",
      label: "Physics P1 · 20 MCQs",
      subject: "Physics",
      color: "#f2b7a8",
      plannedMinutes: 50,
      doneMinutes: 31,
    },
    {
      id: 2,
      startTime: "09:35",
      endTime: "10:25",
      label: "Maths P3 · mixed questions",
      subject: "Mathematics",
      color: "#aecaf3",
      plannedMinutes: 50,
      doneMinutes: 50,
    },
    {
      id: 3,
      startTime: "11:00",
      endTime: "11:50",
      label: "CS P4 · one working task",
      subject: "Computer Science",
      color: "#a8dcca",
      plannedMinutes: 50,
      doneMinutes: 0,
    },
    {
      id: 4,
      startTime: "16:00",
      endTime: "16:25",
      label: "Error-log reattempts",
      subject: "Review",
      color: "#e8cb8c",
      plannedMinutes: 25,
      doneMinutes: 0,
    },
  ],
  media: [
    {
      id: 1,
      type: "text",
      content: "One question at a time. You do not need to feel ready.",
      label: "Start cue",
    },
  ],
  feedback: [
    {
      id: 1,
      note: "Putting the mark scheme out of sight helped. Start with 10 minutes tomorrow.",
      rating: 4,
      createdAt: "Yesterday",
    },
  ],
  componentTitles: {},
  recall: [
    {
      id: 1,
      subject: "Physics",
      question: "State Newton’s second law in momentum form.",
      answer:
        "The resultant force equals the rate of change of momentum: F = dp/dt.",
      nextReview: "Today",
      intervalDays: 0,
      lastRating: 0,
    },
  ],
  recallReviewed: 0,
  habits: {},
  mood: 4,
  sleep: 7.6,
  note: "Saturday morning is protected for a full Maths paper.",
  updatedAt: "Today, 18:10",
};
export default function Home() {
  const [data, setData] = useState<Data>(seed);
  const [subject, setSubject] = useState<SubjectKey>("all");
  const [view, setView] = useState<
    "today" | "plan" | "subjects" | "recall" | "activity"
  >("today");
  const [role, setRole] = useState<"Essa" | "Family">("Essa");
  const [logging, setLogging] = useState<Component | null>(null);
  const [blockForm, setBlockForm] = useState(false);
  const [activityForm, setActivityForm] = useState(false);
  const [recallForm, setRecallForm] = useState(false);
  const [titleEdit, setTitleEdit] = useState<Component | null>(null);
  const [focusOpen, setFocusOpen] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => {
    fetch("/api/progress")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setData((x) => ({ ...x, ...d })))
      .catch(() => {});
  }, []);
  const visitSeed = useMemo(() => data.updatedAt.split("").reduce((sum,char)=>sum+char.charCodeAt(0),0), [data.updatedAt]);
  const save = async (payload: Record<string, unknown>) => {
    try {
      const r = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!r.ok) throw new Error();
      const next = await r.json();
      setData((x) => ({ ...x, ...next }));
      setLogging(null);
      const messages: Record<string, string> = {
        practice: "Practice saved—the coach has recalculated.",
        focus: "Focus minutes saved.",
        block_add: "Time block added.",
        block_progress: "Block progress updated.",
        feedback: "Feedback saved for the next prompt.",
        activity_add: "Activity evidence saved.",
        component_title: "Paper title updated everywhere.",
        habit_toggle: "Shared check-in updated.",
        recall_add: "Recall card added for today.",
        recall_review: "Review saved; the card has been rescheduled.",
      };
      show(messages[String(payload.action)] || "Saved.");
    } catch {
      show("That did not save. Nothing was lost—please try once more.");
    }
  };
  const show = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 3000);
  };
  const titledComponents = useMemo(
    () =>
      components.map((c) => ({
        ...c,
        title: data.componentTitles[c.id] || c.title,
      })),
    [data.componentTitles],
  );
  const filtered = useMemo(
    () =>
      titledComponents.filter(
        (c) => subject === "all" || c.subject === subject,
      ),
    [subject, titledComponents],
  );
  return (
    <main className="app">
      {" "}
      <aside className="rail">
        <div className="personal">
          <div className="initial">E</div>
          <div>
            <b>Essa’s A Levels</b>
            <small>CIE · final year</small>
          </div>
        </div>
        <nav>
          <button
            className={view === "today" ? "active" : ""}
            onClick={() => setView("today")}
          >
            Today
          </button>
          <button
            className={view === "plan" ? "active" : ""}
            onClick={() => setView("plan")}
          >
            Time blocks
          </button>
          <button
            className={view === "subjects" ? "active" : ""}
            onClick={() => setView("subjects")}
          >
            Subjects
          </button>
          <button
            className={view === "recall" ? "active" : ""}
            onClick={() => setView("recall")}
          >
            Active recall
          </button>
          <button
            className={view === "activity" ? "active" : ""}
            onClick={() => setView("activity")}
          >
            Activities
          </button>
        </nav>
        <FocusTimer
          onLog={(minutes) => save({ action: "focus", minutes })}
          onExpand={() => setFocusOpen(true)}
        />
        <div className="role">
          <span>Viewing as</span>
          <button onClick={() => setRole(role === "Essa" ? "Family" : "Essa")}>
            {role} ▾
          </button>
        </div>
      </aside>{" "}
      <section className="main">
        {" "}
        <header>
          <div className="mobile-title">
            <b>Essa’s A Levels</b>
            <small>CIE · final year</small>
          </div>
          <div className="subject-tabs">
            {(
              [
                "all",
                "Mathematics",
                "Physics",
                "Economics",
                "Computer Science",
                "Business",
              ] as SubjectKey[]
            ).map((s) => (
              <button
                key={s}
                className={subject === s ? "active" : ""}
                onClick={() => {
                  setSubject(s);
                  if (s !== "all") setView("subjects");
                }}
              >
                {s === "all"
                  ? "Overall"
                  : s === "Computer Science"
                    ? "Computer Sci."
                    : s}
              </button>
            ))}
          </div>
          <span className="saved">● Saved {data.updatedAt}</span>
        </header>{" "}
        {view === "today" && (
          <Today
            data={data}
            components={titledComponents}
            onLog={setLogging}
            onSave={save}
            role={role}
            visitSeed={visitSeed}
          />
        )}{" "}
        {view === "plan" && (
          <TimeBlocks
            data={data}
            onAdd={() => setBlockForm(true)}
            onProgress={(block, minutes) =>
              save({ action: "block_progress", id: block.id, minutes })
            }
            onFocus={() => setFocusOpen(true)}
          />
        )}{" "}
        {view === "subjects" && (
          <Subjects
            subject={subject}
            components={filtered}
            logs={data.logs}
            onLog={setLogging}
            onEdit={setTitleEdit}
            visitSeed={visitSeed}
          />
        )}{" "}
        {view === "recall" && (
          <Recall
            data={data}
            onReview={save}
            onAdd={() => setRecallForm(true)}
            visitSeed={visitSeed}
          />
        )}{" "}
        {view === "activity" && (
          <Activities
            data={data}
            onAdd={() => setActivityForm(true)}
            visitSeed={visitSeed}
          />
        )}{" "}
      </section>{" "}
      <div className="mobile-nav">
        <button
          onClick={() => setView("today")}
          className={view === "today" ? "active" : ""}
        >
          Today
        </button>
        <button
          onClick={() => setView("plan")}
          className={view === "plan" ? "active" : ""}
        >
          Blocks
        </button>
        <button
          onClick={() => setView("subjects")}
          className={view === "subjects" ? "active" : ""}
        >
          Subjects
        </button>
        <button
          onClick={() => setView("recall")}
          className={view === "recall" ? "active" : ""}
        >
          Recall
        </button>
        <button
          onClick={() => setView("activity")}
          className={view === "activity" ? "active" : ""}
        >
          Activities
        </button>
      </div>{" "}
      {logging && (
        <LogSheet
          component={logging}
          onClose={() => setLogging(null)}
          onSave={save}
        />
      )}{" "}
      {blockForm && (
        <BlockSheet
          onClose={() => setBlockForm(false)}
          onSave={(p) => {
            save(p);
            setBlockForm(false);
          }}
        />
      )}{" "}
      {activityForm && (
        <ActivitySheet
          onClose={() => setActivityForm(false)}
          onSave={(p) => {
            save(p);
            setActivityForm(false);
          }}
        />
      )}{" "}
      {recallForm && (
        <RecallSheet
          onClose={() => setRecallForm(false)}
          onSave={(p) => {
            save(p);
            setRecallForm(false);
          }}
        />
      )}{" "}
      {titleEdit && (
        <TitleSheet
          component={titleEdit}
          onClose={() => setTitleEdit(null)}
          onSave={(p) => {
            save(p);
            setTitleEdit(null);
          }}
        />
      )}{" "}
      {focusOpen && (
        <FocusMode
          blocks={data.blocks}
          media={data.media}
          feedback={data.feedback}
          onClose={() => setFocusOpen(false)}
          onFinish={(p) => {
            save(p);
            setFocusOpen(false);
          }}
          onMedia={(m) => setData((x) => ({ ...x, media: [m, ...x.media] }))}
        />
      )}{" "}
      {toast && <div className="toast">✓ {toast}</div>}{" "}
    </main>
  );
}
function pick<T>(items: T[], seed: number) {
  return items[Math.abs(seed) % items.length];
}
const isToday = (value: string) =>
  value === new Date().toISOString().slice(0, 10);
function coachFor(data: Data, items: Component[]) {
  const stats = items.map((c) => {
    const ls = data.logs.filter((l) => l.component === c.id);
    const attempted = ls.reduce((s, l) => s + l.attempted, 0),
      correct = ls.reduce((s, l) => s + l.correct, 0);
    return {
      c,
      attempted,
      accuracy: attempted ? correct / attempted : 1,
      last: ls[0],
    };
  });
  const weak = stats
    .filter((s) => s.attempted > 0)
    .sort((a, b) => a.accuracy - b.accuracy)[0];
  const untouched = stats.find((s) => s.attempted === 0);
  if (weak && weak.accuracy < 0.72)
    return {
      component: weak.c,
      title: `${weak.c.subject} ${weak.c.paper}: repair before volume`,
      text: `Score rate is ${Math.round(weak.accuracy * 100)}%. Do ${Math.min(5, weak.c.defaultAttempted)} untimed marks or items, then redo only the miss without notes.`,
      reason: `The latest pattern points to ${weak.last?.errorType || "an accuracy gap"}; immediate correction is higher-value than another full set.`,
    };
  if (untouched)
    return {
      component: untouched.c,
      title: `Give ${untouched.c.subject} ${untouched.c.paper} a five-minute touch`,
      text: `Open one ${untouched.c.title} question and attempt only the first scorable part. Stop after five minutes if needed.`,
      reason:
        "An unseen component needs a low-friction first data point before the tracker can recommend volume or timing.",
    };
  const c = items.find((x) => x.id === "phy-p1") || items[0];
  return {
    component: c,
    title: "Add one timed calibration",
    text: `Attempt a short ${c.title} set under paper pace, then review every uncertain answer.`,
    reason:
      "Recent accuracy is stable enough to test pace without increasing the workload sharply.",
  };
}

function Today({
  data,
  components: items,
  onLog,
  onSave,
  role,
  visitSeed,
}: {
  data: Data;
  components: Component[];
  onLog: (c: Component) => void;
  onSave: (p: Record<string, unknown>) => void;
  role: string;
  visitSeed: number;
}) {
  const today = data.logs.filter((l) => isToday(l.createdAt));
  const attempted = today.reduce((s, l) => s + l.attempted, 0);
  const correct = today.reduce((s, l) => s + l.correct, 0);
  const focus = today.reduce((s, l) => s + l.minutes, 0);
  const goals = ["phy-p1", "math-p3", "econ-p2", "cs-p4", "bus-p3"].map(
    (id) => items.find((c) => c.id === id)!,
  );
  const coach = coachFor(data, items);
  const openBlocks = data.blocks.filter(
    (b) => b.doneMinutes < b.plannedMinutes,
  ).length;
  const checked = Object.values(data.habits).filter(Boolean).length;
  const visitCue = pick(
    [
      `${data.recall.length} recall card${data.recall.length === 1 ? "" : "s"} due before tomorrow’s forgetting curve wins.`,
      `${openBlocks} time block${openBlocks === 1 ? "" : "s"} still open; the smallest one is the easiest restart.`,
      `${checked}/5 shared check-ins are visible to family today—honest beats perfect.`,
    ],
    visitSeed,
  );
  const goalTargets: Record<string, number> = {
    "phy-p1": 20,
    "math-p3": 25,
    "econ-p2": 20,
    "cs-p4": 1,
    "bus-p3": 20,
  };
  return (
    <div className="page">
      <div className="hello">
        <div>
          <p className="kicker">
            {new Intl.DateTimeFormat("en", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })
              .format(new Date())
              .toUpperCase()}{" "}
            · LIVE PLAN
          </p>
          <h1>
            {role === "Essa"
              ? attempted
                ? `${attempted} useful marks or questions are already real.`
                : "What’s the smallest useful thing you can do?"
              : "A quick, honest view of today."}
          </h1>
          <p>
            {role === "Essa"
              ? visitCue
              : `${checked}/5 shared check-ins complete. Support the next action; Essa keeps ownership of the plan.`}
          </p>
        </div>
        <div className="today-score">
          <b>{attempted}</b>
          <span>questions / marks today</span>
        </div>
      </div>{" "}
      <section className="quick">
        <div>
          <p className="kicker">QUICK LOG</p>
          <h2>
            {attempted
              ? `Add the next result—today’s accuracy is ${correct ? Math.round((correct / attempted) * 100) : 0}%.`
              : `Start with ${coach.component.subject} ${coach.component.paper}; the first entry calibrates the plan.`}
          </h2>
        </div>
        <div className="quick-actions">
          {goals.map((c) => (
            <button key={c.id} onClick={() => onLog(c)}>
              <span style={{ background: c.accent }}>{c.paper}</span>
              <b>{c.subject}</b>
              <small>
                {c.level} · {c.title}
              </small>
              <i>＋</i>
            </button>
          ))}
        </div>
      </section>{" "}
      <div className="summary">
        <div>
          <small>Today</small>
          <b>{attempted}</b>
          <span>attempted</span>
        </div>
        <div>
          <small>Accuracy</small>
          <b>
            {correct ? Math.round((correct / attempted) * 100) : "—"}
            {correct ? "%" : ""}
          </b>
          <span>from logged work</span>
        </div>
        <div>
          <small>Focused</small>
          <b>{focus}m</b>
          <span>question practice</span>
        </div>
        <div>
          <small>Energy</small>
          <b>{data.mood}/5</b>
          <span>no judgement</span>
        </div>
      </div>{" "}
      <Accountability data={data} role={role} onSave={onSave} />{" "}
      <div className="two-col">
        <section className="panel">
          <div className="panel-head">
            <div>
              <p className="kicker">TODAY’S FIVE</p>
              <h2>
                {
                  goals.filter((g) =>
                    data.logs.some(
                      (l) => l.component === g.id && isToday(l.createdAt),
                    ),
                  ).length
                }
                /5 subjects touched today
              </h2>
            </div>
            <span>Flexible targets</span>
          </div>
          {goals.map((g) => {
            const logs = data.logs.filter(
              (l) => l.component === g.id && isToday(l.createdAt),
            );
            const done = logs.reduce((s, l) => s + l.attempted, 0);
            const target = goalTargets[g.id];
            return (
              <div className="goal" key={g.id}>
                <button className="check" onClick={() => onLog(g)}>
                  +
                </button>
                <div>
                  <b>
                    {g.subject} · {g.level} {g.paper}
                  </b>
                  <span>{g.target}</span>
                  <div className="bar">
                    <i
                      style={{
                        width: `${Math.min(100, (done / target) * 100)}%`,
                        background: g.accent,
                      }}
                    ></i>
                  </div>
                </div>
                <strong>
                  {done}/{target}
                </strong>
              </div>
            );
          })}
          <p className="gentle">
            Missed a target? It rolls forward as a smaller restart—never a
            broken streak.
          </p>
        </section>{" "}
        <section className="panel nudge">
          <p className="kicker">RIGHT-SIZED NUDGE</p>
          <span className="spark">✦</span>
          <h2>
            {role === "Essa"
              ? coach.title
              : "Encourage the suggested restart, not the score"}
          </h2>
          <p>
            {role === "Essa"
              ? coach.text
              : `Try: “${coach.text} Want me to check back after?”`}
          </p>
          <button
            onClick={() =>
              role === "Essa"
                ? onLog(coach.component)
                : navigator.clipboard?.writeText(
                    `${coach.text} Want me to check back after?`,
                  )
            }
          >
            {role === "Essa" ? `Log ${coach.component.paper}` : "Copy message"}
          </button>
          <small>Why this now: {coach.reason}</small>
        </section>{" "}
      </div>{" "}
      <Recommendations data={data} components={items} visitSeed={visitSeed} />{" "}
      <section className="panel recent">
        <div className="panel-head">
          <div>
            <p className="kicker">RECENT PRACTICE</p>
            <h2>
              {data.logs.length
                ? `${data.logs.length} recent signals are shaping the next prompt`
                : "The first log will shape the next prompt"}
            </h2>
          </div>
        </div>
        <div className="log-table">
          {data.logs.slice(0, 6).map((l) => {
            const c = items.find((x) => x.id === l.component);
            return (
              <div key={l.id}>
                <span className="paper-tag" style={{ background: c?.accent }}>
                  {c?.paper}
                </span>
                <div>
                  <b>
                    {l.subject} · {c?.title}
                  </b>
                  <small>
                    {l.attempted} attempted · {l.minutes} min ·{" "}
                    {l.errorType || "reviewed"}
                    {l.details ? ` · ${l.details}` : ""}
                  </small>
                </div>
                <strong>
                  {l.correct}/{l.attempted}
                  <small>{c?.scoreLabel || "correct"}</small>
                </strong>
              </div>
            );
          })}
        </div>
      </section>{" "}
    </div>
  );
}
const sharedHabits = [
  {
    id: "phone",
    icon: "↗",
    title: "Phone parked",
    detail: "Before the first focus sprint",
  },
  {
    id: "paper",
    icon: "✓",
    title: "Past-paper touch",
    detail: "At least one scorable part",
  },
  {
    id: "review",
    icon: "↺",
    title: "Reviewed a miss",
    detail: "Redone without the scheme",
  },
  {
    id: "recall",
    icon: "?",
    title: "Active recall",
    detail: "One answer before notes",
  },
  {
    id: "feedback",
    icon: "✦",
    title: "Left feedback",
    detail: "One useful sentence",
  },
];
function Accountability({
  data,
  role,
  onSave,
}: {
  data: Data;
  role: string;
  onSave: (p: Record<string, unknown>) => void;
}) {
  const done = sharedHabits.filter((h) => data.habits[h.id]).length;
  return (
    <section className="accountability panel">
      <div className="panel-head">
        <div>
          <p className="kicker">SHARED WITH FAMILY · TODAY</p>
          <h2>
            {done === 5
              ? "All five signals are complete—stop chasing the streak."
              : `${5 - done} honest check-in${5 - done === 1 ? "" : "s"} still open`}
          </h2>
        </div>
        <span>{role === "Family" ? "Read-only support" : "Tap once"}</span>
      </div>
      <div className="habit-row">
        {sharedHabits.map((h) => (
          <button
            key={h.id}
            disabled={role === "Family"}
            className={data.habits[h.id] ? "done" : ""}
            onClick={() =>
              onSave({
                action: "habit_toggle",
                habitId: h.id,
                completed: data.habits[h.id] ? 0 : 1,
              })
            }
          >
            <i>{data.habits[h.id] ? "✓" : h.icon}</i>
            <b>{h.title}</b>
            <small>{data.habits[h.id] ? "Shared as done" : h.detail}</small>
          </button>
        ))}
      </div>
      <p className="gentle">
        Inspired by HabitShare: one-tap signals, visible progress and no forced
        public streak. Family sees the same truth without editing Essa’s work.
      </p>
    </section>
  );
}

function Recommendations({
  data,
  components: items,
  visitSeed,
}: {
  data: Data;
  components: Component[];
  visitSeed: number;
}) {
  const coach = coachFor(data, items);
  const recentErrors = data.logs.filter(
    (l) => l.errorType && l.errorType !== "None / smooth",
  );
  const commonError = recentErrors.reduce(
    (best, e) => {
      const count = recentErrors.filter(
        (x) => x.errorType === e.errorType,
      ).length;
      return count > best.count ? { name: e.errorType, count } : best;
    },
    { name: "No repeated friction yet", count: 0 },
  );
  const tips = [
    {
      tag: `${coach.component.subject.toUpperCase()} ${coach.component.paper}`,
      title: coach.title,
      text: coach.text,
      action: `Next: ${coach.component.title}`,
    },
    {
      tag: "ERROR PATTERN",
      title:
        commonError.count > 1
          ? `${commonError.name} has repeated ${commonError.count} times`
          : "Keep labelling the miss",
      text:
        commonError.count > 1
          ? `Before the next set, write one prevention cue for “${commonError.name}”. Recheck it before submitting each answer.`
          : "Two matching error labels are enough for the coach to propose a prevention cue.",
      action:
        commonError.count > 1
          ? "Use a pre-answer cue"
          : "Collect one more signal",
    },
    {
      tag: "ACTIVE RECALL",
      title: data.recall.length
        ? `${data.recall.length} card${data.recall.length === 1 ? "" : "s"} due now`
        : "Recall queue is clear",
      text: data.recall.length
        ? "Answer aloud or on paper before revealing. Rate the memory, not confidence; difficult cards return sooner."
        : "Add a card from the next mark-scheme phrase or error you want to retrieve unaided.",
      action: data.recall.length
        ? "Review before more input"
        : "Create from an error",
    },
    {
      tag: "FEEDBACK LOOP",
      title:
        data.feedback[0]?.rating && data.feedback[0].rating < 3
          ? "Shorten the next block"
          : pick(
              [
                "Repeat what helped",
                "Protect the setup",
                "Keep the next block specific",
              ],
              visitSeed,
            ),
      text:
        data.feedback[0]?.note ||
        "After the block, record one thing that helped and one change for next time. Keep it to one sentence.",
      action: "Review after focusing",
    },
  ];
  return (
    <section className="recommend">
      <div className="recommend-head">
        <div>
          <p className="kicker">SMART FEEDBACK · PRIVATE RULES</p>
          <h2>Four useful next moves</h2>
        </div>
        <span>Recomputed from Essa’s logs</span>
      </div>
      <div className="tip-grid">
        {tips.map((t) => (
          <article key={t.tag}>
            <small>{t.tag}</small>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <b>{t.action} →</b>
          </article>
        ))}
      </div>
      <p className="evidence-note">
        These recommendations are recalculated locally from scores, error
        labels, recall due dates and focus feedback. Generative AI can be added
        later with a private API key; this version never pretends rule-based
        feedback came from an AI model.
      </p>
    </section>
  );
}
function Subjects({
  subject,
  components: items,
  logs,
  onLog,
  onEdit,
  visitSeed,
}: {
  subject: SubjectKey;
  components: Component[];
  logs: Log[];
  onLog: (c: Component) => void;
  onEdit: (c: Component) => void;
  visitSeed: number;
}) {
  const title = subject === "all" ? "All 23 CIE components" : subject;
  return (
    <div className="page">
      <div className="page-title">
        <p className="kicker">COMPONENT VIEW · AS + A2</p>
        <h1>{title}</h1>
        <p>
          {logs.length
            ? `${logs.length} practice logs are active. Cards below now explain the most useful next action from their own score and recency.`
            : `No practice signal yet. Log one small attempt and every component card will replace its setup cue with targeted feedback.`}
        </p>
      </div>
      <div className="component-grid">
        {items.map((c) => {
          const ls = logs.filter((l) => l.component === c.id),
            attempted = ls.reduce((s, l) => s + l.attempted, 0),
            correct = ls.reduce((s, l) => s + l.correct, 0),
            mins = ls.reduce((s, l) => s + l.minutes, 0);
          return (
            <article
              className="component"
              key={c.id}
              style={{ "--accent": c.accent } as React.CSSProperties}
            >
              <div className="comp-top">
                <span>{c.paper}</span>
                <div>
                  <small>
                    {c.subject} · {c.level}
                  </small>
                  <h2>{c.title}</h2>
                </div>
                <div className="comp-actions">
                  <button onClick={() => onEdit(c)}>Edit title</button>
                  <button onClick={() => onLog(c)}>＋ Log</button>
                </div>
              </div>
              <p className="format">{c.format}</p>
              <div className="comp-stats">
                <div>
                  <b>{attempted || "—"}</b>
                  <small>attempted</small>
                </div>
                <div>
                  <b>
                    {attempted
                      ? Math.round((correct / attempted) * 100) + "%"
                      : "—"}
                  </b>
                  <small>score rate</small>
                </div>
                <div>
                  <b>{mins ? mins + "m" : "—"}</b>
                  <small>practice</small>
                </div>
              </div>
              <div className="metric-line">
                <small>TAILORED METRICS</small>
                <b>{c.metric}</b>
              </div>
              <div className="target">
                <span>Daily / weekly target</span>
                <b>{c.target}</b>
              </div>
              <p className="why">
                ↗{" "}
                {attempted === 0
                  ? pick(
                      [
                        `Start with ${Math.min(c.defaultAttempted, 5)} ${c.attemptedLabel.toLowerCase()} to calibrate this paper.`,
                        `No score needed yet—attempt the first scorable part and stop.`,
                        `Create the first signal with an untimed micro-set.`,
                      ],
                      visitSeed + c.id.length,
                    )
                  : correct / attempted < 0.72
                    ? `Current score rate is ${Math.round((correct / attempted) * 100)}%. Reattempt the latest ${ls[0]?.errorType || "miss"} before adding volume.`
                    : pick(
                        [
                          `Score rate is ${Math.round((correct / attempted) * 100)}%; add a short timed set and keep review time equal to solving time.`,
                          `This component is stable enough for interleaved practice with one weaker paper.`,
                          `Keep the method: ${c.why}`,
                        ],
                        visitSeed + c.id.length,
                      )}
              </p>
            </article>
          );
        })}
      </div>
      <ResearchNote />
    </div>
  );
}
function Activities({
  data,
  onAdd,
  visitSeed,
}: {
  data: Data;
  onAdd: () => void;
  visitSeed: number;
}) {
  const totalHours = data.activities.reduce((s, a) => s + a.hours, 0),
    missingProof = data.activities.filter((a) => !a.evidence.trim()).length;
  return (
    <div className="page">
      <div className="page-title">
        <p className="kicker">COLLEGE APPLICATIONS</p>
        <h1>Evidence, not a second job</h1>
        <p>
          {missingProof
            ? `${missingProof} activity ${missingProof === 1 ? "entry needs" : "entries need"} evidence; add a link, file description or named verifier.`
            : `${data.activities.length} activities and ${totalHours} hours are recorded. The next valuable update is an outcome, not another generic hour.`}
        </p>
      </div>
      <div className="activity-card">
        {data.activities.map((a) => (
          <article key={a.id}>
            <span>{a.title[0]}</span>
            <div>
              <small>{a.category}</small>
              <h2>{a.title}</h2>
              <b>{a.role}</b>
              <p>{a.impact}</p>
              <em>Proof: {a.evidence}</em>
            </div>
            <strong>
              {a.hours}
              <small>hours</small>
            </strong>
          </article>
        ))}
        <button className="add-activity" onClick={onAdd}>
          ＋ Add a quick evidence note
        </button>
      </div>
      <section className="panel prompt">
        <p className="kicker">ONE USEFUL PROMPT</p>
        <h2>
          {pick(
            [
              "What changed because you were there?",
              "What did you initiate rather than attend?",
              "Which result could another person verify?",
            ],
            visitSeed,
          )}
        </h2>
        <p>
          {data.activities[0]
            ? `For ${data.activities[0].title}, add one number, decision or before/after result that proves ${data.activities[0].impact.toLowerCase()}`
            : "Add the first activity using role, action, measurable result and proof."}
        </p>
      </section>
    </div>
  );
}

function Recall({
  data,
  onReview,
  onAdd,
  visitSeed,
}: {
  data: Data;
  onReview: (p: Record<string, unknown>) => void;
  onAdd: () => void;
  visitSeed: number;
}) {
  const [revealedId, setRevealedId] = useState<number | null>(null);
  const card = data.recall[0];
  const revealed = Boolean(card && revealedId === card.id);
  const review = (rating: number) => {
    if (!card) return;
    setRevealedId(null);
    onReview({ action: "recall_review", id: card.id, rating });
  };
  return (
    <div className="page recall-page">
      <div className="page-title">
        <p className="kicker">ACTIVE RECALL · SPACED RETURN</p>
        <h1>
          {card
            ? `${data.recall.length} answer${data.recall.length === 1 ? "" : "s"} due from memory`
            : "Recall queue clear"}
        </h1>
        <p>
          {card
            ? pick(
                [
                  "Say or write the answer before revealing it. Recognition is not retrieval.",
                  "Use a blank page. If the first step is missing, rate the card honestly and let it return sooner.",
                  "Keep the answer short enough to reproduce under exam pressure.",
                ],
                visitSeed,
              )
            : `${data.recallReviewed} reviews have been saved. Add the next card from an error log or exact mark-scheme phrase.`}
        </p>
      </div>
      <div className="recall-layout">
        <section className="recall-card panel">
          {card ? (
            <>
              <div className="recall-meta">
                <span>{card.subject}</span>
                <small>
                  Interval: {card.intervalDays || "new"}
                  {card.intervalDays ? " days" : ""}
                </small>
              </div>
              <p className="recall-question">{card.question}</p>
              {revealed ? (
                <div className="recall-answer">
                  <small>MODEL ANSWER</small>
                  <p>{card.answer}</p>
                </div>
              ) : (
                <button
                  className="reveal"
                  onClick={() => setRevealedId(card.id)}
                >
                  Reveal only after answering
                </button>
              )}
              {revealed && (
                <div className="recall-ratings">
                  <button
                    onClick={() => review(1)}
                  >
                    <b>Again</b>
                    <small>Today</small>
                  </button>
                  <button
                    onClick={() => review(2)}
                  >
                    <b>Hard</b>
                    <small>Soon</small>
                  </button>
                  <button
                    onClick={() => review(3)}
                  >
                    <b>Good</b>
                    <small>Longer</small>
                  </button>
                  <button
                    onClick={() => review(4)}
                  >
                    <b>Easy</b>
                    <small>Much later</small>
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <span className="recall-clear">✓</span>
              <h2>Nothing is due right now.</h2>
              <p>
                The queue will bring cards back according to the difficulty Essa
                reports—not an arbitrary streak.
              </p>
            </>
          )}
        </section>
        <aside className="recall-side panel">
          <p className="kicker">MAKE A GOOD CARD</p>
          <h2>One prompt, one retrievable idea.</h2>
          <ul>
            <li>Turn an error into a question.</li>
            <li>Require production, not recognition.</li>
            <li>Keep the answer mark-scheme sized.</li>
            <li>Use diagrams or working on paper when needed.</li>
          </ul>
          <button onClick={onAdd}>＋ Add recall card</button>
          <small>{data.recallReviewed} total reviews saved</small>
        </aside>
      </div>
    </div>
  );
}

function TimeBlocks({
  data,
  onAdd,
  onProgress,
  onFocus,
}: {
  data: Data;
  onAdd: () => void;
  onProgress: (b: TimeBlock, m: number) => void;
  onFocus: () => void;
}) {
  const planned = data.blocks.reduce((s, b) => s + b.plannedMinutes, 0),
    done = data.blocks.reduce(
      (s, b) => s + Math.min(b.doneMinutes, b.plannedMinutes),
      0,
    ),
    fill = planned ? Math.round((done / planned) * 100) : 0;
  return (
    <div className="page">
      <div className="block-title">
        <div className="page-title">
          <p className="kicker">TIME BLOCKS · TODAY</p>
          <h1>
            {fill >= 100
              ? "The planned day is filled."
              : fill
                ? `${planned - done} planned minutes remain.`
                : "Choose the first block, not the whole day."}
          </h1>
          <p>
            {fill >= 100
              ? "Stop adding work. Review one mistake or close the day with feedback."
              : data.blocks.find((b) => b.doneMinutes < b.plannedMinutes)
                ? `Next open block: ${data.blocks.find((b) => b.doneMinutes < b.plannedMinutes)?.label}. A 10-minute start would move it immediately.`
                : "Add one specific paper and question range; empty space is information, not failure."}
          </p>
        </div>
        <div
          className="fill-ring"
          style={{ "--fill": `${fill * 3.6}deg` } as React.CSSProperties}
        >
          <span>
            <b>{fill}%</b>
            <small>filled</small>
          </span>
        </div>
      </div>{" "}
      <div className="block-actions">
        <button className="start-focus" onClick={onFocus}>
          ▶ Enter focus mode
        </button>
        <button onClick={onAdd}>＋ Add time block</button>
        <div>
          <span>{done} min focused</span>
          <i>/</i>
          <span>{planned} min planned</span>
        </div>
      </div>{" "}
      <div className="timeline">
        <div className="timeline-head">
          <p className="kicker">YOUR DAY</p>
          <span>
            {fill
              ? `${done} of ${planned} minutes are evidenced.`
              : "No focused minutes logged yet; begin with the shortest block."}
          </span>
        </div>
        {data.blocks.map((b, i) => {
          const pct = Math.min(
            100,
            Math.round((b.doneMinutes / b.plannedMinutes) * 100),
          );
          return (
            <article className="time-row" key={b.id}>
              <div className="time">
                <b>{b.startTime}</b>
                <span>{b.endTime}</span>
              </div>
              <div
                className="time-card"
                style={{
                  background: b.color,
                  minHeight: `${Math.max(76, b.plannedMinutes * 1.35)}px`,
                }}
              >
                <div className="block-fill" style={{ width: `${pct}%` }}></div>
                <div className="block-copy">
                  <small>{b.subject}</small>
                  <h2>{b.label}</h2>
                  <span>{b.plannedMinutes} min block</span>
                </div>
                <div className="block-progress">
                  <b>{pct}%</b>
                  <span>
                    {b.doneMinutes}/{b.plannedMinutes}m
                  </span>
                  <button
                    disabled={pct >= 100}
                    onClick={() =>
                      onProgress(
                        b,
                        Math.min(25, b.plannedMinutes - b.doneMinutes),
                      )
                    }
                  >
                    {pct >= 100 ? "Filled ✓" : "＋ 25 min"}
                  </button>
                </div>
              </div>
              {i < data.blocks.length - 1 && (
                <div className="gap-line">
                  <span>break / transition</span>
                </div>
              )}
            </article>
          );
        })}
      </div>{" "}
      <section className="block-coach">
        <div>
          <p className="kicker">FILL THE BLOCK, NOT THE WHOLE DAY</p>
          <h2>Make starting automatic</h2>
          <p>
            <b>If</b> the block begins, <b>then</b> the phone goes outside
            reach, one paper opens, and the 10-minute timer starts. When ten
            minutes end, Essa may stop without guilt—or continue.
          </p>
        </div>
        <div className="setup-list">
          <span>1</span>
          <p>
            <b>Phone away</b>
            <small>Another room is better than face-down.</small>
          </p>
          <span>2</span>
          <p>
            <b>One visible task</b>
            <small>Write the exact paper and question range.</small>
          </p>
          <span>3</span>
          <p>
            <b>Immediate finish</b>
            <small>Fill the block and leave one feedback sentence.</small>
          </p>
        </div>
      </section>{" "}
    </div>
  );
}
function ActivitySheet({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (p: Record<string, unknown>) => void;
}) {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave({
      action: "activity_add",
      ...Object.fromEntries(new FormData(e.currentTarget).entries()),
    });
  };
  return (
    <div className="backdrop">
      <form className="sheet" onSubmit={submit}>
        <button type="button" className="x" onClick={onClose}>
          ×
        </button>
        <p className="kicker">COLLEGE EVIDENCE</p>
        <h2>Add what actually changed</h2>
        <p className="sheet-help">
          A role plus a measurable contribution is more useful than an activity
          name alone.
        </p>
        <div className="fields two">
          <label>
            Activity
            <input name="title" required placeholder="Robotics Club" />
          </label>
          <label>
            Category
            <input name="category" required placeholder="STEM leadership" />
          </label>
        </div>
        <div className="fields two">
          <label>
            Your role
            <input name="role" required placeholder="Team lead" />
          </label>
          <label>
            Hours so far
            <input
              name="hours"
              type="number"
              min="0"
              defaultValue="1"
              required
            />
          </label>
        </div>
        <label>
          Contribution and result
          <input
            name="impact"
            required
            placeholder="Led six students to build…"
          />
        </label>
        <label>
          Evidence
          <input
            name="evidence"
            required
            placeholder="Photo, certificate, link or verifier"
          />
        </label>
        <button className="save-log">Save evidence</button>
      </form>
    </div>
  );
}

function RecallSheet({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (p: Record<string, unknown>) => void;
}) {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave({
      action: "recall_add",
      ...Object.fromEntries(new FormData(e.currentTarget).entries()),
    });
  };
  return (
    <div className="backdrop">
      <form className="sheet" onSubmit={submit}>
        <button type="button" className="x" onClick={onClose}>
          ×
        </button>
        <p className="kicker">NEW RECALL CARD</p>
        <h2>Turn one gap into a prompt</h2>
        <p className="sheet-help">
          Use a question Essa must answer without seeing choices or notes.
        </p>
        <label>
          Subject
          <select name="subject">
            {[
              "Mathematics",
              "Physics",
              "Economics",
              "Computer Science",
              "Business",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Question
          <input
            name="question"
            required
            placeholder="What must a strong conclusion include?"
          />
        </label>
        <label>
          Short model answer
          <textarea
            name="answer"
            required
            placeholder="Contextual judgement + condition + reason…"
          />
        </label>
        <button className="save-log">Add to today’s queue</button>
      </form>
    </div>
  );
}

function TitleSheet({
  component,
  onClose,
  onSave,
}: {
  component: Component;
  onClose: () => void;
  onSave: (p: Record<string, unknown>) => void;
}) {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    onSave({
      action: "component_title",
      component: component.id,
      title: f.get("title"),
    });
  };
  return (
    <div className="backdrop">
      <form className="sheet" onSubmit={submit}>
        <button type="button" className="x" onClick={onClose}>
          ×
        </button>
        <span className="sheet-paper" style={{ background: component.accent }}>
          {component.paper}
        </span>
        <p className="kicker">
          {component.subject} · {component.level}
        </p>
        <h2>Edit the paper title</h2>
        <p className="sheet-help">
          Use the teacher’s label, exam code or Essa’s preferred shorthand. The
          official paper structure stays unchanged.
        </p>
        <label>
          Visible title
          <input
            name="title"
            defaultValue={component.title}
            required
            autoFocus
          />
        </label>
        <button className="save-log">Save title</button>
      </form>
    </div>
  );
}

function BlockSheet({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (p: Record<string, unknown>) => void;
}) {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget),
      start = String(f.get("startTime")),
      end = String(f.get("endTime"));
    const [sh, sm] = start.split(":").map(Number),
      [eh, em] = end.split(":").map(Number),
      planned = Math.max(10, eh * 60 + em - (sh * 60 + sm));
    onSave({
      action: "block_add",
      ...Object.fromEntries(f.entries()),
      plannedMinutes: planned,
    });
  };
  return (
    <div className="backdrop">
      <form className="sheet" onSubmit={submit}>
        <button type="button" className="x" onClick={onClose}>
          ×
        </button>
        <p className="kicker">NEW TIME BLOCK</p>
        <h2>What gets this time?</h2>
        <p className="sheet-help">
          Specific beats ambitious. “Physics P1 Q1–20” is enough.
        </p>
        <label>
          Block label
          <input
            name="label"
            placeholder="Physics P1 · questions 1–20"
            required
            autoFocus
          />
        </label>
        <div className="fields two">
          <label>
            Starts
            <input name="startTime" type="time" defaultValue="09:00" required />
          </label>
          <label>
            Ends
            <input name="endTime" type="time" defaultValue="09:50" required />
          </label>
        </div>
        <div className="fields two">
          <label>
            Subject
            <select name="subject">
              <option>Mathematics</option>
              <option>Physics</option>
              <option>Economics</option>
              <option>Computer Science</option>
              <option>Business</option>
              <option>Review</option>
              <option>Break</option>
            </select>
          </label>
          <label>
            Colour
            <select name="color">
              <option value="#aecaf3">Blue</option>
              <option value="#f2b7a8">Coral</option>
              <option value="#e8cb8c">Gold</option>
              <option value="#a8dcca">Mint</option>
              <option value="#cbb9e9">Lilac</option>
            </select>
          </label>
        </div>
        <button className="save-log">Add to today</button>
      </form>
    </div>
  );
}
function FocusMode({
  blocks,
  media,
  feedback,
  onClose,
  onFinish,
  onMedia,
}: {
  blocks: TimeBlock[];
  media: FocusMedia[];
  feedback: Feedback[];
  onClose: () => void;
  onFinish: (p: Record<string, unknown>) => void;
  onMedia: (m: FocusMedia) => void;
}) {
  const [phase, setPhase] = useState<"setup" | "focus" | "done">("setup"),
    [minutes, setMinutes] = useState(25),
    [left, setLeft] = useState(25 * 60),
    [running, setRunning] = useState(false),
    [phoneAway, setPhoneAway] = useState(false),
    [task, setTask] = useState(
      blocks.find((b) => b.doneMinutes < b.plannedMinutes)?.label ||
        "Physics P1 · questions 1–10",
    ),
    [slide, setSlide] = useState(0),
    [uploading, setUploading] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(
      () =>
        setLeft((x) => {
          if (x <= 1) {
            setRunning(false);
            setPhase("done");
            return 0;
          }
          return x - 1;
        }),
      1000,
    );
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (phase !== "focus" || media.length < 2) return;
    const id = setInterval(
      () => setSlide((x) => (x + 1) % media.length),
      20000,
    );
    return () => clearInterval(id);
  }, [phase, media.length]);
  const start = () => {
    setLeft(minutes * 60);
    setPhase("focus");
    setRunning(true);
  };
  const used = Math.max(1, Math.ceil((minutes * 60 - left) / 60));
  const item = media[slide % Math.max(media.length, 1)];
  const upload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUploading(true);
    const body = new FormData(e.currentTarget),
      r = await fetch("/api/media", { method: "POST", body });
    if (r.ok) {
      onMedia(await r.json());
      e.currentTarget.reset();
    }
    setUploading(false);
  };
  return (
    <div className={`focus-mode ${phase}`}>
      {" "}
      {phase === "setup" && (
        <div className="focus-setup">
          <button className="focus-close" onClick={onClose}>
            ×
          </button>
          <p className="focus-kicker">
            FOCUS MODE ·{" "}
            {feedback[0]?.rating
              ? `LAST FOCUS ${feedback[0].rating}/5`
              : "FIRST CALIBRATION"}
          </p>
          <h1>First, put your phone away.</h1>
          <p className="focus-sub">
            {feedback[0]?.rating && feedback[0].rating < 3
              ? "The last block felt difficult, so choose 10 minutes and one scorable part. Put the phone outside reach."
              : feedback[0]?.note
                ? `Keep what worked last time: ${feedback[0].note}`
                : "Not face-down. Put it outside reach—ideally in another room. Then leave only one paper or task open."}
          </p>
          <label className={`phone-check ${phoneAway ? "checked" : ""}`}>
            <input
              type="checkbox"
              checked={phoneAway}
              onChange={(e) => setPhoneAway(e.target.checked)}
            />
            <span>{phoneAway ? "✓" : ""}</span>I put my phone away
          </label>
          <div className="focus-config">
            <label>
              Exactly what will you do?
              <select value={task} onChange={(e) => setTask(e.target.value)}>
                {blocks.map((b) => (
                  <option key={b.id}>{b.label}</option>
                ))}
                <option>Five-question rescue start</option>
              </select>
            </label>
            <div>
              <span>Choose a sprint</span>
              <section>
                {[10, 25, 50].map((m) => (
                  <button
                    key={m}
                    className={minutes === m ? "active" : ""}
                    onClick={() => setMinutes(m)}
                  >
                    {m}
                    <small>min</small>
                  </button>
                ))}
              </section>
            </div>
          </div>
          <button className="begin" disabled={!phoneAway} onClick={start}>
            Begin focus sprint →
          </button>
          <details className="rotation">
            <summary>
              Your focus rotation <span>{media.length} items</span>
            </summary>
            <p>
              Add a short cue, image, or quiet video that helps you settle. It
              rotates every 20 seconds during focus.
            </p>
            <form onSubmit={upload}>
              <select name="type">
                <option value="text">Text cue</option>
                <option value="file">Image or video</option>
              </select>
              <input name="text" placeholder="One question at a time…" />
              <input name="file" type="file" accept="image/*,video/*" />
              <button disabled={uploading}>
                {uploading ? "Uploading…" : "Add"}
              </button>
            </form>
          </details>
        </div>
      )}{" "}
      {phase === "focus" && (
        <div className="focus-live">
          <button className="focus-close" onClick={() => setPhase("done")}>
            End
          </button>
          <p className="focus-kicker">PHONE AWAY · ONE TASK</p>
          <h2>{task}</h2>
          <strong className="focus-clock">
            {String(Math.floor(left / 60)).padStart(2, "0")}:
            {String(left % 60).padStart(2, "0")}
          </strong>
          <div className="media-stage">
            {!item && <p>One question at a time.</p>}
            {item?.type === "text" && <p>{item.content}</p>}
            {item?.type === "image" && (
              <img
                src={`/api/media/${item.id}`}
                alt={item.label || "Personal focus cue"}
              />
            )}{" "}
            {item?.type === "video" && (
              <video
                src={`/api/media/${item.id}`}
                muted
                autoPlay
                loop
                playsInline
              />
            )}
          </div>
          <button className="pause-focus" onClick={() => setRunning(!running)}>
            {running ? "Pause" : "Continue"}
          </button>
          <small>
            When distracted: notice it, write it down if needed, return to the
            next question.
          </small>
        </div>
      )}{" "}
      {phase === "done" && (
        <form
          className="focus-done"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            onFinish({
              action: "feedback",
              minutes: used,
              task,
              ...Object.fromEntries(f.entries()),
            });
          }}
        >
          <p className="focus-kicker">SPRINT COMPLETE</p>
          <h1>Fill the block with one honest note.</h1>
          <p>
            {used} focused minutes logged. No essay—one sentence helps tomorrow.
          </p>
          <label>
            How focused did it feel?
            <div className="rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n}>
                  <input
                    type="radio"
                    name="rating"
                    value={n}
                    defaultChecked={n === 4}
                  />
                  <span>{n}</span>
                </label>
              ))}
            </div>
          </label>
          <label>
            What helped—or what got in the way?
            <textarea
              name="note"
              defaultValue={
                feedback[0]?.note ||
                "Starting with the smallest question helped."
              }
            />
          </label>
          <button className="begin">Save feedback & fill block</button>
          <button type="button" className="skip" onClick={onClose}>
            Skip for now
          </button>
        </form>
      )}{" "}
    </div>
  );
}
function ResearchNote() {
  return (
    <section className="research">
      <div>
        <p className="kicker">WHY THESE METRICS?</p>
        <h2>Practice the output each paper rewards.</h2>
      </div>
      <p>
        All 23 components are mapped to Cambridge’s current assessment
        structure. The extra checkboxes capture process quality that a raw score
        misses: reviewing guesses, drawing diagrams, using evidence, building
        analysis chains, quantifying uncertainty, testing edge cases and
        reaching supported judgements.
      </p>
      <div className="source-links">
        <a
          href="https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Maths 9709 ↗
        </a>
        <a
          href="https://www.cambridgeinternational.org/Images/664565-2025-2027-syllabus.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Physics 9702 ↗
        </a>
        <a
          href="https://www.cambridgeinternational.org/Images/697423-2026-2028-syllabus.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Economics 9708 ↗
        </a>
        <a
          href="https://www.cambridgeinternational.org/Images/697372-2026-syllabus.pdf"
          target="_blank"
          rel="noreferrer"
        >
          CS 9618 ↗
        </a>
        <a
          href="https://www.cambridgeinternational.org/Images/697371-2026-2028-syllabus.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Business 9609 ↗
        </a>
      </div>
    </section>
  );
}
function FocusTimer({
  onLog,
  onExpand,
}: {
  onLog: (m: number) => void;
  onExpand: () => void;
}) {
  const [total, setTotal] = useState(25 * 60),
    [left, setLeft] = useState(25 * 60),
    [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(
      () =>
        setLeft((x) => {
          if (x <= 1) {
            setRunning(false);
            return 0;
          }
          return x - 1;
        }),
      1000,
    );
    return () => clearInterval(id);
  }, [running]);
  const choose = (m: number) => {
    setTotal(m * 60);
    setLeft(m * 60);
    setRunning(false);
  };
  const min = Math.floor(left / 60),
    sec = left % 60;
  return (
    <div className="timer">
      <p>FOCUS SPRINT</p>
      <strong>
        {String(min).padStart(2, "0")}:{String(sec).padStart(2, "0")}
      </strong>
      <div className="presets">
        {[10, 25, 50].map((m) => (
          <button
            key={m}
            className={total === m * 60 ? "active" : ""}
            onClick={() => choose(m)}
          >
            {m}m
          </button>
        ))}
      </div>
      <button className="timer-main" onClick={() => setRunning(!running)}>
        {running
          ? "Pause sprint"
          : left < total
            ? "Continue sprint"
            : "Start sprint"}
      </button>
      <button className="timer-expand" onClick={onExpand}>
        Open full-screen focus
      </button>
      {left < total && (
        <button
          className="finish"
          onClick={() => {
            onLog(Math.max(1, Math.ceil((total - left) / 60)));
            setLeft(total);
            setRunning(false);
          }}
        >
          Finish & log
        </button>
      )}
      <small>Phone away. One paper open.</small>
    </div>
  );
}
function LogSheet({
  component,
  onClose,
  onSave,
}: {
  component: Component;
  onClose: () => void;
  onSave: (p: Record<string, unknown>) => void;
}) {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    onSave({
      action: "practice",
      subject: component.subject,
      component: component.id,
      attempted: f.get("attempted"),
      correct: f.get("correct"),
      minutes: f.get("minutes"),
      errorType: f.get("errorType"),
      details: f.getAll("checks").join(" · "),
    });
  };
  return (
    <div
      className="backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="sheet tailored-sheet" onSubmit={submit}>
        <button type="button" className="x" onClick={onClose}>
          ×
        </button>
        <span className="sheet-paper" style={{ background: component.accent }}>
          {component.paper}
        </span>
        <p className="kicker">
          {component.subject} · {component.level}
        </p>
        <h2>Log {component.title}</h2>
        <p className="sheet-help">
          The numbers take seconds. Tick only the paper-specific behaviours you
          actually did.
        </p>
        <div className="fields">
          <label>
            {component.attemptedLabel}
            <input
              name="attempted"
              type="number"
              min="1"
              defaultValue={component.defaultAttempted}
              autoFocus
            />
          </label>
          <label>
            {component.scoreLabel}
            <input
              name="correct"
              type="number"
              min="0"
              defaultValue={component.defaultScore}
            />
          </label>
          <label>
            Minutes
            <input name="minutes" type="number" min="1" defaultValue="25" />
          </label>
        </div>
        <fieldset className="quality-checks">
          <legend>Quality checks</legend>
          {component.checks.map((check) => (
            <label key={check}>
              <input type="checkbox" name="checks" value={check} />
              <span>✓</span>
              {check}
            </label>
          ))}
        </fieldset>
        <label className="errors">
          Main friction
          <select name="errorType">
            <option>None / smooth</option>
            {component.errors.map((error) => (
              <option key={error}>{error}</option>
            ))}
          </select>
        </label>
        <button className="save-log">Save tailored log</button>
        <p className="micro">
          No paragraph required. The checked process signals make the next
          recommendation specific.
        </p>
      </form>
    </div>
  );
}
