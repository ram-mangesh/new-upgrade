/**
 * ExamPrep – Complete User UI (Upgraded)
 *
 * Includes (all logic preserved, UI fully redesigned):
 *  UserNavbar, UserSidebar, UserLayout
 *  Home, ExamCard, SubjectCard, TopicCTA
 *  ExamPage, SubjectPage, TopicPage
 *  ProgressPage (ProgressChart, TopicWiseChart, ScoreDonutChart)
 *  HistoryPage
 *  Result
 *  GroupExamList, GroupLobby, Leaderboard
 *  RealExamsPage, RealExamPreviewPage, RealExamRankingPage
 *  MockTestPage, QuestionPanel, QuestionPalette, FooterControls
 *  ScratchPad, TestHeader
 *  LandingPage
 *
 * Drop this file into your project.
 * Replace "from './fakeApi'" with your real axios instance.
 * All i18n calls are stubbed with a t() passthrough.
 */

import React from "react";
import { useState, useEffect, useRef, useContext, createContext, useCallback } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from "recharts";

// ─── Theme Context ─────────────────────────────────────────────────────────────
export const ThemeCtx = createContext({ dark: true, toggle: () => {} });

// ─── i18n stub (replace with your real useTranslation) ────────────────────────
function useTranslation() {
  const t = (key, opts) => {
    if (opts?.returnObjects) return ["Feature A", "Feature B", "Feature C", "Feature D"];
    const map = {
      "navbar.searchPlaceholder": "Search exams...",
      "navbar.logout": "Logout",
      "navbar.toggleTheme": "Toggle Theme",
      "sidebar.dashboard": "Dashboard",
      "sidebar.allExams": "All Exams",
      "sidebar.realExams": "Real Exams",
      "sidebar.progress": "Progress",
      "sidebar.history": "History",
      "sidebar.Ranking": "Ranking",
      "sidebar.groupExams": "Group Exams",
      "sidebar.overallProgress": "Overall Progress",
      "sidebar.syllabusCompleted": `${opts?.percent || 40}% Syllabus Completed`,
      "exam.subjects": "Subjects",
      "exam.topics": "Topics",
      "exam.questions": "Questions",
      "exam.startTest": "Start Mock Test",
      "exam.realExam": "Real Exam",
      "exam.noSubjects": "No subjects found",
      "exam.noTopics": "No topics found",
      "progress.title": "My Progress",
      "progress.attempts": "Total Attempts",
      "progress.averageScore": "Average Score",
      "progress.bestScore": "Best Score",
      "progress.scoreOverTime": "Score Over Time",
      "progress.scoreDistribution": "Score Distribution",
      "progress.topicWise": "Topic-Wise Performance",
      "history.title": "Test History",
      "history.date": "Date", "history.exam": "Exam",
      "history.subject": "Subject", "history.topic": "Topic",
      "history.total": "Total", "history.correct": "Correct",
      "history.wrong": "Wrong", "history.score": "Score",
      "history.empty": "No history yet",
      "result.title": "Test Result",
      "result.total": "Total", "result.correct": "Correct",
      "result.wrong": "Wrong", "result.score": "Score",
      "result.pass": "🎉 Passed!", "result.needsImprovement": "📚 Needs Improvement",
      "result.weakTopics": "Weak Topics",
      "result.noWeakTopics": "No weak topics – great job!",
      "result.aiRecommendation": "AI Recommendation",
      "result.aiGenerating": "Generating AI recommendation…",
      "result.noResult": "No result data found.",
      "result.retry": "Try Again",
      "common.back": "Back", "common.start": "Start", "common.loading": "Loading…",
      "common.user": "User",
      "charts.noData": "No data available",
      "charts.score": "Score", "charts.avgScore": "Avg Score",
      "charts.noDistribution": "No distribution data",
      "charts.excellent": "Excellent (≥80%)", "charts.good": "Good (60-79%)",
      "charts.needsImprovement": "Needs Work (<60%)",
      "charts.attempts": "attempts", "charts.noTopicData": "No topic data",
      "group.myGroups": "My Groups", "group.create": "Create Group",
      "group.join": "Join", "group.inviteCode": "Invite Code",
      "group.noGroups": "No groups yet", "group.invite": "Invite Code",
      "group.status": "Status", "group.started": "Started",
      "group.waiting": "Waiting", "group.loadingLobby": "Loading lobby…",
      "group.lobbyTitle": "Group Lobby",
      "group.participantsJoined": "Participants Joined:",
      "group.inviteCodeLabel": "Invite Code:",
      "group.startExam": "Start Exam",
      "group.waitingForHost": "Waiting for host to start…",
      "group.onlyHost": "Only the host can start the exam",
      "leaderboard.title": "Leaderboard",
      "leaderboard.rank": "Rank", "leaderboard.user": "User",
      "leaderboard.correctAttempted": "Correct/Attempted",
      "leaderboard.time": "Time",
      "mock.violations": "Violations",
      "mock.warning": "⚠️ Warning",
      "mock.autosubmit": "Max violations reached. Auto-submitting.",
      "mock.genericViolation": "Violation detected",
      "mock.previous": "← Previous", "mock.next": "Next →",
      "mock.markForReview": "Mark for Review",
      "mock.submit": "Submit Test",
      "mock.questions": "Questions",
      "mock.question": "Q",
      "mock.pencil": "Pen", "mock.eraser": "Eraser", "mock.clear": "Clear",
      "landing.brandPrimary": "Exam", "landing.brandSecondary": "Prep",
      "landing.login": "Login", "landing.register": "Register",
      "landing.startPractice": "Start Practicing Free",
      "landing.footer": "© 2025 ExamPrep. All rights reserved.",
      "landing.slide1.title": "Master Every Exam",
      "landing.slide1.highlight": "AI-Powered Learning",
      "landing.slide1.desc": "Practice thousands of questions with intelligent feedback",
      "landing.slide2.title": "Track Your Progress",
      "landing.slide2.highlight": "Real-time Analytics",
      "landing.slide2.desc": "See exactly where you stand with detailed reports",
      "landing.slide3.title": "Compete & Win",
      "landing.slide3.highlight": "Group Exam Mode",
      "landing.slide3.desc": "Challenge your friends in live group exams",
      "ai.title": "AI Study Assistant",
      "ai.welcomeFirst": `👋 Hi {{name}}! I'm your AI study buddy. Ask me anything about your exam topics!`,
      "ai.welcomeBack": `👋 Welcome back, {{name}}! Ready to study? Ask me anything!`,
      "ai.unavailable": "⚠️ AI is temporarily unavailable. Please try again later.",
      "ai.thinking": "🤔 Thinking…",
      "ai.placeholder": "Ask anything about your exam…",
      "ai.iconText": "Ask AI",
      "common.send": "Send",
      "common.student": "Student",
      "common.login": "Login",
      "common.register": "Register",
      "auth.loginTitle": "Welcome Back",
      "auth.registerTitle": "Create Account",
      "auth.email": "Email Address",
      "auth.password": "Password",
      "auth.name": "Full Name",
      "auth.phone": "Phone Number",
      "auth.haveAccount": "Already have an account?",
      "auth.noAccount": "Don't have an account?",
      "auth.invalidLogin": "Invalid email or password.",
      "auth.registerSuccess": "Account created successfully!",
      "auth.registerFail": "Registration failed. Please try again.",
      "auth.forgotPassword": "Forgot password?",
    };
    const interpolated = (map[key] || key).replace(/\{\{(\w+)\}\}/g, (_, k) => opts?.[k] || k);
    return interpolated;
  };
  const i18n = {
    language: "en",
    changeLanguage: () => {}
  };
  return { t, i18n };
}

// ─── Internal Router (demo-only; replace everything here with react-router in production) ──
const RouterCtx = createContext(null);

function RouterProvider({ children }) {
  // route = { path: "/home" | "/exam/:id" | etc, params: {}, state: {} }
  const [route, setRoute] = useState({ path: "/home", params: {}, state: {} });
  const historyStack = useRef([]);

  const navigate = (path, opts = {}) => {
    // handle back navigation
    if (path === -1) {
      if (historyStack.current.length > 0) {
        const prev = historyStack.current.pop();
        setRoute(prev);
      }
      return;
    }

    // push current route to history before navigating
    setRoute(prev => {
      historyStack.current.push(prev);
      return prev; // will be replaced below
    });

    // parse path patterns like "/exam/2", "/subject/3", "/topic/1", "/test/1", etc.
    const patterns = [
      { re: /^\/exam\/(\d+)$/,         path: "/exam/:examId",      keys: ["examId"] },
      { re: /^\/subject\/(\d+)$/,      path: "/subject/:examId",   keys: ["examId"] },
      { re: /^\/topic\/(\d+)$/,        path: "/topic/:subjectId",  keys: ["subjectId"] },
      { re: /^\/test\/(\d+)$/,         path: "/test/:topicId",     keys: ["topicId"] },
      { re: /^\/real-exam\/(\d+)$/,    path: "/real-exam/:examId", keys: ["examId"] },
      { re: /^\/real-exam\/start\/(\d+)$/, path: "/real-exam/start/:examId", keys: ["examId"] },
      { re: /^\/group-exams\/(\d+)\/leaderboard$/, path: "/group-exams/:id/leaderboard", keys: ["id"] },
      { re: /^\/group-exams\/(\d+)\/start$/, path: "/group-exams/:id/start", keys: ["id"] },
      { re: /^\/group-exams\/(\d+)$/,  path: "/group-exams/:id",   keys: ["id"] },
    ];
    const fixed = {
      "/":                  { path: "/landing" },
      "/home":              { path: "/home" },
      "/progress":          { path: "/progress" },
      "/history":           { path: "/history" },
      "/result":            { path: "/result" },
      "/group-exams":       { path: "/group-exams" },
      "/real-exams":        { path: "/real-exams" },
      "/real-exam-ranking": { path: "/real-exam-ranking" },
      "/assignments":       { path: "/assignments" },
      "/landing":           { path: "/landing" },
      "/login":             { path: "/login" },
      "/register":          { path: "/register" },
      "/overview":          { path: "/overview" },
      "/exams":             { path: "/exams" },
    };
    if (fixed[path]) { setRoute({ path: fixed[path].path, params: {}, state: opts.state || {} }); return; }
    for (const p of patterns) {
      const m = path.match(p.re);
      if (m) {
        const params = {};
        p.keys.forEach((k, i) => { params[k] = m[i + 1]; });
        setRoute({ path: p.path, params, state: opts.state || {} });
        return;
      }
    }
    console.warn("Unhandled route:", path);
  };

  return <RouterCtx.Provider value={{ route, navigate }}>{children}</RouterCtx.Provider>;
}

function useNavigate() {
  const ctx = useContext(RouterCtx);
  // fallback if used outside RouterProvider (e.g. LandingPage standalone)
  return ctx ? ctx.navigate : (p) => console.log("navigate:", p);
}
function useParams() {
  const ctx = useContext(RouterCtx);
  return ctx ? ctx.route.params : {};
}
function useLocation() {
  const ctx = useContext(RouterCtx);
  return ctx ? { state: ctx.route.state } : { state: {} };
}
function NavLink({ to, children, className, onClick }) {
  const ctx = useContext(RouterCtx);
  const active = ctx?.route?.path === to || ctx?.route?.path?.startsWith(to + "/");
  const cls = typeof className === "function" ? className({ isActive: active }) : className;
  return (
    <a href={to} className={cls}
      onClick={e => { e.preventDefault(); ctx?.navigate(to); onClick?.(); }}>
      {children}
    </a>
  );
}

// ─── Fake API ──────────────────────────────────────────────────────────────────
const fakeAttempts = [
  { attemptedAt: "2025-01-15", exam: "SSC CGL", subject: "Maths", topic: "Percentage", total: 20, correct: 16, wrong: 4, scorePercent: 80 },
  { attemptedAt: "2025-01-18", exam: "SSC CGL", subject: "English", topic: "Grammar", total: 20, correct: 12, wrong: 8, scorePercent: 60 },
  { attemptedAt: "2025-01-22", exam: "UPSC", subject: "History", topic: "Ancient", total: 15, correct: 11, wrong: 4, scorePercent: 73 },
  { attemptedAt: "2025-01-25", exam: "SSC CGL", subject: "Maths", topic: "Algebra", total: 20, correct: 18, wrong: 2, scorePercent: 90 },
  { attemptedAt: "2025-01-28", exam: "UPSC", subject: "History", topic: "Medieval", total: 15, correct: 9, wrong: 6, scorePercent: 60 },
];
const fakeExams = [{ id: 1, name: "SSC CGL 2025", subjectCount: 5 }, { id: 2, name: "UPSC Prelims", subjectCount: 8 }, { id: 3, name: "IBPS PO", subjectCount: 4 }];
const fakeSubjects = [{ id: 1, name: "Mathematics", topicCount: 12 }, { id: 2, name: "English", topicCount: 8 }, { id: 3, name: "General Knowledge", topicCount: 10 }];
const fakeTopics = [{ id: 1, name: "Percentage", questionCount: 50 }, { id: 2, name: "Algebra", questionCount: 40 }, { id: 3, name: "Profit & Loss", questionCount: 35 }];
const fakeQuestions = [
  { id: 1, question: "What is 25% of 200?", type: "MCQ", difficulty: "EASY", options: ["25", "50", "75", "100"], correctOption: "50" },
  { id: 2, question: "If x + 5 = 12, what is x?", type: "MCQ", difficulty: "EASY", options: ["5", "6", "7", "8"], correctOption: "7" },
  { id: 3, question: "A train travels 60 km/h. Time to cover 180 km?", type: "MCQ", difficulty: "MEDIUM", options: ["2h", "3h", "4h", "5h"], correctOption: "3h" },
];
const api = {
  get: async (url) => {
    await new Promise(r => setTimeout(r, 300));
    if (url.includes("/user/exams") || url.includes("/exam-data/exams")) return { data: fakeExams };
    if (url.includes("/user/subjects") || url.includes("/exam-data/subjects")) return { data: fakeSubjects };
    if (url.includes("/user/topics") || url.includes("/exam-data/topics")) return { data: fakeTopics };
    if (url.includes("/user/questions")) return { data: fakeQuestions };
    if (url.includes("/user/test/attempts")) return { data: fakeAttempts };
    if (url.includes("/group-exam/my-groups")) return { data: [{ id: 1, inviteCode: "ABC123", started: false, participants: [{ id: 1 }, { id: 2 }], createdBy: 1 }] };
    if (url.includes("/group-exam/")) return { data: { id: 1, inviteCode: "ABC123", started: false, topicId: 1, participants: [{ id: 1 }, { id: 2 }], createdBy: 1 } };
    if (url.includes("/group-exam") && url.includes("leaderboard")) return { data: [{ userId: 1, username: "Alice", score: 8, attempted: 10, timeTaken: 180 }, { userId: 2, username: "Bob", score: 6, attempted: 10, timeTaken: 210 }] };
    if (url.includes("/real-exam/preview")) return { data: { totalQuestions: 200, remainingQuestions: 147 } };
    if (url.includes("/real-exam/ranking")) return { data: [{ rank: 1, userName: "Alice", total: 50, correct: 44, wrong: 6, scorePercent: 88, timeTakenSeconds: 1620 }, { rank: 2, userName: "Bob", total: 50, correct: 38, wrong: 12, scorePercent: 76, timeTakenSeconds: 1890 }] };
    if (url.includes("/api/user/exams/search")) return { data: fakeExams };
    if (url.includes("/user/test/ai-result")) return { data: { aiRecommendation: "Excellent work! Focus on time management for complex problems." } };
    return { data: [] };
  },
  post: async () => ({ data: { total: 10, correct: 7, wrong: 3, weakTopics: ["Algebra"], aiRecommendation: "Keep practising!", scorePercent: 70 } }),
};

// ─── Global CSS injection ──────────────────────────────────────────────────────
function injectStyles(dark) {
  const id = "ep-user-styles";
  let el = document.getElementById(id);
  if (!el) { el = document.createElement("style"); el.id = id; document.head.appendChild(el); }
  const lk = document.getElementById("ep-user-font");
  if (!lk) {
    const l = document.createElement("link"); l.id = "ep-user-font"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300&family=Clash+Display:wght@400;500;600;700&display=swap";
    document.head.appendChild(l);
  }
  el.textContent = `
    :root {
      --bg:      ${dark ? "#080c14" : "#f4f7ff"};
      --bg2:     ${dark ? "#0e1420" : "#ffffff"};
      --bg3:     ${dark ? "#141a2a" : "#eef1ff"};
      --surf:    ${dark ? "#1a2035" : "#ffffff"};
      --surf2:   ${dark ? "#1f2844" : "#f5f7ff"};
      --surf3:   ${dark ? "#252e50" : "#eff1ff"};
      --border:  ${dark ? "#2a3454" : "#dde3ff"};
      --text:    ${dark ? "#e8edf8" : "#0f1529"};
      --text2:   ${dark ? "#7a88b0" : "#636e9a"};
      --accent:  #4f6ef7;
      --cyan:    #06d6d6;
      --amber:   #ffb020;
      --rose:    #f94f7b;
      --green:   #2dd976;
      --violet:  #a855f7;
      --g1: linear-gradient(135deg,#4f6ef7,#06d6d6);
      --g2: linear-gradient(135deg,#f94f7b,#ffb020);
      --g3: linear-gradient(135deg,#2dd976,#06d6d6);
      --g4: linear-gradient(135deg,#a855f7,#4f6ef7);
      --sh: ${dark ? "0 4px 30px rgba(0,0,0,.5)" : "0 4px 20px rgba(79,110,247,.1)"};
      --sh2:${dark ? "0 8px 50px rgba(0,0,0,.7)" : "0 8px 40px rgba(79,110,247,.18)"};
    }
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Plus Jakarta Sans',sans-serif!important;background:var(--bg);color:var(--text)}
    ::-webkit-scrollbar{width:5px;height:5px}
    ::-webkit-scrollbar-track{background:var(--bg)}
    ::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px}

    @keyframes fadeUp   {from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn   {from{opacity:0}to{opacity:1}}
    @keyframes slideL   {from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:translateX(0)}}
    @keyframes pop      {0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}
    @keyframes spin     {to{transform:rotate(360deg)}}
    @keyframes float    {0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
    @keyframes wiggle   {0%,100%{transform:rotate(0)}25%{transform:rotate(-9deg)}75%{transform:rotate(9deg)}}
    @keyframes pulse    {0%,100%{opacity:1}50%{opacity:.45}}
    @keyframes gshift   {0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
    @keyframes shimmer  {from{background-position:-200% 0}to{background-position:200% 0}}
    @keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes ticker   {from{transform:translateX(100%)}to{transform:translateX(-100%)}}
    @keyframes progress-fill{from{width:0}to{width:var(--pw,40%)}}

    .ep-grad-text{background:linear-gradient(270deg,#4f6ef7,#06d6d6,#f94f7b,#ffb020,#2dd976);background-size:300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gshift 6s ease infinite}
    .ep-float{animation:float 3s ease-in-out infinite}
    .ep-wiggle{animation:wiggle 1.5s ease-in-out infinite}
    .ep-pulse{animation:pulse 2s ease-in-out infinite}
    .ep-spin{animation:spin .8s linear infinite}

    /* Input */
    .ep-input{width:100%;background:var(--surf2);border:1.5px solid var(--border);border-radius:12px;padding:10px 14px;color:var(--text);font-family:inherit;font-size:14px;outline:none;transition:border-color .2s,box-shadow .2s;resize:vertical}
    .ep-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(79,110,247,.15)}
    .ep-input::placeholder{color:var(--text2)}
    .ep-input:disabled{opacity:.4;cursor:not-allowed}
    select.ep-input option{background:var(--surf)}

    /* Buttons */
    .ep-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:10px 20px;border-radius:12px;border:none;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:all .2s;white-space:nowrap}
    .ep-btn:active{transform:scale(.97)}
    .ep-btn:disabled{opacity:.5;cursor:not-allowed}
    .ep-btn-primary{background:var(--g1);color:#fff;box-shadow:0 4px 15px rgba(79,110,247,.35)}
    .ep-btn-primary:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 6px 24px rgba(79,110,247,.5)}
    .ep-btn-success{background:var(--g3);color:#fff;box-shadow:0 4px 12px rgba(45,217,118,.3)}
    .ep-btn-success:hover:not(:disabled){transform:translateY(-1px)}
    .ep-btn-danger{background:rgba(249,79,123,.1);color:var(--rose);border:1.5px solid rgba(249,79,123,.3)}
    .ep-btn-danger:hover:not(:disabled){background:rgba(249,79,123,.2)}
    .ep-btn-ghost{background:var(--surf2);color:var(--text);border:1.5px solid var(--border)}
    .ep-btn-ghost:hover:not(:disabled){border-color:var(--accent);color:var(--accent)}
    .ep-btn-warn{background:rgba(255,176,32,.1);color:var(--amber);border:1.5px solid rgba(255,176,32,.3)}
    .ep-btn-warn:hover:not(:disabled){background:rgba(255,176,32,.2)}
    .ep-btn-violet{background:var(--g4);color:#fff;box-shadow:0 4px 15px rgba(168,85,247,.3)}
    .ep-btn-sm{padding:6px 13px;font-size:12px;border-radius:9px}
    .ep-btn-full{width:100%}

    /* Badge */
    .ep-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700}
    .ep-badge-blue{background:rgba(79,110,247,.15);color:#818cf8;border:1px solid rgba(79,110,247,.25)}
    .ep-badge-cyan{background:rgba(6,214,214,.15);color:var(--cyan);border:1px solid rgba(6,214,214,.25)}
    .ep-badge-amber{background:rgba(255,176,32,.15);color:var(--amber);border:1px solid rgba(255,176,32,.25)}
    .ep-badge-green{background:rgba(45,217,118,.15);color:var(--green);border:1px solid rgba(45,217,118,.25)}
    .ep-badge-rose{background:rgba(249,79,123,.15);color:var(--rose);border:1px solid rgba(249,79,123,.25)}
    .ep-badge-violet{background:rgba(168,85,247,.15);color:var(--violet);border:1px solid rgba(168,85,247,.25)}

    /* Card */
    .ep-card{background:var(--surf);border:1.5px solid var(--border);border-radius:20px;box-shadow:var(--sh)}
    .ep-card-body{padding:22px}
    .ep-card-hdr{padding:18px 22px;border-bottom:1.5px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}

    /* List item */
    .ep-li{display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:14px;margin-bottom:8px;background:var(--surf2);border:1.5px solid var(--border);transition:all .2s;animation:fadeUp .3s ease both}
    .ep-li:hover{border-color:var(--accent);transform:translateX(3px)}

    /* Sidebar */
    .ep-sidebar{position:fixed;top:0;left:0;bottom:0;width:258px;background:var(--surf);border-right:1.5px solid var(--border);z-index:200;display:flex;flex-direction:column;transition:transform .35s cubic-bezier(.4,0,.2,1)}
    .ep-sidebar.closed{transform:translateX(-258px)}
    .ep-main{margin-left:258px;min-height:100vh;display:flex;flex-direction:column;transition:margin-left .35s cubic-bezier(.4,0,.2,1)}
    .ep-main.full{margin-left:0}

    /* Mobile */
    .ep-mob-ov{display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:199;opacity:0;pointer-events:none;transition:opacity .3s}
    @media(max-width:900px){
      .ep-sidebar{transform:translateX(-258px)!important}
      .ep-sidebar.mob-open{transform:translateX(0)!important}
      .ep-main{margin-left:0!important}
      .ep-mob-ov{display:block}
      .ep-mob-ov.show{opacity:1;pointer-events:all}
      .ep-hide-mob{display:none!important}
    }
    @media(max-width:600px){
      .ep-card-body{padding:14px}
      .ep-grid2{grid-template-columns:1fr!important}
    }

    /* Modal */
    .ep-modal-ov{position:fixed;inset:0;background:rgba(0,0,0,.7);backdrop-filter:blur(12px);z-index:400;display:flex;align-items:center;justify-content:center;padding:16px;animation:fadeIn .2s ease}
    .ep-modal{background:var(--surf);border:1.5px solid var(--border);border-radius:24px;width:100%;max-width:560px;max-height:90vh;overflow-y:auto;box-shadow:var(--sh2);animation:fadeUp .35s cubic-bezier(.34,1.56,.64,1)}

    /* Toast */
    .ep-toast-wrap{position:fixed;bottom:24px;right:24px;z-index:999;display:flex;flex-direction:column;gap:8px}
    .ep-toast{display:flex;align-items:center;gap:12px;padding:13px 18px;border-radius:16px;background:var(--surf);border:1.5px solid var(--border);box-shadow:var(--sh2);font-size:14px;font-weight:600;min-width:260px;color:var(--text);animation:slideDown .35s cubic-bezier(.34,1.56,.64,1)}
    .ep-toast.success{border-color:rgba(45,217,118,.4)}
    .ep-toast.error{border-color:rgba(249,79,123,.4)}
    .ep-toast.info{border-color:rgba(79,110,247,.4)}

    /* Progress */
    .ep-prog{height:6px;background:var(--border);border-radius:6px;overflow:hidden}
    .ep-prog-fill{height:100%;background:var(--g1);border-radius:6px;transition:width .8s ease}

    /* Empty */
    .ep-empty{text-align:center;padding:52px 20px}
    .ep-empty-icon{font-size:60px;display:block;margin-bottom:14px;animation:float 3s ease-in-out infinite}
    .ep-empty h3{font-size:19px;font-weight:800;color:var(--text);margin-bottom:6px}
    .ep-empty p{font-size:13px;color:var(--text2)}

    /* Spinner */
    .ep-spinner{width:18px;height:18px;border:2.5px solid rgba(255,255,255,.25);border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite}

    /* Question palette */
    .ep-palette-btn{width:36px;height:36px;border-radius:9px;font-weight:700;font-size:12px;cursor:pointer;border:1.5px solid var(--border);transition:all .15s;background:var(--surf2);color:var(--text)}
    .ep-palette-btn:hover{border-color:var(--accent)}
    .ep-palette-btn.answered{background:rgba(45,217,118,.25);border-color:var(--green);color:var(--green)}
    .ep-palette-btn.review{background:rgba(255,176,32,.25);border-color:var(--amber);color:var(--amber)}
    .ep-palette-btn.review-answered{background:rgba(168,85,247,.25);border-color:var(--violet);color:var(--violet)}
    .ep-palette-btn.active{box-shadow:0 0 0 3px rgba(79,110,247,.5)}

    /* Test */
    .ep-test-opt{display:block;width:100%;text-align:left;padding:12px 16px;border-radius:12px;margin-bottom:9px;background:var(--surf2);border:1.5px solid var(--border);color:var(--text);font-family:inherit;font-size:14px;font-weight:500;cursor:pointer;transition:all .2s}
    .ep-test-opt:hover{border-color:var(--accent);background:rgba(79,110,247,.06)}
    .ep-test-opt.selected{background:rgba(79,110,247,.12);border-color:var(--accent);color:var(--accent)}

    /* Ranking podium */
    .ep-podium-1{background:linear-gradient(135deg,rgba(255,176,32,.15),rgba(255,176,32,.05));border-color:rgba(255,176,32,.4)!important}
    .ep-podium-2{background:linear-gradient(135deg,rgba(192,192,192,.12),rgba(192,192,192,.04));border-color:rgba(192,192,192,.3)!important}
    .ep-podium-3{background:linear-gradient(135deg,rgba(205,127,50,.12),rgba(205,127,50,.04));border-color:rgba(205,127,50,.3)!important}

    /* Ticker */
    .ep-ticker{overflow:hidden;white-space:nowrap;background:linear-gradient(90deg,rgba(79,110,247,.08),rgba(6,214,214,.08));border-radius:10px;padding:8px 0}
    .ep-ticker-inner{display:inline-block;animation:ticker 25s linear infinite;font-size:13px;color:var(--text2);font-weight:500}

    /* Stat glow */
    .ep-stat{background:var(--surf);border:1.5px solid var(--border);border-radius:20px;padding:22px;position:relative;overflow:hidden;transition:all .25s;animation:fadeUp .45s ease both}
    .ep-stat:hover{transform:translateY(-3px);box-shadow:var(--sh)}

    /* Form label */
    .ep-lbl{display:block;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.6px;color:var(--text2);margin-bottom:7px}
    .ep-fg{margin-bottom:16px}
    .ep-row2{display:grid;grid-template-columns:1fr 1fr;gap:14px}

    /* Section label */
    .ep-sec-lbl{font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--text2);padding:10px 14px 6px}

    /* Nav link */
    .ep-nav-lnk{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:13px;font-size:14px;font-weight:600;cursor:pointer;transition:all .2s;text-decoration:none;color:var(--text2);border:1.5px solid transparent;margin-bottom:3px;position:relative}
    .ep-nav-lnk:hover{background:var(--surf2);color:var(--text)}
    .ep-nav-lnk.active{background:rgba(79,110,247,.1);color:var(--accent);border-color:rgba(79,110,247,.25)}
    .ep-nav-lnk.active::before{content:'';position:absolute;left:0;top:20%;bottom:20%;width:3px;background:var(--accent);border-radius:0 3px 3px 0}
    .ep-nav-icon{font-size:18px;width:22px;text-align:center;flex-shrink:0}

    /* Search dropdown */
    .ep-search-drop{position:absolute;top:calc(100%+6px);left:0;right:0;background:var(--surf);border:1.5px solid var(--border);border-radius:14px;box-shadow:var(--sh2);overflow:hidden;z-index:300;animation:slideDown .2s ease}
    .ep-search-item{padding:10px 14px;cursor:pointer;font-size:13px;transition:background .15s;color:var(--text)}
    .ep-search-item:hover{background:var(--surf2)}

    /* Landing slide */
    .ep-slide-enter{animation:fadeUp .5s ease}
    .ep-feature-card{background:var(--surf2);border:1.5px solid var(--border);border-radius:16px;padding:18px;text-align:left;animation:fadeUp .4s ease both;transition:all .25s}
    .ep-feature-card:hover{border-color:var(--accent);transform:translateY(-3px)}

    /* Scratchpad */
    .ep-scratch-tool{padding:6px 12px;border-radius:9px;border:1.5px solid var(--border);background:var(--surf2);color:var(--text);font-size:12px;font-weight:600;cursor:pointer;transition:all .2s;font-family:inherit}
    .ep-scratch-tool.active{background:var(--accent);color:#fff;border-color:var(--accent)}

    /* Violation counter */
    .ep-viol{position:fixed;top:74px;right:16px;background:rgba(249,79,123,.12);border:1.5px solid rgba(249,79,123,.35);border-radius:12px;padding:8px 14px;font-size:12px;font-weight:700;color:var(--rose);z-index:500;animation:pulse 2s ease-in-out infinite}
    /* Dashboard responsive grid */
    .ep-dash-main { display: grid; grid-template-columns: 1fr 320px; gap: 20px; }
    .ep-dash-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 22px; }
    .ep-dash-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .ep-exams-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 18px; }
    .ep-exams-header { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; margin-bottom: 22px; }
    .ep-exams-search { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }

    @media(max-width:1100px){
      .ep-dash-main { grid-template-columns: 1fr; }
      .ep-dash-right { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
    }
    @media(max-width:860px){
      .ep-dash-stats { grid-template-columns: repeat(2, 1fr); }
      .ep-dash-actions { grid-template-columns: repeat(3, 1fr); }
    }
    @media(max-width:600px){
      .ep-dash-stats { grid-template-columns: repeat(2, 1fr); gap: 10px; }
      .ep-dash-actions { grid-template-columns: repeat(2, 1fr); }
      .ep-exams-grid { grid-template-columns: 1fr; }
      .ep-dash-right { grid-template-columns: 1fr; }
      .ep-hero-btns { flex-direction: column; width: 100%; }
      .ep-hero-btns .ep-btn { width: 100%; justify-content: center; }
    }
  `;
}

// ─── Toast system ──────────────────────────────────────────────────────────────
let _addToast = () => {};
export const toast = (msg, type = "success") => _addToast(msg, type);

export function ToastProvider() {
  const [list, setList] = useState([]);
  useEffect(() => {
    _addToast = (msg, type) => {
      const id = Date.now();
      setList(p => [...p, { id, msg, type }]);
      setTimeout(() => setList(p => p.filter(t => t.id !== id)), 3200);
    };
  }, []);
  const icons = { success: "✅", error: "❌", info: "ℹ️" };
  return (
    <div className="ep-toast-wrap">
      {list.map(t => (
        <div key={t.id} className={`ep-toast ${t.type}`}>
          <span>{icons[t.type] || "ℹ️"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── UserNavbar ────────────────────────────────────────────────────────────────
export function UserNavbar({ onMenuClick }) {
  const { dark, toggle } = useContext(ThemeCtx);
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const name = "Rahul"; const firstLetter = name.charAt(0).toUpperCase();

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const timer = setTimeout(() => {
      api.get(`/api/user/exams/search?query=${query}`).then(r => setResults(r.data)).catch(() => setResults([]));
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  const logout = () => { toast("Logged out!", "info"); };

  return (
    <header style={{
      background: "var(--surf)", borderBottom: "1.5px solid var(--border)",
      padding: "0 22px", height: 64, display: "flex", alignItems: "center",
      gap: 14, position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(20px)"
    }}>
      <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={onMenuClick} style={{ padding: "8px 10px", fontSize: 18 }}>☰</button>

      {/* Logo */}
      <div onClick={() => navigate("/")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--g1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, animation: "float 3s ease-in-out infinite" }}>🎓</div>
        <span style={{ fontWeight: 900, fontSize: 18, color: "var(--text)" }}>Exam<span style={{ color: "var(--accent)" }}>Prep</span></span>
      </div>

      {/* Search */}
      <div className="ep-hide-mob" style={{ flex: 1, maxWidth: 320, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--surf2)", border: "1.5px solid var(--border)", borderRadius: 12, padding: "8px 14px" }}>
          <span style={{ color: "var(--text2)" }}>🔍</span>
          <input className="ep-input" value={query} onChange={e => setQuery(e.target.value)} placeholder={t("navbar.searchPlaceholder")} style={{ background: "none", border: "none", outline: "none", padding: 0, fontSize: 13 }} />
        </div>
        {results.length > 0 && (
          <div className="ep-search-drop">
            {results.map(ex => (
              <div key={ex.id} className="ep-search-item" onClick={() => { navigate(`/exam/${ex.id}`); setQuery(""); setResults([]); }}>
                📋 {ex.name} <span style={{ fontSize: 11, color: "var(--text2)", marginLeft: 6 }}>({ex.subjectCount} subjects)</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ flex: 1 }} />

      {/* Lang */}
      <select className="ep-hide-mob" value={i18n.language} onChange={e => i18n.changeLanguage(e.target.value)} style={{ background: "var(--surf2)", border: "1.5px solid var(--border)", borderRadius: 9, padding: "6px 10px", color: "var(--text)", fontSize: 12, fontWeight: 600 }}>
        <option value="en">🌐 EN</option>
        <option value="hi">हि</option>
        <option value="mr">म</option>
      </select>

      {/* Theme */}
      <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={toggle} style={{ fontSize: 18, padding: "7px 11px" }} title={t("navbar.toggleTheme")}>
        {dark ? "☀️" : "🌙"}
      </button>

      {/* Notification dot */}
      <div style={{ position: "relative" }}>
        <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => toast("No new notifications", "info")} style={{ fontSize: 18, padding: "7px 11px" }}>🔔</button>
        <span style={{ position: "absolute", top: 6, right: 6, width: 8, height: 8, background: "var(--rose)", borderRadius: "50%", border: "2px solid var(--surf)", animation: "pulse 2s ease-in-out infinite" }} />
      </div>

      {/* Avatar */}
      <div style={{ position: "relative" }}>
        <div onClick={() => setOpen(o => !o)} style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--g1)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, cursor: "pointer", fontSize: 15, userSelect: "none" }}>
          {firstLetter}
        </div>
        {open && (
          <div style={{ position: "absolute", right: 0, top: 48, width: 180, background: "var(--surf)", border: "1.5px solid var(--border)", borderRadius: 16, overflow: "hidden", boxShadow: "var(--sh2)", animation: "slideDown .2s ease", zIndex: 300 }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", fontSize: 13 }}>
              <div style={{ fontWeight: 700 }}>{name}</div>
              <div style={{ fontSize: 11, color: "var(--accent)" }}>Student</div>
            </div>
            <a href="#" className="ep-nav-lnk" style={{ borderRadius: 0, border: "none", fontSize: 13, padding: "10px 16px", margin: 0 }} onClick={e => { e.preventDefault(); toast("Profile", "info"); setOpen(false); }}>👤 Profile</a>
            <a href="#" className="ep-nav-lnk" style={{ borderRadius: 0, border: "none", fontSize: 13, padding: "10px 16px", margin: 0, color: "var(--rose)" }} onClick={e => { e.preventDefault(); logout(); setOpen(false); }}>🚪 {t("navbar.logout")}</a>
          </div>
        )}
      </div>
    </header>
  );
}

// ─── UserSidebar ───────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { to: "/home",             icon: "📋", label: "All Exams" },
  { to: "/real-exams",       icon: "🏆", label: "Real Exams" },
  { to: "/progress",         icon: "📊", label: "Progress" },
  { to: "/history",          icon: "🕐", label: "History" },
  { to: "/real-exam-ranking",icon: "🥇", label: "Ranking" },
  { to: "/group-exams",      icon: "👥", label: "Group Exams" },
  { to: "/assignments",      icon: "📘", label: "Assignments" },
];

export function UserSidebar({ open, activePage, onClose }) {
  const navigate = useNavigate();
  const [streak] = useState(7);

  return (
    <aside className={`ep-sidebar${open ? " mob-open" : ""}`}>

      {/* ── Logo ── */}
      <div style={{ padding: "18px 16px 14px", borderBottom: "1.5px solid var(--border)", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--g1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, animation: "float 3s ease-in-out infinite", flexShrink: 0 }}>🎓</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 900, fontSize: 16 }}>ExamPrep</div>
            <div style={{ fontSize: 9, color: "var(--text2)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Student Panel</div>
          </div>
        </div>
      </div>

      {/* ── User profile strip ── */}
      <div style={{ padding: "14px 16px 10px", display: "flex", alignItems: "center", gap: 12, borderBottom: "1.5px solid var(--border)" }}>
        <div style={{ width: 42, height: 42, borderRadius: "50%", background: "var(--g1)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 17, color: "#fff", flexShrink: 0, boxShadow: "0 4px 12px rgba(79,110,247,.35)" }}>R</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: 14, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Rahul Sharma</div>
          <div style={{ fontSize: 11, color: "var(--text2)" }}>SSC CGL Aspirant</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 3, background: "rgba(255,176,32,.12)", border: "1px solid rgba(255,176,32,.3)", borderRadius: 8, padding: "3px 8px" }}>
          <span style={{ fontSize: 14 }}>🔥</span>
          <span style={{ fontSize: 12, fontWeight: 800, color: "var(--amber)" }}>{streak}</span>
        </div>
      </div>

      {/* ── Nav ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflowY: "auto" }}>
        <nav style={{ padding: "10px 12px", flex: 1 }}>
          <div className="ep-sec-lbl">Navigation</div>
          {NAV_ITEMS.map((item, i) => {
            const active = activePage === item.to;
            return (
              <NavLink key={item.to} to={item.to}
                className={`ep-nav-lnk${active ? " active" : ""}`}
                style={{ animationDelay: `${i * 0.04}s`, animation: `slideL .3s ease ${i * 0.04}s both` }}
                onClick={onClose}
              >
                {active && <span style={{ position: "absolute", left: 0, top: "20%", bottom: "20%", width: 3, background: "var(--accent)", borderRadius: "0 3px 3px 0" }} />}
                <span className="ep-nav-icon">{item.icon}</span>
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Progress footer */}
        <div style={{ padding: "12px 16px 16px", borderTop: "1.5px solid var(--border)", flexShrink: 0 }}>
          <div style={{ background: "var(--surf2)", borderRadius: 14, padding: "13px 15px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
              <span style={{ fontSize: 12, fontWeight: 700 }}>Syllabus Progress</span>
              <span style={{ fontSize: 12, fontWeight: 900, color: "var(--accent)" }}>42%</span>
            </div>
            <div className="ep-prog"><div className="ep-prog-fill" style={{ width: "42%" }} /></div>
            <div style={{ fontSize: 10, color: "var(--text2)", marginTop: 6 }}>42% completed — keep going! 💪</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── UserLayout ────────────────────────────────────────────────────────────────
export function UserLayout({ children, activePage }) {
  const { dark, toggle } = useContext(ThemeCtx);
  const [sideOpen, setSideOpen] = useState(false);

  useEffect(() => { injectStyles(dark); }, [dark]);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans',sans-serif", color: "var(--text)" }}>
      <div className={`ep-mob-ov${sideOpen ? " show" : ""}`} onClick={() => setSideOpen(false)} />
      <UserSidebar open={sideOpen} activePage={activePage} onClose={() => setSideOpen(false)} />
      <div className="ep-main">
        <UserNavbar onMenuClick={() => setSideOpen(s => !s)} />
        <main style={{ padding: "24px 22px", maxWidth: 1100, margin: "0 auto", width: "100%" }}>
          {children}
        </main>
      </div>
      <ToastProvider />
    </div>
  );
}

// ─── ExamCard ──────────────────────────────────────────────────────────────────
export function ExamCard({ exam, isRealExam = false, index = 0 }) {
  const navigate = useNavigate();
  const colors = ["var(--accent)", "var(--cyan)", "var(--rose)", "var(--green)", "var(--violet)", "var(--amber)"];
  const color = colors[index % colors.length];
  const icons = ["📋", "🏆", "📚", "🎯", "⭐", "🔥"];
  const icon = icons[index % icons.length];

  return (
    <div
      onClick={() => { toast(`Opening ${exam.name}`, "info"); navigate(isRealExam ? `/real-exam/${exam.id}` : `/exam/${exam.id}`); }}
      style={{
        background: "var(--surf)", border: "1.5px solid var(--border)", borderRadius: 20, padding: 22,
        cursor: "pointer", transition: "all .25s", animation: `fadeUp .4s ease ${index * 0.07}s both`,
        position: "relative", overflow: "hidden"
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--sh)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
    >
      <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: color, opacity: .07 }} />
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        <div style={{ width: 48, height: 48, borderRadius: 14, background: color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0, animation: "float 3s ease-in-out infinite" }}>{icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: "var(--text)", marginBottom: 4 }}>{exam.name}</div>
          <div style={{ fontSize: 12, color: "var(--text2)" }}>{isRealExam ? "🏆 Real Exam Mode" : "📝 Mock Test Mode"}</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 18 }}>
        <span className="ep-badge ep-badge-blue">{exam.subjectCount || 0} subjects</span>
        {isRealExam ? <span className="ep-badge ep-badge-rose">Live</span> : <span className="ep-badge ep-badge-green">Practice</span>}
        <span style={{ color, fontSize: 18, fontWeight: 700 }}>→</span>
      </div>
    </div>
  );
}

// ─── SubjectCard ───────────────────────────────────────────────────────────────
export function SubjectCard({ subject, index = 0 }) {
  const navigate = useNavigate();
  const colors = ["var(--violet)", "var(--cyan)", "var(--amber)", "var(--rose)", "var(--green)"];
  const color = colors[index % colors.length];
  const icons = ["📐", "📖", "🌍", "⚗️", "🔢"];
  const icon = icons[index % icons.length];

  return (
    <div
      onClick={() => navigate(`/topic/${subject.id}`)}
      style={{ background: "var(--surf)", border: "1.5px solid var(--border)", borderRadius: 20, padding: 22, cursor: "pointer", transition: "all .25s", animation: `fadeUp .4s ease ${index * 0.07}s both` }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = ""; }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        <div style={{ width: 46, height: 46, borderRadius: 13, background: color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, animation: "float 3.5s ease-in-out infinite" }}>{icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: "var(--text)", marginBottom: 3 }}>{subject.name}</div>
          <div style={{ fontSize: 12, color: "var(--text2)" }}>{subject.topicCount ?? "—"} topics</div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
        <div className="ep-prog" style={{ flex: 1, marginRight: 12 }}>
          <div className="ep-prog-fill" style={{ width: `${(index + 1) * 20}%`, background: color }} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color }}>{(index + 1) * 20}%</span>
      </div>
    </div>
  );
}

// ─── TopicCTA ──────────────────────────────────────────────────────────────────
export function TopicCTA({ topic, index = 0 }) {
  const navigate = useNavigate();
  const colors = ["var(--accent)", "var(--cyan)", "var(--green)", "var(--amber)", "var(--rose)"];
  const color = colors[index % colors.length];

  return (
    <div
      style={{ background: "var(--surf)", border: "1.5px solid var(--border)", borderRadius: 16, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all .2s", animation: `fadeUp .35s ease ${index * 0.05}s both`, cursor: "pointer" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = "translateX(3px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = ""; }}
    >
      <div>
        <div style={{ fontWeight: 700, color: "var(--text)", fontSize: 14 }}>{topic.name}</div>
        <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 3 }}>{topic.questionCount ?? "—"} questions</div>
      </div>
      <button
        className="ep-btn ep-btn-sm"
        onClick={() => navigate(`/test/${topic.id}`)}
        style={{ background: color + "22", color, border: `1.5px solid ${color}44`, fontWeight: 700, fontSize: 13 }}
        onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.color = "#fff"; }}
        onMouseLeave={e => { e.currentTarget.style.background = color + "22"; e.currentTarget.style.color = color; }}
      >
        ▶ Start
      </button>
    </div>
  );
}

// ─── AiChatIcon ────────────────────────────────────────────────────────────────
export function AiChatIcon({ onClick }) {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{
      position: "fixed", bottom: 28, right: 28,
      display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
      zIndex: 300
    }}>
      {/* Label bubble */}
      <div style={{
        background: "var(--g1)", color: "#fff",
        fontSize: 12, fontWeight: 700,
        padding: "5px 14px", borderRadius: 20,
        boxShadow: "0 4px 16px rgba(79,110,247,.4)",
        animation: "float 3s ease-in-out infinite",
        whiteSpace: "nowrap",
        opacity: hovered ? 1 : 0.85,
        transition: "opacity .2s"
      }}>
        {t("ai.iconText")} ✨
      </div>

      {/* FAB button */}
      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: 58, height: 58,
          borderRadius: "50%",
          background: "var(--g1)",
          border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 26,
          boxShadow: "0 6px 28px rgba(79,110,247,.5)",
          transition: "all .2s",
          transform: hovered ? "scale(1.12) translateY(-2px)" : "scale(1)",
          animation: "float 3s ease-in-out infinite",
        }}
        title={t("ai.title")}
      >
        🤖
      </button>

      {/* Pulse ring */}
      <div style={{
        position: "absolute", bottom: 0, right: 0,
        width: 58, height: 58, borderRadius: "50%",
        border: "2px solid rgba(79,110,247,.4)",
        animation: "pulse-ring 2s ease-out infinite",
        pointerEvents: "none"
      }} />

      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.55); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ─── AiChatSlider ──────────────────────────────────────────────────────────────
export function AiChatSlider({ open, onClose }) {
  const { t } = useTranslation();
  const { dark } = useContext(ThemeCtx);
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState("");
  const bottomRef = useRef(null);

  const username = "Rahul"; // replace with localStorage.getItem("username")

  // Welcome message on open
  useEffect(() => {
    if (!open) return;
    const welcomed = typeof localStorage !== "undefined" && localStorage.getItem("ai_welcomed");
    const welcome = !welcomed
      ? t("ai.welcomeFirst", { name: username })
      : t("ai.welcomeBack", { name: username });
    if (typeof localStorage !== "undefined") localStorage.setItem("ai_welcomed", "true");
    setMessages([{ role: "ai", text: welcome, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
  }, [open]);

  // Auto-scroll
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const sendPrompt = async () => {
    if (!prompt.trim()) return;
    const userMsg = { role: "user", text: prompt, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => [...prev, userMsg]);
    const sentPrompt = prompt;
    setPrompt("");
    setLoading(true);

    try {
      const res = await api.post("/user/ai/chat", sentPrompt, { headers: { "Content-Type": "text/plain" } });
      // Simulate typing effect
      const fullText = res.data || t("ai.unavailable");
      setLoading(false);
      setTyping("");
      let i = 0;
      const iv = setInterval(() => {
        i++;
        setTyping(fullText.slice(0, i));
        if (i >= fullText.length) {
          clearInterval(iv);
          setMessages(prev => [...prev, { role: "ai", text: fullText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
          setTyping("");
        }
      }, 12);
    } catch {
      setLoading(false);
      setMessages(prev => [...prev, { role: "ai", text: t("ai.unavailable"), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    }
  };

  const quickPrompts = [
    "📚 Explain percentage formula",
    "🎯 Give me 3 practice tips",
    "📊 What are weak topics?",
    "⚡ Quick revision plan",
  ];

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          onClick={onClose}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.35)", backdropFilter: "blur(4px)", zIndex: 298, animation: "fadeIn .2s ease" }}
        />
      )}

      {/* Slider panel */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0,
        width: 380,
        background: "var(--surf)",
        borderLeft: "1.5px solid var(--border)",
        zIndex: 299,
        display: "flex", flexDirection: "column",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform .35s cubic-bezier(.4,0,.2,1)",
        boxShadow: "-8px 0 40px rgba(0,0,0,.35)",
      }}>

        {/* Header */}
        <div style={{
          padding: "18px 20px", background: "var(--g1)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, animation: "wiggle 2s ease-in-out infinite" }}>🤖</div>
            <div>
              <div style={{ fontWeight: 800, color: "#fff", fontSize: 15 }}>{t("ai.title")}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.75)", display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 1.5s ease-in-out infinite" }} />
                Online & Ready
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 9, background: "rgba(255,255,255,.2)", border: "none", cursor: "pointer", color: "#fff", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", transition: "background .15s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.35)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,.2)"}
          >✕</button>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", flexDirection: m.role === "user" ? "row-reverse" : "row", gap: 10, alignItems: "flex-end", animation: "fadeUp .3s ease" }}>
              {/* Avatar */}
              <div style={{
                width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                background: m.role === "user" ? "var(--g1)" : "var(--g4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, color: "#fff", fontWeight: 800
              }}>
                {m.role === "user" ? "R" : "🤖"}
              </div>
              <div style={{ maxWidth: "75%" }}>
                <div style={{
                  padding: "10px 14px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: m.role === "user" ? "var(--g1)" : "var(--surf2)",
                  color: m.role === "user" ? "#fff" : "var(--text)",
                  border: m.role === "ai" ? "1.5px solid var(--border)" : "none",
                  fontSize: 13, lineHeight: 1.6, fontWeight: 500,
                  whiteSpace: "pre-wrap",
                }}>
                  {m.text}
                </div>
                <div style={{ fontSize: 10, color: "var(--text2)", marginTop: 3, textAlign: m.role === "user" ? "right" : "left" }}>{m.time}</div>
              </div>
            </div>
          ))}

          {/* Typing bubble */}
          {typing && (
            <div style={{ display: "flex", gap: 10, alignItems: "flex-end", animation: "fadeUp .2s ease" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--g4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
              <div style={{ padding: "10px 14px", borderRadius: "18px 18px 18px 4px", background: "var(--surf2)", border: "1.5px solid var(--border)", fontSize: 13, maxWidth: "75%", lineHeight: 1.6, color: "var(--text)", whiteSpace: "pre-wrap" }}>
                {typing}<span style={{ animation: "pulse 1s ease-in-out infinite", display: "inline-block", marginLeft: 2 }}>▌</span>
              </div>
            </div>
          )}

          {/* Loading dots */}
          {loading && !typing && (
            <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--g4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
              <div style={{ padding: "12px 18px", borderRadius: "18px 18px 18px 4px", background: "var(--surf2)", border: "1.5px solid var(--border)" }}>
                <div style={{ display: "flex", gap: 5 }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Quick prompts */}
        {messages.length <= 1 && (
          <div style={{ padding: "8px 16px", borderTop: "1.5px solid var(--border)", display: "flex", gap: 6, flexWrap: "wrap", flexShrink: 0 }}>
            {quickPrompts.map((q, i) => (
              <button key={i} onClick={() => { setPrompt(q.replace(/^[^ ]+ /, "")); }}
                style={{ fontSize: 11, padding: "5px 11px", borderRadius: 20, background: "var(--surf2)", border: "1.5px solid var(--border)", color: "var(--text2)", cursor: "pointer", fontWeight: 600, fontFamily: "inherit", transition: "all .15s", whiteSpace: "nowrap" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text2)"; }}
              >{q}</button>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={{ padding: "14px 16px", borderTop: "1.5px solid var(--border)", display: "flex", gap: 10, alignItems: "flex-end", flexShrink: 0, background: "var(--surf)" }}>
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendPrompt(); } }}
            placeholder={t("ai.placeholder")}
            rows={1}
            style={{
              flex: 1, background: "var(--surf2)", border: "1.5px solid var(--border)", borderRadius: 14,
              padding: "10px 14px", color: "var(--text)", fontFamily: "inherit", fontSize: 13,
              outline: "none", resize: "none", maxHeight: 100, overflowY: "auto",
              transition: "border-color .2s"
            }}
            onFocus={e => e.target.style.borderColor = "var(--accent)"}
            onBlur={e => e.target.style.borderColor = "var(--border)"}
          />
          <button
            onClick={sendPrompt}
            disabled={loading || !prompt.trim()}
            style={{
              width: 42, height: 42, borderRadius: 12, border: "none",
              background: loading || !prompt.trim() ? "var(--surf3)" : "var(--g1)",
              color: "#fff", fontSize: 18, cursor: loading || !prompt.trim() ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, transition: "all .2s",
              boxShadow: loading || !prompt.trim() ? "none" : "0 4px 14px rgba(79,110,247,.4)"
            }}
          >
            {loading ? <span className="ep-spinner" /> : "➤"}
          </button>
        </div>

      </div>
    </>
  );
}

// ─── Shared dashboard data ─────────────────────────────────────────────────────
function useDashData() {
  const [animCount, setAnimCount] = useState({ attempts: 0, score: 0, rank: 0, streak: 0 });
  useEffect(() => {
    const targets = { attempts: 42, score: 78, rank: 12, streak: 7 };
    const steps = 50; let step = 0;
    const iv = setInterval(() => {
      step++;
      const ease = 1 - Math.pow(1 - step / steps, 3);
      setAnimCount({ attempts: Math.round(targets.attempts * ease), score: Math.round(targets.score * ease), rank: Math.round(targets.rank * ease), streak: Math.round(targets.streak * ease) });
      if (step >= steps) clearInterval(iv);
    }, 18);
    return () => clearInterval(iv);
  }, []);

  const recentActivity = [
    { icon: "✅", label: "SSC CGL · Percentage",   subject: "Maths",     score: 90, time: "2h ago",  color: "var(--green)"  },
    { icon: "📝", label: "UPSC · History",          subject: "History",   score: 74, time: "1d ago",  color: "var(--accent)" },
    { icon: "⚡", label: "IBPS PO · Reasoning",     subject: "Reasoning", score: 58, time: "2d ago",  color: "var(--amber)"  },
    { icon: "❌", label: "SSC · English Grammar",   subject: "English",   score: 42, time: "3d ago",  color: "var(--rose)"   },
  ];
  const upcomingExams = [
    { name: "SSC CGL Mock 5",   date: "Tomorrow", color: "var(--accent)", icon: "📋", topics: 15 },
    { name: "UPSC Prelims Sim", date: "Mar 12",   color: "var(--violet)", icon: "🏆", topics: 30 },
    { name: "Group Challenge",  date: "Mar 14",   color: "var(--cyan)",   icon: "👥", topics: 10 },
  ];
  const weekDays  = ["M","T","W","T","F","S","S"];
  const streakDays = [true, true, true, true, false, true, true];
  const weeklyData = [
    { day:"Mon",score:72 },{ day:"Tue",score:85 },{ day:"Wed",score:61 },
    { day:"Thu",score:90 },{ day:"Fri",score:55 },{ day:"Sat",score:88 },{ day:"Sun",score:78 },
  ];
  const topicPerf = [
    { subject:"Maths",   pct:82, color:"var(--accent)" },
    { subject:"English", pct:65, color:"var(--cyan)"   },
    { subject:"History", pct:74, color:"var(--violet)" },
    { subject:"Reasoning",pct:58,color:"var(--amber)"  },
    { subject:"GK",      pct:91, color:"var(--green)"  },
  ];
  const quotes = [
    ["💡","Success is the sum of small efforts, repeated day in and day out.","Robert Collier"],
    ["🔥","The secret of getting ahead is getting started.","Mark Twain"],
    ["🚀","You don't have to be great to start, but you have to start to be great.","Zig Ziglar"],
  ];
  const [quoteIdx] = useState(() => Math.floor(Math.random() * quotes.length));
  return { animCount, recentActivity, upcomingExams, weekDays, streakDays, weeklyData, topicPerf, quote: quotes[quoteIdx] };
}

// ─── DashStatCard ──────────────────────────────────────────────────────────────
function DashStatCard({ icon, label, value, sub, color, delay="0s" }) {
  return (
    <div className="ep-card" style={{ padding:"18px 20px", animation:`fadeUp .5s ease ${delay} both`, display:"flex", gap:14, alignItems:"center", minWidth:0 }}>
      <div style={{ width:50, height:50, borderRadius:15, background:color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0, border:`1.5px solid ${color}33` }}>{icon}</div>
      <div style={{ minWidth:0 }}>
        <div style={{ fontSize:26, fontWeight:900, color:"var(--text)", letterSpacing:-1, lineHeight:1 }}>{value}</div>
        <div style={{ fontSize:13, fontWeight:700, color:"var(--text)", marginTop:2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{label}</div>
        <div style={{ fontSize:11, color:"var(--text2)", marginTop:2 }}>{sub}</div>
      </div>
    </div>
  );
}

// ─── DashHero ─────────────────────────────────────────────────────────────────
function DashHero({ streak, onAI, extraBtn }) {
  return (
    <div style={{
      background:"var(--g1)", borderRadius:22, padding:"26px 30px", marginBottom:24,
      display:"flex", alignItems:"center", justifyContent:"space-between", gap:20, flexWrap:"wrap",
      position:"relative", overflow:"hidden", animation:"fadeUp .4s ease",
    }}>
      <div style={{ position:"absolute", right:-30, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,.07)" }} />
      <div style={{ position:"absolute", right:60, bottom:-40, width:140, height:140, borderRadius:"50%", background:"rgba(255,255,255,.05)" }} />
      <div style={{ position:"relative", zIndex:1 }}>
        <div style={{ fontSize:13, color:"rgba(255,255,255,.7)", fontWeight:700, marginBottom:4 }}>Welcome back 👋</div>
        <h1 style={{ fontSize:28, fontWeight:900, color:"#fff", margin:0, letterSpacing:-1 }}>Rahul Sharma</h1>
        <p style={{ color:"rgba(255,255,255,.75)", fontSize:14, margin:"6px 0 0" }}>SSC CGL Aspirant · <span style={{ color:"#ffd97d", fontWeight:700 }}>🔥 {streak} day streak</span></p>
      </div>
      <div className="ep-hero-btns" style={{ display:"flex", gap:10, position:"relative", zIndex:1, flexWrap:"wrap" }}>
        {extraBtn}
        <button className="ep-btn" onClick={onAI} style={{ background:"rgba(255,255,255,.12)", color:"#fff", border:"1.5px solid rgba(255,255,255,.25)", backdropFilter:"blur(8px)", fontWeight:700 }}>
          🤖 Ask AI
        </button>
      </div>
    </div>
  );
}

// ─── DashNav — top nav tabs between Overview and Exams ────────────────────────
function DashNav({ active }) {
  const navigate = useNavigate();
  const tabs = [
    { path:"/home",   icon:"📊", label:"Overview" },
    { path:"/exams",  icon:"📋", label:"All Exams" },
  ];
  return (
    <div style={{ display:"flex", gap:6, marginBottom:24, background:"var(--surf2)", borderRadius:14, padding:5, width:"fit-content" }}>
      {tabs.map(t => (
        <button key={t.path} onClick={() => navigate(t.path)} style={{
          padding:"8px 20px", borderRadius:10, border:"none", cursor:"pointer", fontFamily:"inherit",
          background: active === t.path ? "var(--surf)" : "transparent",
          color: active === t.path ? "var(--accent)" : "var(--text2)",
          fontWeight: active === t.path ? 800 : 600, fontSize:13,
          boxShadow: active === t.path ? "var(--sh)" : "none", transition:"all .2s",
          display:"flex", alignItems:"center", gap:6,
        }}>{t.icon} {t.label}</button>
      ))}
    </div>
  );
}

// ─── OverviewPage (Dashboard) ──────────────────────────────────────────────────
export function OverviewPage() {
  const navigate = useNavigate();
  const [aiOpen, setAiOpen] = useState(false);
  const { animCount, recentActivity, upcomingExams, weekDays, streakDays, weeklyData, topicPerf, quote } = useDashData();

  const quickActions = [
    { icon:"📝", label:"Quick Test",  sub:"Start now",       color:"var(--accent)",  action: () => navigate("/exams")           },
    { icon:"📊", label:"Analytics",  sub:"View insights",    color:"var(--green)",   action: () => navigate("/progress")        },
    { icon:"👥", label:"Challenge",  sub:"Invite friends",   color:"var(--violet)",  action: () => navigate("/group-exams")     },
    { icon:"🏆", label:"Rankings",   sub:"See leaderboard",  color:"var(--amber)",   action: () => navigate("/real-exam-ranking") },
    { icon:"🕐", label:"History",    sub:"Past attempts",    color:"var(--cyan)",    action: () => navigate("/history")         },
    { icon:"🏅", label:"Real Exams", sub:"Official mocks",   color:"var(--rose)",    action: () => navigate("/real-exams")      },
  ];

  return (
    <UserLayout activePage="/home">
      {/* Ticker */}
      <div className="ep-ticker" style={{ marginBottom:22 }}>
        <span className="ep-ticker-inner">🔥 SSC CGL 2025 updated &nbsp;·&nbsp; 🤖 AI recommendations live &nbsp;·&nbsp; 🏆 Real exam mode available &nbsp;·&nbsp; 👥 Group exams ready &nbsp;·&nbsp;</span>
      </div>

      {/* Hero */}
      <DashHero streak={animCount.streak} onAI={() => setAiOpen(true)} extraBtn={
        <button className="ep-btn" onClick={() => navigate("/exams")} style={{ background:"rgba(255,255,255,.18)", color:"#fff", border:"1.5px solid rgba(255,255,255,.3)", backdropFilter:"blur(8px)", fontWeight:700 }}>📋 Browse Exams</button>
      } />

      {/* Page tabs */}
      <DashNav active="/home" />

      {/* Stats */}
      <div className="ep-dash-stats">
        <DashStatCard icon="📝" label="Tests Taken"   value={animCount.attempts}      sub="Total attempts"     color="var(--accent)" delay="0s"    />
        <DashStatCard icon="🎯" label="Avg Score"     value={`${animCount.score}%`}   sub="Across all topics"  color="var(--green)"  delay=".07s"  />
        <DashStatCard icon="🏆" label="Overall Rank"  value={`#${animCount.rank}`}    sub="Among all students" color="var(--amber)"  delay=".14s"  />
        <DashStatCard icon="🔥" label="Day Streak"    value={animCount.streak}        sub="Keep it up!"        color="var(--rose)"   delay=".21s"  />
      </div>

      {/* Main 2-col (collapses on tablet) */}
      <div className="ep-dash-main">

        {/* ── LEFT ── */}
        <div style={{ display:"flex", flexDirection:"column", gap:18 }}>

          {/* Weekly performance */}
          <div className="ep-card" style={{ padding:"22px 24px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18, flexWrap:"wrap", gap:10 }}>
              <div>
                <div style={{ fontWeight:800, fontSize:15 }}>📈 Weekly Performance</div>
                <div style={{ fontSize:12, color:"var(--text2)", marginTop:2 }}>Scores over the last 7 days</div>
              </div>
              <span className="ep-badge ep-badge-blue">This Week</span>
            </div>
            <div style={{ height:190 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} barSize={26}>
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill:"var(--text2)", fontSize:11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0,100]} tick={{ fill:"var(--text2)", fontSize:11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background:"var(--surf)", border:"1.5px solid var(--border)", borderRadius:10, color:"var(--text)", fontSize:12 }} formatter={v => [`${v}%`,"Score"]} />
                  <Bar dataKey="score" radius={[7,7,0,0]}>
                    {weeklyData.map((_,i) => <Cell key={i} fill={i===6?"#4f6ef7":i===3?"#06d6d6":"var(--surf3)"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subject performance */}
          <div className="ep-card" style={{ padding:"22px 24px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <div style={{ fontWeight:800, fontSize:15 }}>🗂️ Subject Performance</div>
              <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => navigate("/progress")}>Full Report →</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {topicPerf.map((t,i) => (
                <div key={t.subject} style={{ animation:`fadeUp .3s ease ${i*.07}s both` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                    <span style={{ fontSize:13, fontWeight:700 }}>{t.subject}</span>
                    <span style={{ fontSize:13, fontWeight:900, color:t.color }}>{t.pct}%</span>
                  </div>
                  <div style={{ height:8, background:"var(--surf2)", borderRadius:6, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${t.pct}%`, background:t.color, borderRadius:6, transition:"width 1.2s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="ep-card" style={{ padding:"22px 24px" }}>
            <div style={{ fontWeight:800, fontSize:15, marginBottom:16 }}>⚡ Quick Actions</div>
            <div className="ep-dash-actions">
              {quickActions.map((a,i) => (
                <button key={i} onClick={a.action} style={{
                  display:"flex", flexDirection:"column", alignItems:"center", gap:8,
                  padding:"16px 8px", borderRadius:16, border:`1.5px solid ${a.color}22`,
                  background:a.color+"0d", cursor:"pointer", transition:"all .2s", fontFamily:"inherit",
                  animation:`fadeUp .35s ease ${i*.05}s both`,
                }}
                  onMouseEnter={e => { e.currentTarget.style.background=a.color+"22"; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 8px 22px ${a.color}33`; }}
                  onMouseLeave={e => { e.currentTarget.style.background=a.color+"0d"; e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}
                >
                  <span style={{ fontSize:26 }}>{a.icon}</span>
                  <span style={{ fontSize:11, fontWeight:800, color:a.color, textTransform:"uppercase", letterSpacing:.5 }}>{a.label}</span>
                  <span style={{ fontSize:10, color:"var(--text2)", textAlign:"center" }}>{a.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div className="ep-card" style={{ padding:"22px 24px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div style={{ fontWeight:800, fontSize:15 }}>🕐 Recent Activity</div>
              <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => navigate("/history")}>View all →</button>
            </div>
            {recentActivity.map((a,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:14, padding:"11px 0", borderBottom:i<recentActivity.length-1?"1.5px solid var(--border)":"none", animation:`fadeUp .3s ease ${i*.06}s both` }}>
                <div style={{ width:40, height:40, borderRadius:12, background:a.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{a.icon}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:700, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{a.label}</div>
                  <div style={{ fontSize:11, color:"var(--text2)", marginTop:2 }}>{a.time}</div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div style={{ fontSize:15, fontWeight:900, color:a.color }}>{a.score}%</div>
                  <div style={{ fontSize:10, color:"var(--text2)" }}>{a.score>=60?"Pass":"Fail"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="ep-dash-right" style={{ display:"flex", flexDirection:"column", gap:18 }}>

          {/* Profile card */}
          <div className="ep-card" style={{ padding:0, overflow:"hidden" }}>
            <div style={{ background:"var(--g1)", padding:"22px 20px 40px", position:"relative" }}>
              <div style={{ position:"absolute", right:-20, top:-20, width:110, height:110, borderRadius:"50%", background:"rgba(255,255,255,.08)" }} />
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div style={{ width:56, height:56, borderRadius:16, background:"rgba(255,255,255,.25)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:24, color:"#fff", boxShadow:"0 4px 14px rgba(0,0,0,.25)" }}>R</div>
                <span style={{ background:"rgba(255,255,255,.2)", borderRadius:8, padding:"4px 12px", fontSize:11, color:"#fff", fontWeight:700 }}>🥈 Silver</span>
              </div>
            </div>
            <div style={{ padding:"0 20px 20px", marginTop:-22 }}>
              <div style={{ fontWeight:900, fontSize:18, color:"var(--text)" }}>Rahul Sharma</div>
              <div style={{ fontSize:12, color:"var(--text2)", marginBottom:14 }}>SSC CGL Aspirant · Mumbai</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
                {[["🔥",`${animCount.streak}d`,"Streak"],["📝",animCount.attempts,"Tests"],["🎯",`${animCount.score}%`,"Avg"]].map(([icon,val,lab]) => (
                  <div key={lab} style={{ textAlign:"center", background:"var(--surf2)", borderRadius:12, padding:"10px 6px" }}>
                    <div style={{ fontSize:18 }}>{icon}</div>
                    <div style={{ fontWeight:900, fontSize:15, color:"var(--text)", marginTop:2 }}>{val}</div>
                    <div style={{ fontSize:10, color:"var(--text2)" }}>{lab}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly streak */}
          <div className="ep-card" style={{ padding:"20px 22px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <div style={{ fontWeight:800, fontSize:14 }}>🔥 Weekly Streak</div>
              <span style={{ fontSize:12, fontWeight:800, color:"var(--amber)" }}>{animCount.streak} days</span>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:5 }}>
              {weekDays.map((d,i) => (
                <div key={i} style={{ textAlign:"center" }}>
                  <div style={{
                    width:"100%", aspectRatio:"1", borderRadius:10,
                    background:streakDays[i]?"var(--g2)":"var(--surf2)",
                    border:`1.5px solid ${streakDays[i]?"rgba(249,79,123,.3)":"var(--border)"}`,
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, marginBottom:4,
                    animation:streakDays[i]?`pop .4s ease ${i*.05}s both`:"",
                  }}>{streakDays[i]?"🔥":""}</div>
                  <div style={{ fontSize:9, color:streakDays[i]?"var(--amber)":"var(--text2)", fontWeight:700 }}>{d}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance ring */}
          <div className="ep-card" style={{ padding:"20px 22px" }}>
            <div style={{ fontWeight:800, fontSize:14, marginBottom:16 }}>📈 Performance Overview</div>
            <div style={{ display:"flex", alignItems:"center", gap:18 }}>
              <div style={{ position:"relative", flexShrink:0 }}>
                <svg width="96" height="96" viewBox="0 0 96 96">
                  <circle cx="48" cy="48" r="38" fill="none" stroke="var(--border)" strokeWidth="9" />
                  <circle cx="48" cy="48" r="38" fill="none" stroke="url(#rg3)" strokeWidth="9"
                    strokeDasharray={`${2*Math.PI*38*.78} ${2*Math.PI*38*.22}`}
                    strokeLinecap="round" strokeDashoffset={2*Math.PI*38*.25}
                    style={{ filter:"drop-shadow(0 0 8px rgba(79,110,247,.5))", transition:"stroke-dasharray 1.2s ease" }} />
                  <defs><linearGradient id="rg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#4f6ef7"/><stop offset="100%" stopColor="#06d6d6"/></linearGradient></defs>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:18, color:"var(--accent)" }}>78%</div>
              </div>
              <div style={{ flex:1 }}>
                {[["Correct",78,"var(--green)"],["Speed",62,"var(--accent)"],["Accuracy",85,"var(--cyan)"]].map(([lbl,val,col]) => (
                  <div key={lbl} style={{ marginBottom:10 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, fontWeight:700, marginBottom:4 }}>
                      <span style={{ color:"var(--text2)" }}>{lbl}</span><span style={{ color:col }}>{val}%</span>
                    </div>
                    <div style={{ height:6, background:"var(--surf2)", borderRadius:4, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${val}%`, background:col, borderRadius:4, transition:"width 1s ease" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming exams */}
          <div className="ep-card" style={{ padding:"20px 22px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <div style={{ fontWeight:800, fontSize:14 }}>📅 Upcoming Exams</div>
              <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => navigate("/exams")}>Browse →</button>
            </div>
            {upcomingExams.map((ex,i) => (
              <div key={i} onClick={() => navigate("/exams")} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 10px", borderRadius:13, cursor:"pointer", marginBottom:6, transition:"background .15s", animation:`fadeUp .3s ease ${i*.07}s both` }}
                onMouseEnter={e => e.currentTarget.style.background="var(--surf2)"}
                onMouseLeave={e => e.currentTarget.style.background="transparent"}
              >
                <div style={{ width:38, height:38, borderRadius:11, background:ex.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{ex.icon}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:700, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{ex.name}</div>
                  <div style={{ fontSize:11, color:"var(--text2)" }}>{ex.topics} topics</div>
                </div>
                <span style={{ fontSize:11, fontWeight:700, color:ex.color, background:ex.color+"18", border:`1px solid ${ex.color}33`, padding:"3px 9px", borderRadius:7, flexShrink:0 }}>{ex.date}</span>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div style={{ background:"linear-gradient(135deg,rgba(79,110,247,.1),rgba(168,85,247,.08))", border:"1.5px solid rgba(79,110,247,.2)", borderRadius:18, padding:"20px 22px", textAlign:"center" }}>
            <div style={{ fontSize:28, marginBottom:8, animation:"wiggle 3s ease-in-out infinite" }}>{quote[0]}</div>
            <div style={{ fontSize:13, color:"var(--text)", fontWeight:600, lineHeight:1.7, fontStyle:"italic" }}>"{quote[1]}"</div>
            <div style={{ fontSize:11, color:"var(--text2)", marginTop:8, fontWeight:700 }}>— {quote[2]}</div>
          </div>
        </div>
      </div>

      <AiChatIcon onClick={() => setAiOpen(true)} />
      <AiChatSlider open={aiOpen} onClose={() => setAiOpen(false)} />
    </UserLayout>
  );
}

// ─── ExamsPage ─────────────────────────────────────────────────────────────────
export function ExamsPage() {
  const navigate = useNavigate();
  const [aiOpen, setAiOpen] = useState(false);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | recent | popular
  const { animCount } = useDashData();

  useEffect(() => {
    setLoading(true);
    api.get("/user/exams").then(r => { setExams(r.data); setLoading(false); });
  }, []);

  const filtered = exams.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));

  const examTags = ["All", "SSC", "UPSC", "Banking", "Railways"];
  const [activeTag, setActiveTag] = useState("All");

  return (
    <UserLayout activePage="/home">
      {/* Hero */}
      <DashHero streak={animCount.streak} onAI={() => setAiOpen(true)} extraBtn={
        <button className="ep-btn" onClick={() => navigate("/home")} style={{ background:"rgba(255,255,255,.18)", color:"#fff", border:"1.5px solid rgba(255,255,255,.3)", backdropFilter:"blur(8px)", fontWeight:700 }}>📊 Dashboard</button>
      } />

      {/* Page tabs */}
      <DashNav active="/exams" />

      {/* Header row */}
      <div className="ep-exams-header">
        <div>
          <h2 style={{ fontSize:24, fontWeight:900, color:"var(--text)", letterSpacing:-.5, marginBottom:4 }}>📋 All Exams</h2>
          <p style={{ fontSize:13, color:"var(--text2)" }}>{filtered.length} exams available · Click any to start practicing</p>
        </div>
        <div className="ep-exams-search">
          {/* Search */}
          <div style={{ display:"flex", alignItems:"center", gap:8, background:"var(--surf)", border:"1.5px solid var(--border)", borderRadius:13, padding:"9px 16px", minWidth:220 }}>
            <span style={{ color:"var(--text2)" }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search exams…" style={{ background:"none", border:"none", outline:"none", fontSize:13, color:"var(--text)", fontFamily:"inherit", width:"100%" }} />
            {search && <span onClick={() => setSearch("")} style={{ cursor:"pointer", color:"var(--text2)", fontSize:16 }}>×</span>}
          </div>
          <button className="ep-btn ep-btn-primary ep-btn-sm" onClick={() => navigate("/real-exams")}>🏆 Real Exams</button>
        </div>
      </div>

      {/* Category tags */}
      <div style={{ display:"flex", gap:8, marginBottom:22, flexWrap:"wrap" }}>
        {examTags.map(tag => (
          <button key={tag} onClick={() => setActiveTag(tag)} style={{
            padding:"6px 16px", borderRadius:20, border:`1.5px solid ${activeTag===tag?"var(--accent)":"var(--border)"}`,
            background:activeTag===tag?"rgba(79,110,247,.12)":"var(--surf2)",
            color:activeTag===tag?"var(--accent)":"var(--text2)",
            fontSize:12, fontWeight:700, cursor:"pointer", transition:"all .2s", fontFamily:"inherit",
          }}>{tag}</button>
        ))}
      </div>

      {/* Stats mini-row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:12, marginBottom:24 }}>
        {[
          { icon:"📋", label:"Total Exams",    value:exams.length || 3,   color:"var(--accent)" },
          { icon:"📝", label:"Tests Taken",    value:animCount.attempts,   color:"var(--green)"  },
          { icon:"🎯", label:"Avg Score",      value:`${animCount.score}%`,color:"var(--amber)"  },
          { icon:"🔥", label:"Active Streak",  value:`${animCount.streak}d`,color:"var(--rose)"  },
        ].map((s,i) => (
          <div key={i} className="ep-card" style={{ padding:"14px 16px", display:"flex", gap:12, alignItems:"center", animation:`fadeUp .4s ease ${i*.07}s both` }}>
            <div style={{ width:38, height:38, borderRadius:11, background:s.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize:20, fontWeight:900, color:"var(--text)", lineHeight:1 }}>{s.value}</div>
              <div style={{ fontSize:11, color:"var(--text2)", marginTop:2 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Exam grid */}
      {loading ? (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:18 }}>
          {[1,2,3].map(i => (
            <div key={i} className="ep-card" style={{ padding:24, animation:"fadeUp .4s ease" }}>
              {[60,80,40].map((w,j) => (
                <div key={j} style={{ height:14, borderRadius:7, background:"var(--surf2)", marginBottom:12, width:`${w}%`, animation:"shimmer 1.5s infinite", backgroundImage:"linear-gradient(90deg,var(--surf2) 0%,var(--surf3) 50%,var(--surf2) 100%)", backgroundSize:"200% 100%" }} />
              ))}
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="ep-empty">
          <span className="ep-empty-icon">🔍</span>
          <h3>No exams found</h3>
          <p>Try a different search term or clear the filter</p>
          <button className="ep-btn ep-btn-primary" style={{ marginTop:16 }} onClick={() => setSearch("")}>Clear Search</button>
        </div>
      ) : (
        <div className="ep-exams-grid">
          {filtered.map((exam,i) => (
            <ExamCard key={exam.id} exam={exam} index={i} />
          ))}
        </div>
      )}

      {/* Bottom CTA */}
      {!loading && filtered.length > 0 && (
        <div style={{ marginTop:32, background:"var(--g1)", borderRadius:20, padding:"24px 28px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, flexWrap:"wrap", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", right:-20, bottom:-20, width:140, height:140, borderRadius:"50%", background:"rgba(255,255,255,.07)" }} />
          <div style={{ position:"relative" }}>
            <div style={{ fontWeight:900, fontSize:18, color:"#fff", marginBottom:4 }}>Ready to challenge yourself? 🚀</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,.75)" }}>Try a real exam or challenge a friend</div>
          </div>
          <div style={{ display:"flex", gap:10, position:"relative", flexWrap:"wrap" }}>
            <button className="ep-btn" onClick={() => navigate("/real-exams")} style={{ background:"rgba(255,255,255,.2)", color:"#fff", border:"1.5px solid rgba(255,255,255,.3)", fontWeight:700 }}>🏆 Real Exams</button>
            <button className="ep-btn" onClick={() => navigate("/group-exams")} style={{ background:"rgba(255,255,255,.12)", color:"#fff", border:"1.5px solid rgba(255,255,255,.2)", fontWeight:700 }}>👥 Challenge</button>
          </div>
        </div>
      )}

      <AiChatIcon onClick={() => setAiOpen(true)} />
      <AiChatSlider open={aiOpen} onClose={() => setAiOpen(false)} />
    </UserLayout>
  );
}

// ─── Home — redirects to OverviewPage ─────────────────────────────────────────
export function Home() {
  return <OverviewPage />;
}
// ─── ExamPage ──────────────────────────────────────────────────────────────────
export function ExamPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  useEffect(() => { api.get(`/user/subjects?examId=${examId}`).then(r => setSubjects(r.data)); }, [examId]);

  return (
    <UserLayout activePage="/home">
      <PageHeader title="Select a Subject" desc="Choose a subject to explore topics" emoji="📚" back={() => navigate(-1)} />
      {subjects.length === 0 ? (
        <div className="ep-empty"><span className="ep-empty-icon">📚</span><h3>No subjects</h3><p>No subjects found for this exam</p></div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }}>
          {subjects.map((s, i) => <SubjectCard key={s.id} subject={s} index={i} />)}
        </div>
      )}
    </UserLayout>
  );
}

// ─── SubjectPage ───────────────────────────────────────────────────────────────
export function SubjectPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  useEffect(() => { if (!examId) return; api.get(`/user/subjects?examId=${examId}`).then(r => setSubjects(r.data)); }, [examId]);

  return (
    <UserLayout activePage="/home">
      <PageHeader title="Subjects" emoji="📚" back={() => navigate(-1)} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }}>
        {subjects.map((s, i) => <SubjectCard key={s.id} subject={s} index={i} />)}
      </div>
    </UserLayout>
  );
}

// ─── TopicPage ─────────────────────────────────────────────────────────────────
export function TopicPage() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  useEffect(() => { api.get(`/user/topics?subjectId=${subjectId}`).then(r => setTopics(r.data)); }, [subjectId]);

  return (
    <UserLayout activePage="/home">
      <PageHeader title="Topics" desc="Select a topic to start the mock test" emoji="🏷️" back={() => navigate(-1)} />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {topics.map((t, i) => <TopicCTA key={t.id} topic={t} index={i} />)}
      </div>
    </UserLayout>
  );
}

// ─── ProgressPage ──────────────────────────────────────────────────────────────
export function ProgressPage() {
  const { t } = useTranslation();
  const [attempts, setAttempts] = useState([]);
  useEffect(() => { api.get("/user/test/attempts").then(r => setAttempts(r.data)); }, []);

  const totalAttempts = attempts.length;
  const avgScore = totalAttempts === 0 ? 0 : Math.round(attempts.reduce((s, a) => s + a.scorePercent, 0) / totalAttempts);
  const bestScore = totalAttempts === 0 ? 0 : Math.max(...attempts.map(a => a.scorePercent));
  const progressData = attempts.map(a => ({ date: new Date(a.attemptedAt).toLocaleDateString(), score: a.scorePercent }));
  const topicMap = {};
  attempts.forEach(a => { if (!topicMap[a.topic]) topicMap[a.topic] = { total: 0, count: 0 }; topicMap[a.topic].total += a.scorePercent; topicMap[a.topic].count++; });
  const topicWise = Object.entries(topicMap).map(([topic, v]) => ({ topic, avgScore: Math.round(v.total / v.count) }));

  const stats = [
    { label: "Total Attempts", value: totalAttempts, icon: "🎯", color: "var(--accent)", delay: "0s" },
    { label: "Average Score", value: `${avgScore}%`, icon: "📊", color: "var(--cyan)", delay: ".07s" },
    { label: "Best Score", value: `${bestScore}%`, icon: "🏆", color: "var(--green)", delay: ".14s" },
    { label: "Topics Practised", value: Object.keys(topicMap).length, icon: "📚", color: "var(--violet)", delay: ".21s" },
  ];

  return (
    <UserLayout activePage="/progress">
      <PageHeader title="My Progress" desc="Track your learning journey" emoji="📊" />

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 16, marginBottom: 26 }}>
        {stats.map((s, i) => (
          <div key={i} className="ep-stat" style={{ animationDelay: s.delay }}>
            <div style={{ fontSize: 32, marginBottom: 10, animation: "float 3s ease-in-out infinite" }}>{s.icon}</div>
            <div style={{ fontSize: 32, fontWeight: 900, background: `linear-gradient(135deg,${s.color},var(--text))`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "var(--text2)", fontWeight: 700, textTransform: "uppercase", letterSpacing: .5, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }} className="ep-grid2">
        <div className="ep-card">
          <div className="ep-card-hdr"><span style={{ fontWeight: 800 }}>📈 Score Over Time</span></div>
          <div className="ep-card-body"><ProgressChart data={progressData} /></div>
        </div>
        <div className="ep-card">
          <div className="ep-card-hdr"><span style={{ fontWeight: 800 }}>🍩 Score Distribution</span></div>
          <div className="ep-card-body"><ScoreDonutChart attempts={attempts} /></div>
        </div>
      </div>

      <div className="ep-card">
        <div className="ep-card-hdr"><span style={{ fontWeight: 800 }}>📊 Topic-Wise Performance</span></div>
        <div className="ep-card-body"><TopicWiseChart data={topicWise} /></div>
      </div>
    </UserLayout>
  );
}

// ─── Charts ────────────────────────────────────────────────────────────────────
function ProgressChart({ data }) {
  const { dark } = useContext(ThemeCtx);
  if (!data?.length) return <EmptyChart />;
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <defs>
            <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f6ef7" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4f6ef7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={dark ? "#1f2844" : "#eef1ff"} strokeDasharray="3 3" />
          <XAxis dataKey="date" tick={{ fill: dark ? "#7a88b0" : "#636e9a", fontSize: 11 }} />
          <YAxis domain={[0, 100]} tick={{ fill: dark ? "#7a88b0" : "#636e9a", fontSize: 11 }} />
          <Tooltip contentStyle={{ background: dark ? "#1a2035" : "#fff", border: "1.5px solid #2a3454", borderRadius: 12, color: dark ? "#e8edf8" : "#0f1529" }} formatter={v => [`${v}%`, "Score"]} />
          <Line type="monotone" dataKey="score" stroke="#4f6ef7" strokeWidth={3} dot={{ r: 5, fill: "#4f6ef7", strokeWidth: 0 }} activeDot={{ r: 7 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function TopicWiseChart({ data }) {
  const { dark } = useContext(ThemeCtx);
  if (!data?.length) return <EmptyChart />;
  const sorted = [...data].sort((a, b) => a.avgScore - b.avgScore);
  const COLORS = ["#4f6ef7", "#06d6d6", "#2dd976", "#ffb020", "#f94f7b", "#a855f7"];
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <BarChart data={sorted}>
          <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#1f2844" : "#eef1ff"} />
          <XAxis dataKey="topic" tick={{ fill: dark ? "#7a88b0" : "#636e9a", fontSize: 11 }} />
          <YAxis domain={[0, 100]} tick={{ fill: dark ? "#7a88b0" : "#636e9a", fontSize: 11 }} />
          <Tooltip contentStyle={{ background: dark ? "#1a2035" : "#fff", border: "1.5px solid #2a3454", borderRadius: 12 }} formatter={v => [`${v}%`, "Avg Score"]} />
          {sorted.map((_, i) => (
            <Bar key={i} dataKey="avgScore" fill={COLORS[i % COLORS.length]} radius={[8, 8, 0, 0]} barSize={36} isAnimationActive animationDuration={700} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function ScoreDonutChart({ attempts }) {
  if (!attempts?.length) return <EmptyChart />;
  const distribution = [
    { name: "Excellent (≥80%)", value: attempts.filter(a => a.scorePercent >= 80).length },
    { name: "Good (60-79%)", value: attempts.filter(a => a.scorePercent >= 60 && a.scorePercent < 80).length },
    { name: "Needs Work (<60%)", value: attempts.filter(a => a.scorePercent < 60).length },
  ];
  const avg = Math.round(attempts.reduce((s, a) => s + a.scorePercent, 0) / attempts.length);
  const COLORS = ["#2dd976", "#4f6ef7", "#f94f7b"];
  return (
    <div style={{ width: "100%", height: 260, position: "relative" }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={distribution} dataKey="value" nameKey="name" innerRadius={75} outerRadius={110} paddingAngle={4} cornerRadius={8} startAngle={90} endAngle={-270}>
            {distribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
          </Pie>
          <Tooltip contentStyle={{ background: "#1a2035", border: "1.5px solid #2a3454", borderRadius: 12 }} formatter={(v, n) => [`${v} attempts`, n]} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center", pointerEvents: "none" }}>
        <div style={{ fontSize: 28, fontWeight: 900, color: "var(--accent)" }}>{avg}%</div>
        <div style={{ fontSize: 11, color: "var(--text2)", fontWeight: 600 }}>Avg Score</div>
      </div>
    </div>
  );
}

function EmptyChart() {
  return <div className="ep-empty" style={{ padding: "30px 0" }}><span style={{ fontSize: 36 }}>📭</span><p style={{ marginTop: 8 }}>No data available</p></div>;
}

// ─── HistoryPage ───────────────────────────────────────────────────────────────
export function HistoryPage() {
  const [attempts, setAttempts] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => { api.get("/user/test/attempts").then(r => setAttempts(r.data)); }, []);
  const filtered = attempts.filter(a => a.exam.toLowerCase().includes(search.toLowerCase()) || a.topic.toLowerCase().includes(search.toLowerCase()));

  return (
    <UserLayout activePage="/history">
      <PageHeader title="Test History" desc="Review all your past attempts" emoji="🕐" />
      <div className="ep-card">
        <div className="ep-card-hdr">
          <span style={{ fontWeight: 800 }}>All Attempts <span className="ep-badge ep-badge-blue" style={{ marginLeft: 8 }}>{filtered.length}</span></span>
          <input className="ep-input" placeholder="🔍 Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 200 }} />
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--surf2)" }}>
                {["Date", "Exam", "Subject", "Topic", "Total", "Correct", "Wrong", "Score"].map(h => (
                  <th key={h} style={{ padding: "12px 14px", textAlign: "left", fontWeight: 800, fontSize: 11, textTransform: "uppercase", letterSpacing: .5, color: "var(--text2)", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => (
                <tr key={i} style={{ borderTop: "1.5px solid var(--border)", animation: `fadeUp .3s ease ${i * .04}s both`, transition: "background .15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--surf2)"}
                  onMouseLeave={e => e.currentTarget.style.background = ""}
                >
                  <td style={{ padding: "13px 14px", color: "var(--text2)" }}>{new Date(a.attemptedAt).toLocaleDateString()}</td>
                  <td style={{ padding: "13px 14px", fontWeight: 700 }}>{a.exam}</td>
                  <td style={{ padding: "13px 14px", color: "var(--text2)" }}>{a.subject}</td>
                  <td style={{ padding: "13px 14px", color: "var(--text2)" }}>{a.topic}</td>
                  <td style={{ padding: "13px 14px", textAlign: "center" }}>{a.total}</td>
                  <td style={{ padding: "13px 14px", textAlign: "center", color: "var(--green)", fontWeight: 700 }}>{a.correct}</td>
                  <td style={{ padding: "13px 14px", textAlign: "center", color: "var(--rose)", fontWeight: 700 }}>{a.wrong}</td>
                  <td style={{ padding: "13px 14px", textAlign: "center" }}>
                    <span className={`ep-badge ${a.scorePercent >= 80 ? "ep-badge-green" : a.scorePercent >= 60 ? "ep-badge-blue" : "ep-badge-rose"}`}>
                      {a.scorePercent}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="ep-empty"><span className="ep-empty-icon">📭</span><h3>No history yet</h3><p>Complete a test to see it here</p></div>}
        </div>
      </div>
    </UserLayout>
  );
}

// ─── Result ────────────────────────────────────────────────────────────────────
export function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const { dark } = useContext(ThemeCtx);
  const DEMO_STATE = { total: 10, correct: 7, wrong: 3, weakTopics: ["Algebra", "Profit & Loss"], aiRecommendation: "Focus on quadratic equations and practice 10 questions daily.", attemptId: 1 };
  const { total = 0, correct = 0, wrong = 0, weakTopics = [], aiRecommendation = "", attemptId = null } = location.state || DEMO_STATE;
  const [aiText, setAiText] = useState(aiRecommendation);
  const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
  const isPass = percentage >= 40;

  useEffect(() => {
    if (!attemptId) return;
    let stopped = false;
    const iv = setInterval(async () => {
      try {
        const res = await api.get(`/user/test/ai-result?attemptId=${attemptId}`);
        if (!stopped && res.data?.aiRecommendation?.trim()) { setAiText(res.data.aiRecommendation); clearInterval(iv); }
      } catch {}
    }, 3000);
    return () => { stopped = true; clearInterval(iv); };
  }, [attemptId]);

  // no early return — DEMO_STATE ensures it always renders

  const stats2 = [
    { label: "Total Questions", value: total, icon: "📋", color: "var(--accent)" },
    { label: "Correct", value: correct, icon: "✅", color: "var(--green)" },
    { label: "Wrong", value: wrong, icon: "❌", color: "var(--rose)" },
    { label: "Score", value: `${percentage}%`, icon: "🎯", color: "var(--cyan)" },
  ];

  return (
    <UserLayout>
      <div style={{ maxWidth: 680, margin: "0 auto", animation: "fadeUp .4s ease" }}>
        {/* Hero banner */}
        <div style={{ borderRadius: 24, padding: "36px 28px", marginBottom: 24, textAlign: "center", background: isPass ? "linear-gradient(135deg,rgba(45,217,118,.1),rgba(6,214,214,.05))" : "linear-gradient(135deg,rgba(249,79,123,.1),rgba(255,176,32,.05))", border: `1.5px solid ${isPass ? "rgba(45,217,118,.3)" : "rgba(249,79,123,.3)"}` }}>
          <div style={{ fontSize: 72, marginBottom: 10, animation: "float 2s ease-in-out infinite" }}>{isPass ? "🎉" : "📚"}</div>
          <h1 style={{ fontWeight: 900, fontSize: 28, color: "var(--text)", marginBottom: 8 }}>
            {isPass ? "Congratulations! You Passed!" : "Keep Practising!"}
          </h1>
          <p style={{ color: "var(--text2)", fontSize: 15 }}>{isPass ? "Great work – you scored above the cutoff." : "You're getting there. Review weak topics below."}</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }} className="ep-grid2">
          {stats2.map((s, i) => (
            <div key={i} className="ep-card" style={{ padding: 18, textAlign: "center", animationDelay: `${i * .06}s` }}>
              <div style={{ fontSize: 28, marginBottom: 6, animation: "float 3s ease-in-out infinite" }}>{s.icon}</div>
              <div style={{ fontWeight: 900, fontSize: 26, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "var(--text2)", fontWeight: 700, marginTop: 3, textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress arc */}
        <div className="ep-card" style={{ marginBottom: 18, padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontWeight: 700, fontSize: 14 }}>
            <span>Score Progress</span><span style={{ color: isPass ? "var(--green)" : "var(--rose)" }}>{percentage}%</span>
          </div>
          <div className="ep-prog" style={{ height: 10 }}>
            <div className="ep-prog-fill" style={{ width: `${percentage}%`, background: isPass ? "var(--g3)" : "var(--g2)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text2)", marginTop: 6 }}>
            <span>0%</span><span style={{ color: "var(--amber)", fontWeight: 700 }}>Cutoff: 40%</span><span>100%</span>
          </div>
        </div>

        {/* Weak topics */}
        {weakTopics.length > 0 && (
          <div className="ep-card" style={{ marginBottom: 18, padding: 22 }}>
            <div style={{ fontWeight: 800, marginBottom: 14, fontSize: 15 }}>⚠️ Weak Topics</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {weakTopics.map((topic, i) => <span key={i} className="ep-badge ep-badge-amber" style={{ fontSize: 13, padding: "5px 12px" }}>{topic}</span>)}
            </div>
          </div>
        )}

        {/* AI */}
        <div className="ep-card" style={{ marginBottom: 22, padding: 22, background: "linear-gradient(135deg,rgba(79,110,247,.06),rgba(6,214,214,.03))", border: "1.5px solid rgba(79,110,247,.2)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: "var(--g1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, animation: "float 3s ease-in-out infinite" }}>🤖</div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>AI Recommendation</div>
            {!aiText && <span className="ep-spinner" />}
          </div>
          <p style={{ color: "var(--text2)", fontSize: 14, lineHeight: 1.7 }}>{aiText || "Generating personalised AI recommendation…"}</p>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="ep-btn ep-btn-ghost" onClick={() => navigate(-1)}>← Back</button>
          <button className="ep-btn ep-btn-primary" onClick={() => navigate("/home")}>Try Again 🔄</button>
        </div>
      </div>
    </UserLayout>
  );
}

// ─── GroupExamList ─────────────────────────────────────────────────────────────
export function GroupExamList() {
  const { t } = useTranslation();
  const [groups, setGroups] = useState([]);
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const navigate = useNavigate();

  const loadMyGroups = async () => { const r = await api.get("/group-exam/my-groups"); setGroups(r.data); };
  useEffect(() => { loadMyGroups(); api.get("/exam-data/exams").then(r => setExams(r.data)); }, []);

  const loadSubjects = async (id) => { setExamId(id); setSubjectId(""); setTopicId(""); setTopics([]); const r = await api.get(`/exam-data/subjects/${id}`); setSubjects(r.data); };
  const loadTopics = async (id) => { setSubjectId(id); setTopicId(""); const r = await api.get(`/exam-data/topics/${id}`); setTopics(r.data); };
  const createGroup = async () => { if (!topicId) return toast("Select topic first", "error"); await api.post(`/group-exam/create?topicId=${topicId}`); loadMyGroups(); toast("Group created! 🎉"); };
  const joinGroup = async () => { if (!inviteCode.trim()) return toast("Enter invite code", "error"); toast("Joined group!", "success"); navigate(`/group-exams/1`); };

  return (
    <UserLayout activePage="/group-exams">
      <PageHeader title="Group Exams" desc="Create or join a group exam with friends" emoji="👥" />

      {/* Create */}
      <div className="ep-card" style={{ marginBottom: 18 }}>
        <div className="ep-card-hdr"><span style={{ fontWeight: 800 }}>➕ Create Group Exam</span></div>
        <div className="ep-card-body">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 14 }}>
            <div>
              <label className="ep-lbl">Exam</label>
              <select className="ep-input" value={examId} onChange={e => loadSubjects(e.target.value)}>
                <option value="">— Select Exam —</option>
                {exams.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </div>
            <div>
              <label className="ep-lbl">Subject</label>
              <select className="ep-input" value={subjectId} onChange={e => loadTopics(e.target.value)} disabled={!examId}>
                <option value="">— Select Subject —</option>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="ep-lbl">Topic</label>
              <select className="ep-input" value={topicId} onChange={e => setTopicId(e.target.value)} disabled={!subjectId}>
                <option value="">— Select Topic —</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          </div>
          <button className="ep-btn ep-btn-primary" onClick={createGroup}>👥 Create Group</button>
        </div>
      </div>

      {/* Join */}
      <div className="ep-card" style={{ marginBottom: 24 }}>
        <div className="ep-card-hdr"><span style={{ fontWeight: 800 }}>🔗 Join with Invite Code</span></div>
        <div className="ep-card-body" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input className="ep-input" placeholder="Enter invite code…" value={inviteCode} onChange={e => setInviteCode(e.target.value)} style={{ flex: 1, minWidth: 180 }} />
          <button className="ep-btn ep-btn-success" onClick={joinGroup}>🚀 Join Group</button>
        </div>
      </div>

      {/* Groups list */}
      <div className="ep-card">
        <div className="ep-card-hdr"><span style={{ fontWeight: 800 }}>My Groups <span className="ep-badge ep-badge-violet" style={{ marginLeft: 8 }}>{groups.length}</span></span></div>
        <div className="ep-card-body">
          {groups.length === 0 ? (
            <div className="ep-empty"><span className="ep-empty-icon">👥</span><h3>No groups yet</h3><p>Create or join a group above</p></div>
          ) : groups.map((g, i) => (
            <div key={g.id} className="ep-li" style={{ animationDelay: `${i * .05}s`, cursor: "pointer" }} onClick={() => navigate(`/group-exams/${g.id}`)}>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Group #{g.id} <span style={{ fontFamily: "monospace", fontSize: 13, color: "var(--accent)", marginLeft: 8 }}>{g.inviteCode}</span></div>
                <div style={{ fontSize: 12, color: "var(--text2)" }}>👤 {g.participants?.length || 0} participants</div>
              </div>
              <span className={`ep-badge ${g.started ? "ep-badge-rose" : "ep-badge-green"}`}>{g.started ? "Started" : "Waiting"}</span>
            </div>
          ))}
        </div>
      </div>
    </UserLayout>
  );
}

// ─── GroupLobby ────────────────────────────────────────────────────────────────
export function GroupLobby() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [count, setCount] = useState(0);
  const userId = 1;

  const loadLobby = useCallback(async () => {
    try {
      const res = await api.get(`/group-exam/${id}`);
      setGroup(res.data);
      setCount(res.data.participants?.length || 0);
      if (res.data.started) navigate(`/group-exams/${id}/start`, { replace: true });
    } catch {}
  }, [id]);

  useEffect(() => { loadLobby(); const iv = setInterval(loadLobby, 3000); return () => clearInterval(iv); }, [loadLobby]);

  if (!group) return <UserLayout><div className="ep-empty"><span className="ep-empty-icon ep-spin" style={{ fontSize: 48 }}>⚙️</span><h3>Loading lobby…</h3></div></UserLayout>;

  const isCreator = group.createdBy === userId;

  return (
    <UserLayout activePage="/group-exams">
      <div style={{ maxWidth: 560, margin: "0 auto", animation: "fadeUp .4s ease" }}>
        <PageHeader title="Group Lobby" emoji="👥" />
        <div className="ep-card" style={{ marginBottom: 18, padding: 28, textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 12, animation: "float 2s ease-in-out infinite" }}>👥</div>
          <div style={{ fontWeight: 900, fontSize: 22, marginBottom: 8 }}>Room Code</div>
          <div style={{ fontSize: 36, fontWeight: 900, fontFamily: "monospace", color: "var(--accent)", letterSpacing: 8, marginBottom: 16 }}>{group.inviteCode}</div>
          <div style={{ fontSize: 14, color: "var(--text2)", marginBottom: 6 }}>Share this code with friends</div>
        </div>

        <div className="ep-card" style={{ marginBottom: 18, padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontWeight: 700 }}>Participants Joined</div>
            <span style={{ fontWeight: 900, fontSize: 24, color: "var(--accent)", animation: "pulse 2s ease-in-out infinite" }}>{count}</span>
          </div>
          <div style={{ marginTop: 12 }}>
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, borderRadius: "50%", background: `hsl(${i * 60},70%,60%)`, color: "#fff", fontWeight: 800, fontSize: 14, marginRight: 6, animation: `fadeUp .3s ease ${i * .1}s both` }}>
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
        </div>

        {isCreator && !group.started && (
          <button className="ep-btn ep-btn-violet ep-btn-full" onClick={async () => { await api.post(`/group-exam/${id}/start`); toast("Exam started! 🚀"); }}>🚀 Start Exam</button>
        )}
        {!isCreator && (
          <div style={{ textAlign: "center", color: "var(--text2)", fontSize: 14, padding: 20, background: "var(--surf2)", borderRadius: 14, animation: "pulse 2s ease-in-out infinite" }}>
            ⏳ Waiting for host to start…
          </div>
        )}
      </div>
    </UserLayout>
  );
}

// ─── Leaderboard ───────────────────────────────────────────────────────────────
export function Leaderboard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try { const r = await api.get(`/group-exam/${id}/leaderboard`); setRows(r.data); setLoading(false); } catch { setLoading(false); }
  }, [id]);

  useEffect(() => { load(); const iv = setInterval(load, 3000); return () => clearInterval(iv); }, [load]);

  const deleteExam = async () => { toast("Exam deleted 🗑️", "info"); navigate("/group-exams"); };

  const rankIcons = ["🥇", "🥈", "🥉"];
  const podiumClass = ["ep-podium-1", "ep-podium-2", "ep-podium-3"];

  return (
    <UserLayout activePage="/group-exams">
      <PageHeader title="Leaderboard" emoji="🏆" action={<button className="ep-btn ep-btn-danger ep-btn-sm" onClick={deleteExam}>🗑️ Delete Exam</button>} />

      {loading ? (
        <div className="ep-empty"><span className="ep-empty-icon ep-spin">⚙️</span><h3>Loading…</h3></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {rows.length === 0 ? (
            <div className="ep-empty"><span className="ep-empty-icon">📭</span><h3>No results yet</h3><p>Results will appear as participants submit</p></div>
          ) : rows.map((p, i) => (
            <div key={p.userId} className={`ep-card ${i < 3 ? podiumClass[i] : ""}`} style={{ padding: "18px 22px", display: "flex", alignItems: "center", gap: 16, animation: `fadeUp .35s ease ${i * .06}s both` }}>
              <div style={{ fontSize: 32, width: 40, textAlign: "center" }}>{i < 3 ? rankIcons[i] : `#${i + 1}`}</div>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: `hsl(${i * 60},65%,55%)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 17, color: "#fff" }}>{p.username?.charAt(0).toUpperCase()}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 15 }}>{p.username}</div>
                <div style={{ fontSize: 12, color: "var(--text2)" }}>{p.score}/{p.attempted} correct · {p.timeTaken}s</div>
              </div>
              <span className={`ep-badge ${i === 0 ? "ep-badge-amber" : i === 1 ? "ep-badge-blue" : i === 2 ? "ep-badge-rose" : "ep-badge-cyan"}`} style={{ fontSize: 14, padding: "5px 14px", fontWeight: 900 }}>
                {Math.round((p.score / p.attempted) * 100)}%
              </span>
            </div>
          ))}
        </div>
      )}
    </UserLayout>
  );
}

// ─── RealExamsPage ─────────────────────────────────────────────────────────────
export function RealExamsPage() {
  const [exams, setExams] = useState([]);
  useEffect(() => { api.get("/user/exams").then(r => setExams(r.data)); }, []);
  return (
    <UserLayout activePage="/real-exams">
      <PageHeader title="Real Exams" desc="Attempt official exam simulations" emoji="🏆" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
        {exams.map((e, i) => <ExamCard key={e.id} exam={e} isRealExam index={i} />)}
      </div>
    </UserLayout>
  );
}

// ─── RealExamPreviewPage ───────────────────────────────────────────────────────
export function RealExamPreviewPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [duration, setDuration] = useState(1800);
  useEffect(() => { api.get(`/real-exam/preview?examId=${examId}`).then(r => setData(r.data)); }, [examId]);

  if (!data) return <UserLayout><div className="ep-empty"><span className="ep-empty-icon ep-spin">⚙️</span><h3>Loading…</h3></div></UserLayout>;

  const pct = Math.round((data.remainingQuestions / data.totalQuestions) * 100);
  return (
    <UserLayout activePage="/real-exams">
      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        <PageHeader title="Real Exam" desc="Configure your exam session" emoji="🏆" back={() => navigate(-1)} />
        <div className="ep-card" style={{ padding: 28 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div style={{ background: "var(--surf2)", borderRadius: 16, padding: 18, textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 6, animation: "float 3s ease-in-out infinite" }}>📦</div>
              <div style={{ fontWeight: 900, fontSize: 28, color: "var(--accent)" }}>{data.totalQuestions}</div>
              <div style={{ fontSize: 12, color: "var(--text2)", fontWeight: 700, textTransform: "uppercase" }}>Total Questions</div>
            </div>
            <div style={{ background: "var(--surf2)", borderRadius: 16, padding: 18, textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 6, animation: "float 3.5s ease-in-out infinite" }}>🎯</div>
              <div style={{ fontWeight: 900, fontSize: 28, color: "var(--green)" }}>{data.remainingQuestions}</div>
              <div style={{ fontSize: 12, color: "var(--text2)", fontWeight: 700, textTransform: "uppercase" }}>Remaining</div>
            </div>
          </div>

          <div style={{ marginBottom: 8, display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ fontWeight: 700 }}>Questions remaining</span>
            <span style={{ fontWeight: 700, color: "var(--green)" }}>{pct}%</span>
          </div>
          <div className="ep-prog" style={{ height: 8, marginBottom: 24 }}>
            <div className="ep-prog-fill" style={{ width: `${pct}%`, background: "var(--g3)" }} />
          </div>

          <div className="ep-fg">
            <label className="ep-lbl">Select Duration</label>
            <select className="ep-input" value={duration} onChange={e => setDuration(+e.target.value)}>
              <option value={1800}>⏱ 30 Minutes</option>
              <option value={2700}>⏱ 45 Minutes</option>
              <option value={3600}>⏱ 60 Minutes</option>
            </select>
          </div>

          <button className="ep-btn ep-btn-primary ep-btn-full" style={{ fontSize: 16, padding: "14px 24px" }}
            onClick={() => { toast("Starting exam…", "info"); navigate(`/real-exam/start/${examId}`, { state: { duration } }); }}>
            🚀 Start Exam
          </button>
        </div>
      </div>
    </UserLayout>
  );
}

// ─── RealExamRankingPage ───────────────────────────────────────────────────────
export function RealExamRankingPage() {
  const [exams, setExams] = useState([]);
  const [examId, setExamId] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => { api.get("/user/exams").then(r => setExams(r.data)); }, []);

  const search = async () => {
    if (!examId) return toast("Select exam first", "error");
    setLoading(true);
    const r = await api.get(`/real-exam/ranking?examId=${examId}`);
    setRows(r.data); setLoading(false);
  };
  const fmt = (s) => { if (!s && s !== 0) return "—"; return `${Math.floor(s / 60)}m ${s % 60}s`; };
  const rankIcons = ["🥇", "🥈", "🥉"];
  const podiumClass = ["ep-podium-1", "ep-podium-2", "ep-podium-3"];

  return (
    <UserLayout activePage="/real-exam-ranking">
      <PageHeader title="Exam Ranking" desc="See how you compare to others" emoji="🥇" />
      <div className="ep-card" style={{ marginBottom: 18 }}>
        <div className="ep-card-body" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <label className="ep-lbl">Select Exam</label>
            <select className="ep-input" value={examId} onChange={e => setExamId(e.target.value)}>
              <option value="">— Choose Exam —</option>
              {exams.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button className="ep-btn ep-btn-primary" onClick={search} disabled={loading}>
              {loading ? <span className="ep-spinner" /> : "🔍 View Ranking"}
            </button>
          </div>
        </div>
      </div>

      {rows.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {rows.map((r, i) => (
            <div key={r.rank} className={`ep-card ${i < 3 ? podiumClass[i] : ""}`} style={{ padding: "16px 22px", display: "flex", alignItems: "center", gap: 16, animation: `fadeUp .35s ease ${i * .06}s both` }}>
              <div style={{ fontSize: 28, width: 36, textAlign: "center" }}>{i < 3 ? rankIcons[i] : `#${i + 1}`}</div>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: `hsl(${i * 60},65%,55%)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: "#fff" }}>{r.userName?.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800 }}>{r.userName}</div>
                <div style={{ fontSize: 12, color: "var(--text2)" }}>{r.correct}/{r.total} correct · {fmt(r.timeTakenSeconds)}</div>
              </div>
              <span className={`ep-badge ${i === 0 ? "ep-badge-amber" : "ep-badge-cyan"}`} style={{ fontSize: 14, fontWeight: 900, padding: "5px 14px" }}>{r.scorePercent.toFixed(1)}%</span>
            </div>
          ))}
        </div>
      ) : !loading && examId && (
        <div className="ep-empty"><span className="ep-empty-icon">📭</span><h3>No ranking data</h3><p>Be the first to complete this exam!</p></div>
      )}
    </UserLayout>
  );
}

// ─── TestHeader ────────────────────────────────────────────────────────────────
export function TestHeader({ examName, duration, onTimeUp, violations = 0, maxViolations = 3 }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  useEffect(() => { setTimeLeft(duration); }, [duration]);
  useEffect(() => {
    if (timeLeft <= 0) { onTimeUp?.(); return; }
    const iv = setInterval(() => setTimeLeft(t => { if (t <= 1) { clearInterval(iv); onTimeUp?.(); return 0; } return t - 1; }), 1000);
    return () => clearInterval(iv);
  }, [timeLeft, onTimeUp]);

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");
  const isUrgent = timeLeft < 300;

  return (
    <div style={{ background: "var(--surf)", borderBottom: "1.5px solid var(--border)", padding: "0 22px", height: 60, display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(20px)" }}>
      <div style={{ flex: 1, fontWeight: 900, fontSize: 17 }}>{examName}</div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, background: isUrgent ? "rgba(249,79,123,.12)" : "var(--surf2)", border: `1.5px solid ${isUrgent ? "rgba(249,79,123,.4)" : "var(--border)"}`, borderRadius: 12, padding: "6px 16px", transition: "all .3s" }}>
        <span style={{ fontSize: 16 }}>{isUrgent ? "⏰" : "🕐"}</span>
        <span style={{ fontFamily: "monospace", fontWeight: 900, fontSize: 20, color: isUrgent ? "var(--rose)" : "var(--text)", animation: isUrgent ? "pulse 1s ease-in-out infinite" : "" }}>
          {mins}:{secs}
        </span>
      </div>

      <div style={{ background: "rgba(249,79,123,.1)", border: "1.5px solid rgba(249,79,123,.3)", borderRadius: 10, padding: "5px 12px", fontSize: 12, fontWeight: 700, color: "var(--rose)" }}>
        ⚠️ {violations}/{maxViolations} Violations
      </div>
    </div>
  );
}

// ─── QuestionPanel ─────────────────────────────────────────────────────────────
export function QuestionPanel({ question, index, answers, setAnswers }) {
  const startTimeRef = useRef(Date.now());
  const optionChangesRef = useRef(0);

  const save = (payload) => setAnswers(prev => ({ ...prev, [question.id]: payload }));

  const handleMcq = (opt) => {
    if (answers[question.id]) optionChangesRef.current++;
    save({ selected: opt });
  };
  const handleMulti = (opt) => {
    const ex = answers[question.id]?.selectedMultiple || [];
    save({ selectedMultiple: ex.includes(opt) ? ex.filter(x => x !== opt) : [...ex, opt] });
  };
  const handleNumeric = (val) => save({ selectedNumeric: Number(val) });
  useEffect(() => { startTimeRef.current = Date.now(); optionChangesRef.current = 0; }, [question.id]);

  const diffColor = { EASY: "var(--green)", MEDIUM: "var(--amber)", DIFFICULT: "var(--rose)" };

  return (
    <div className="ep-card" style={{ flex: 1, padding: 24, animation: "fadeUp .3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--g1)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 14, flexShrink: 0 }}>{index + 1}</div>
        <span className="ep-badge" style={{ background: diffColor[question.difficulty] + "22", color: diffColor[question.difficulty], border: `1px solid ${diffColor[question.difficulty]}44` }}>{question.difficulty}</span>
        <span className="ep-badge ep-badge-blue">{question.type}</span>
      </div>

      <p style={{ fontWeight: 700, fontSize: 16, color: "var(--text)", lineHeight: 1.6, marginBottom: 22 }}>Q{index + 1}. {question.question}</p>

      {question.type === "MCQ" && question.options?.map(opt => (
        <button key={opt} className={`ep-test-opt${answers[question.id]?.selected === opt ? " selected" : ""}`} onClick={() => handleMcq(opt)}>
          <span style={{ display: "inline-block", width: 28, height: 28, borderRadius: 7, background: answers[question.id]?.selected === opt ? "var(--accent)" : "var(--surf3)", color: answers[question.id]?.selected === opt ? "#fff" : "var(--text2)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 12, marginRight: 12, transition: "all .2s", flexShrink: 0 }}>
            {String.fromCharCode(65 + question.options.indexOf(opt))}
          </span>
          {opt}
        </button>
      ))}

      {question.type === "MULTI" && question.options?.map(opt => {
        const checked = answers[question.id]?.selectedMultiple?.includes(opt) || false;
        return (
          <button key={opt} className={`ep-test-opt${checked ? " selected" : ""}`} onClick={() => handleMulti(opt)}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 5, border: `2px solid ${checked ? "var(--accent)" : "var(--border)"}`, background: checked ? "var(--accent)" : "transparent", marginRight: 12, color: "#fff", fontSize: 12, transition: "all .2s", flexShrink: 0 }}>
              {checked ? "✓" : ""}
            </span>
            {opt}
          </button>
        );
      })}

      {question.type === "NAQ" && (
        <div>
          <label className="ep-lbl">Enter Numeric Answer</label>
          <input type="number" step="any" className="ep-input" value={answers[question.id]?.selectedNumeric || ""} onChange={e => handleNumeric(e.target.value)} placeholder="Type your numeric answer here…" style={{ fontSize: 18, fontWeight: 700, textAlign: "center" }} />
        </div>
      )}
    </div>
  );
}

// ─── QuestionPalette ───────────────────────────────────────────────────────────
export function QuestionPalette({ questions = [], currentQ = 0, setCurrentQ, answers = {}, review = new Set() }) {
  const getStatus = (i) => {
    const hasAns = answers[questions[i]?.id] !== undefined;
    const isReview = review?.has?.(i);
    if (isReview && hasAns) return "review-answered";
    if (isReview) return "review";
    if (hasAns) return "answered";
    return "";
  };

  const legend = [
    { color: "var(--green)", label: "Answered" },
    { color: "var(--amber)", label: "Marked for Review" },
    { color: "var(--violet)", label: "Review + Answered" },
    { color: "var(--text2)", label: "Not Attempted" },
  ];

  return (
    <div className="ep-card" style={{ width: 240, padding: 16, flexShrink: 0, overflowY: "auto" }}>
      <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 14 }}>Question Palette</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 6, marginBottom: 16 }}>
        {questions.map((_, i) => (
          <button key={i} className={`ep-palette-btn ${getStatus(i)}${currentQ === i ? " active" : ""}`} onClick={() => setCurrentQ(i)}>
            {i + 1}
          </button>
        ))}
      </div>

      <div style={{ borderTop: "1.5px solid var(--border)", paddingTop: 12 }}>
        {legend.map((l, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, fontSize: 11 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color, flexShrink: 0 }} />
            <span style={{ color: "var(--text2)" }}>{l.label}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, padding: "10px 12px", background: "var(--surf2)", borderRadius: 10, fontSize: 12, color: "var(--text2)" }}>
        ✅ {Object.keys(answers).length}/{questions.length} answered
      </div>
    </div>
  );
}

// ─── FooterControls ────────────────────────────────────────────────────────────
export function FooterControls({ currentQ, total, setCurrentQ, review, setReview, onSubmit }) {
  const markReview = () => {
    setReview(prev => new Set([...prev, currentQ]));
    if (currentQ < total - 1) setCurrentQ(currentQ + 1);
  };

  return (
    <div style={{ background: "var(--surf)", borderTop: "1.5px solid var(--border)", padding: "12px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
      <button className="ep-btn ep-btn-ghost" disabled={currentQ === 0} onClick={() => setCurrentQ(currentQ - 1)}>← Previous</button>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="ep-btn ep-btn-warn" onClick={markReview}>🔖 Mark for Review</button>
        <button className="ep-btn ep-btn-ghost" onClick={() => setCurrentQ(currentQ === total - 1 ? 0 : currentQ + 1)}>Clear Response</button>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="ep-btn ep-btn-ghost" disabled={currentQ === total - 1} onClick={() => setCurrentQ(currentQ + 1)}>Next →</button>
        <button className="ep-btn ep-btn-danger" onClick={onSubmit}>🏁 Submit Test</button>
      </div>
    </div>
  );
}

// ─── ScratchPad ────────────────────────────────────────────────────────────────
export function ScratchPad() {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [tool, setTool] = useState("pen");
  const [color, setColor] = useState("#4f6ef7");
  const [collapsed, setCollapsed] = useState(false);

  const pos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: (e.touches ? e.touches[0].clientX : e.clientX) - r.left, y: (e.touches ? e.touches[0].clientY : e.clientY) - r.top };
  };
  const startDraw = (e) => { setDrawing(true); draw(e); };
  const endDraw = () => { setDrawing(false); canvasRef.current.getContext("2d").beginPath(); };
  const draw = (e) => {
    if (!drawing) return;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = pos(e);
    ctx.lineWidth = tool === "eraser" ? 20 : 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = tool === "eraser" ? (document.documentElement.classList.contains("dark") ? "#080c14" : "#f4f7ff") : color;
    ctx.lineTo(x, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y);
  };
  const clear = () => { const ctx = canvasRef.current.getContext("2d"); ctx.clearRect(0, 0, 300, 380); };

  if (collapsed) return (
    <button className="ep-btn ep-btn-ghost ep-btn-sm" style={{ alignSelf: "flex-start" }} onClick={() => setCollapsed(false)}>✏️ Scratch</button>
  );

  const colors = ["#4f6ef7", "#f94f7b", "#2dd976", "#ffb020", "#a855f7", "#06d6d6"];

  return (
    <div className="ep-card" style={{ width: 220, padding: 14, flexShrink: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontWeight: 800, fontSize: 13 }}>✏️ Scratch Pad</span>
        <button className="ep-btn ep-btn-ghost ep-btn-sm" style={{ padding: "3px 8px" }} onClick={() => setCollapsed(true)}>−</button>
      </div>

      <div style={{ display: "flex", gap: 5, marginBottom: 8, flexWrap: "wrap" }}>
        <button className={`ep-scratch-tool${tool === "pen" ? " active" : ""}`} onClick={() => setTool("pen")}>✏️</button>
        <button className={`ep-scratch-tool${tool === "eraser" ? " active" : ""}`} onClick={() => setTool("eraser")}>🧹</button>
        <button className="ep-scratch-tool" onClick={clear}>🗑️</button>
        {colors.map(c => (
          <div key={c} onClick={() => { setTool("pen"); setColor(c); }} style={{ width: 22, height: 22, borderRadius: 6, background: c, cursor: "pointer", border: color === c && tool === "pen" ? "2px solid white" : "2px solid transparent", transition: "transform .15s", transform: color === c && tool === "pen" ? "scale(1.2)" : "" }} />
        ))}
      </div>

      <canvas ref={canvasRef} width={190} height={300} style={{ border: "1.5px solid var(--border)", borderRadius: 10, cursor: "crosshair", display: "block", background: "var(--surf2)" }}
        onMouseDown={startDraw} onMouseUp={endDraw} onMouseMove={draw} onMouseLeave={endDraw}
        onTouchStart={startDraw} onTouchEnd={endDraw} onTouchMove={draw}
      />
    </div>
  );
}

// ─── MockTestPage ──────────────────────────────────────────────────────────────
export function MockTestPage({ mode = "SOLO", groupExamId = null }) {
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [examName, setExamName] = useState("Mock Test");
  const [duration, setDuration] = useState(0);
  const [review, setReview] = useState(new Set());
  const [violations, setViolations] = useState(0);
  const submitted = useRef(false);
  const navigate = useNavigate();
  const { topicId, examId } = useParams();
  const { dark } = useContext(ThemeCtx);

  const handleSubmit = async () => {
    if (submitted.current) return;
    submitted.current = true;
    toast("Test submitted! 🎉");
    // calculate results
    let correct = 0, wrong = 0;
    questions.forEach(q => {
      const a = answers[q.id];
      if (a?.selected === q.correctOption) correct++;
      else if (a) wrong++;
    });
    const total = questions.length;
    navigate("/result", { state: { total, correct, wrong, weakTopics: ["Algebra"], aiRecommendation: "Keep practising! Focus on weak areas.", attemptId: 1 } });
  };

  useEffect(() => {
    api.get(`/user/questions?topicId=${topicId || 1}`).then(r => { setQuestions(r.data); setDuration(r.data.length * 60); });
  }, [topicId]);

  if (!questions.length) return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
      <div style={{ textAlign: "center" }}><div style={{ fontSize: 64, animation: "spin 1s linear infinite" }}>⚙️</div><p style={{ color: "var(--text2)", marginTop: 16, fontWeight: 700 }}>Loading Questions…</p></div>
    </div>
  );

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <TestHeader examName={examName} duration={duration} onTimeUp={handleSubmit} violations={violations} maxViolations={3} />
      <div style={{ flex: 1, display: "flex", gap: 14, padding: "14px 18px", overflow: "hidden" }}>
        <QuestionPanel question={questions[currentQ]} index={currentQ} answers={answers} setAnswers={setAnswers} />
        <ScratchPad />
        <QuestionPalette questions={questions} currentQ={currentQ} setCurrentQ={setCurrentQ} answers={answers} review={review} />
      </div>
      <FooterControls currentQ={currentQ} total={questions.length} setCurrentQ={setCurrentQ} review={review} setReview={setReview} onSubmit={handleSubmit} />
      <ToastProvider />
    </div>
  );
}

// ─── LandingPage ───────────────────────────────────────────────────────────────
const SLIDES = [
  { emoji: "🚀", title: "Master Every Exam", highlight: "AI-Powered Learning", desc: "Practice thousands of questions with real-time intelligent feedback and personalised recommendations.", features: ["🤖 AI Question Analysis", "📊 Real-time Progress", "🎯 Smart Recommendations", "📱 Mobile Friendly"] },
  { emoji: "📊", title: "Track Your Progress", highlight: "Real-time Analytics", desc: "See exactly where you stand with topic-wise analysis, score distribution and improvement trends.", features: ["📈 Score Over Time", "🗂️ Topic Heatmaps", "🏆 Leaderboards", "🔔 Study Reminders"] },
  { emoji: "👥", title: "Compete & Win", highlight: "Group Exam Mode", desc: "Challenge your friends with live group exams, compete on leaderboards and improve together.", features: ["👥 Live Group Exams", "🏅 Real-time Leaderboard", "📢 Invite Friends", "🎖️ Badge System"] },
];

export function LandingPage() {
  const { dark, toggle } = useContext(ThemeCtx);
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);

  useEffect(() => { injectStyles(dark); }, [dark]);
  useEffect(() => { const iv = setInterval(() => setIdx(i => (i + 1) % SLIDES.length), 5000); return () => clearInterval(iv); }, []);

  const slide = SLIDES[idx];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "'Plus Jakarta Sans',sans-serif", color: "var(--text)" }}>
      {/* Navbar */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 40px", height: 68, borderBottom: "1.5px solid var(--border)", background: "var(--surf)", backdropFilter: "blur(20px)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: "var(--g1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, animation: "float 3s ease-in-out infinite" }}>🎓</div>
          <span style={{ fontWeight: 900, fontSize: 20 }}>Exam<span style={{ color: "var(--accent)" }}>Prep</span></span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={toggle} style={{ fontSize: 17 }}>{dark ? "☀️" : "🌙"}</button>
          <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => navigate("/login")}>Login</button>
          <button className="ep-btn ep-btn-primary ep-btn-sm" onClick={() => navigate("/register")}>Register Free 🚀</button>
        </div>
      </header>

      {/* Hero */}
      <main style={{ maxWidth: 900, margin: "0 auto", padding: "60px 24px 40px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(79,110,247,.12)", border: "1.5px solid rgba(79,110,247,.3)", borderRadius: 20, padding: "6px 16px", fontSize: 13, fontWeight: 700, color: "var(--accent)", marginBottom: 24 }}>
          ✨ New: AI Question Generator is live!
        </div>

        <div key={idx} style={{ animation: "fadeUp .5s ease" }}>
          <div style={{ fontSize: 80, marginBottom: 16, animation: "float 3s ease-in-out infinite" }}>{slide.emoji}</div>
          <h1 style={{ fontSize: "clamp(32px,6vw,58px)", fontWeight: 900, lineHeight: 1.1, marginBottom: 12 }}>{slide.title}</h1>
          <p className="ep-grad-text" style={{ fontSize: "clamp(20px,4vw,32px)", fontWeight: 800, marginBottom: 18 }}>{slide.highlight}</p>
          <p style={{ fontSize: 17, color: "var(--text2)", maxWidth: 600, margin: "0 auto 36px", lineHeight: 1.7 }}>{slide.desc}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 40 }}>
            {slide.features.map((f, i) => (
              <div key={i} className="ep-feature-card" style={{ animationDelay: `${i * .07}s` }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slide dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 36 }}>
          {SLIDES.map((_, i) => (
            <div key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 24 : 8, height: 8, borderRadius: 4, background: i === idx ? "var(--accent)" : "var(--border)", cursor: "pointer", transition: "all .3s" }} />
          ))}
        </div>

        <button className="ep-btn ep-btn-primary" style={{ fontSize: 17, padding: "16px 40px", borderRadius: 16 }} onClick={() => navigate("/login")}>
          Start Practising Free 🚀
        </button>
      </main>

      {/* Stats row */}
      <div style={{ maxWidth: 700, margin: "0 auto 60px", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {[["50K+", "Questions", "var(--accent)"], ["10K+", "Students", "var(--green)"], ["95%", "Pass Rate", "var(--amber)"]].map(([val, lbl, c], i) => (
          <div key={i} className="ep-card" style={{ textAlign: "center", padding: "22px 16px", animation: `fadeUp .5s ease ${i * .1}s both` }}>
            <div style={{ fontWeight: 900, fontSize: 30, color: c }}>{val}</div>
            <div style={{ fontSize: 13, color: "var(--text2)", fontWeight: 600 }}>{lbl}</div>
          </div>
        ))}
      </div>

      <footer style={{ textAlign: "center", padding: "20px 24px", borderTop: "1.5px solid var(--border)", fontSize: 13, color: "var(--text2)" }}>
        © 2025 ExamPrep. All rights reserved.
      </footer>
      <ToastProvider />
    </div>
  );
}

// ─── Auth background particles (purely decorative) ────────────────────────────
function AuthParticles() {
  const shapes = [
    { emoji: "📚", top: "8%",  left: "6%",  size: 32, delay: "0s",   dur: "4s"  },
    { emoji: "🎯", top: "15%", left: "88%", size: 28, delay: "0.5s", dur: "5s"  },
    { emoji: "✏️", top: "72%", left: "4%",  size: 30, delay: "1s",   dur: "4.5s"},
    { emoji: "🏆", top: "80%", left: "90%", size: 34, delay: "1.5s", dur: "3.8s"},
    { emoji: "🔥", top: "42%", left: "2%",  size: 24, delay: "0.8s", dur: "5.5s"},
    { emoji: "⭐", top: "35%", left: "93%", size: 26, delay: "0.3s", dur: "4.2s"},
    { emoji: "🧠", top: "60%", left: "92%", size: 30, delay: "1.8s", dur: "3.5s"},
    { emoji: "📊", top: "88%", left: "50%", size: 28, delay: "0.7s", dur: "5s"  },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {shapes.map((s, i) => (
        <div key={i} style={{
          position: "absolute", top: s.top, left: s.left,
          fontSize: s.size, opacity: 0.18,
          animation: `float ${s.dur} ease-in-out ${s.delay} infinite`,
          userSelect: "none",
        }}>{s.emoji}</div>
      ))}
      {/* Gradient orbs */}
      <div style={{ position: "absolute", top: "-10%", left: "-10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(79,110,247,.18) 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", bottom: "-10%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(6,214,214,.12) 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", top: "40%", right: "20%", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,.1) 0%, transparent 70%)" }} />
    </div>
  );
}

// ─── AuthLayout (shared wrapper for login / register) ─────────────────────────
function AuthLayout({ children }) {
  const { dark, toggle } = useContext(ThemeCtx);
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      <AuthParticles />

      {/* Minimal navbar */}
      <header style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 28px" }}>
        <div onClick={() => navigate("/landing")} style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer" }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--g1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, animation: "float 3s ease-in-out infinite" }}>🎓</div>
          <span style={{ fontWeight: 900, fontSize: 18 }}>Exam<span style={{ color: "var(--accent)" }}>Prep</span></span>
        </div>
        <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={toggle} style={{ fontSize: 17, padding: "7px 11px" }}>{dark ? "☀️" : "🌙"}</button>
      </header>

      {/* Center card */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 20px", position: "relative", zIndex: 10 }}>
        {children}
      </div>
    </div>
  );
}

// ─── Login ─────────────────────────────────────────────────────────────────────
export function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [shake, setShake] = useState(false);
  const [focused, setFocused] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("userId", res.data.id);
      toast("Welcome back! 🎉");
      navigate(res.data.role === "ADMIN" ? "/admin" : "/home");
    } catch {
      setShake(true);
      toast(t("auth.invalidLogin"), "error");
      setTimeout(() => setShake(false), 600);
    }
    setLoading(false);
  };

  // demo quick login
  const demoLogin = () => {
    toast("Demo login! Redirecting… 🚀");
    setTimeout(() => navigate("/home"), 800);
  };

  return (
    <AuthLayout>
      <div style={{
        width: "100%", maxWidth: 440,
        animation: shake ? "shake .5s ease" : "fadeUp .5s cubic-bezier(.34,1.56,.64,1)",
      }}>
        <style>{`
          @keyframes shake {
            0%,100%{transform:translateX(0)}
            20%{transform:translateX(-10px)}
            40%{transform:translateX(10px)}
            60%{transform:translateX(-8px)}
            80%{transform:translateX(8px)}
          }
        `}</style>

        {/* Card */}
        <div className="ep-card" style={{ padding: "40px 36px", backdropFilter: "blur(20px)" }}>

          {/* Icon */}
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ width: 68, height: 68, borderRadius: 20, background: "var(--g1)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 32, marginBottom: 14, boxShadow: "0 8px 28px rgba(79,110,247,.4)", animation: "float 3s ease-in-out infinite" }}>🔐</div>
            <h2 style={{ fontWeight: 900, fontSize: 26, color: "var(--text)", letterSpacing: -.5, marginBottom: 6 }}>{t("auth.loginTitle")}</h2>
            <p style={{ fontSize: 13, color: "var(--text2)" }}>Sign in to continue your exam journey</p>
          </div>

          {/* Demo banner */}
          <div onClick={demoLogin} style={{ background: "linear-gradient(135deg,rgba(79,110,247,.1),rgba(6,214,214,.08))", border: "1.5px dashed rgba(79,110,247,.4)", borderRadius: 12, padding: "10px 14px", marginBottom: 22, cursor: "pointer", display: "flex", alignItems: "center", gap: 10, transition: "all .2s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(79,110,247,.4)"}
          >
            <span style={{ fontSize: 20 }}>⚡</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent)" }}>Quick Demo Login</div>
              <div style={{ fontSize: 11, color: "var(--text2)" }}>Click to skip and explore the app</div>
            </div>
            <span style={{ marginLeft: "auto", color: "var(--accent)", fontWeight: 700 }}>→</span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>

            {/* Email */}
            <div className="ep-fg">
              <label className="ep-lbl">{t("auth.email")}</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, transition: "color .2s", color: focused === "email" ? "var(--accent)" : "var(--text2)" }}>📧</span>
                <input
                  type="email" name="email" value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")} onBlur={() => setFocused("")}
                  className="ep-input" required
                  placeholder="you@example.com"
                  style={{ paddingLeft: 42, transition: "all .2s" }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="ep-fg">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                <label className="ep-lbl" style={{ margin: 0 }}>{t("auth.password")}</label>
                <button type="button" onClick={() => toast("Reset link sent to your email 📧", "info")} style={{ fontSize: 11, color: "var(--accent)", background: "none", border: "none", cursor: "pointer", fontWeight: 700, fontFamily: "inherit" }}>{t("auth.forgotPassword")}</button>
              </div>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: focused === "password" ? "var(--accent)" : "var(--text2)" }}>🔒</span>
                <input
                  type={showPass ? "text" : "password"} name="password" value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocused("password")} onBlur={() => setFocused("")}
                  className="ep-input" required
                  placeholder="Enter your password"
                  style={{ paddingLeft: 42, paddingRight: 42 }}
                />
                <button type="button" onClick={() => setShowPass(s => !s)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "var(--text2)" }}>
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="ep-btn ep-btn-primary ep-btn-full" disabled={loading} style={{ fontSize: 15, padding: "13px 24px", borderRadius: 14, marginTop: 4 }}>
              {loading ? <><span className="ep-spinner" /> Signing in…</> : "🚀 Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "22px 0" }}>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            <span style={{ fontSize: 12, color: "var(--text2)", fontWeight: 600 }}>or continue with</span>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          </div>

          {/* Social stubs */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 22 }}>
            {[["🌐", "Google"], ["📘", "Facebook"]].map(([icon, name]) => (
              <button key={name} className="ep-btn ep-btn-ghost" onClick={() => toast(`${name} login coming soon`, "info")} style={{ fontSize: 13, gap: 8 }}>
                <span style={{ fontSize: 18 }}>{icon}</span>{name}
              </button>
            ))}
          </div>

          <p style={{ textAlign: "center", fontSize: 13, color: "var(--text2)" }}>
            {t("auth.noAccount")}{" "}
            <a href="/register" onClick={e => { e.preventDefault(); navigate("/register"); }} style={{ color: "var(--accent)", fontWeight: 700, textDecoration: "none" }}>
              {t("common.register")} →
            </a>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}

// ─── Registration ──────────────────────────────────────────────────────────────
export function Registration() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [strength, setStrength] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (fieldError === name) setFieldError("");
    if (name === "password") {
      let s = 0;
      if (value.length >= 6) s++;
      if (/[A-Z]/.test(value)) s++;
      if (/[0-9]/.test(value)) s++;
      if (/[^A-Za-z0-9]/.test(value)) s++;
      setStrength(s);
    }
  };

  const goToStep2 = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    if (!name) { setFieldError("name"); toast("Please enter your full name", "error"); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError("email"); toast("Please enter a valid email", "error"); return; }
    if (!phone || phone.length < 7) { setFieldError("phone"); toast("Please enter a valid phone number", "error"); return; }
    setFieldError("");
    setStep(2);
  };

  const handleSubmit = async () => {
    if (!formData.password || formData.password.length < 6) {
      toast("Password must be at least 6 characters", "error");
      setFieldError("password");
      return;
    }
    setLoading(true);
    try {
      await api.post("/auth/register", formData);
      toast(t("auth.registerSuccess"));
      setTimeout(() => navigate("/login"), 900);
    } catch {
      toast(t("auth.registerFail"), "error");
    }
    setLoading(false);
  };

  const strengthColors = ["var(--border)", "var(--rose)", "var(--amber)", "var(--cyan)", "var(--green)"];
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong 💪"];

  const iStyle = (name) => ({
    paddingLeft: 42,
    paddingRight: name === "password" ? 42 : 14,
    transition: "all .2s",
    ...(fieldError === name
      ? { borderColor: "var(--rose)", boxShadow: "0 0 0 3px rgba(249,79,123,.15)" }
      : focused === name
        ? { borderColor: "var(--accent)", boxShadow: "0 0 0 3px rgba(79,110,247,.15)" }
        : {}),
  });

  const iconColor = (name) => fieldError === name ? "var(--rose)" : focused === name ? "var(--accent)" : "var(--text2)";

  return (
    <AuthLayout>
      <div style={{ width: "100%", maxWidth: 460, animation: "fadeUp .5s cubic-bezier(.34,1.56,.64,1)" }}>
        <div className="ep-card" style={{ padding: "36px 36px 32px" }}>

          {/* Icon + title */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ width: 68, height: 68, borderRadius: 20, background: "var(--g4)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 32, marginBottom: 12, boxShadow: "0 8px 28px rgba(168,85,247,.4)", animation: "float 3s ease-in-out infinite" }}>✨</div>
            <h2 style={{ fontWeight: 900, fontSize: 25, color: "var(--text)", letterSpacing: -.5, marginBottom: 4 }}>{t("auth.registerTitle")}</h2>
            <p style={{ fontSize: 13, color: "var(--text2)" }}>Join thousands of students preparing smarter</p>
          </div>

          {/* Step indicator */}
          <div style={{ display: "flex", alignItems: "center", marginBottom: 28 }}>
            {[1, 2].map((s) => (
              <React.Fragment key={s}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: step >= s ? "var(--g1)" : "var(--surf2)",
                    border: `2px solid ${step >= s ? "transparent" : "var(--border)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14, fontWeight: 800,
                    color: step >= s ? "#fff" : "var(--text2)",
                    transition: "all .35s cubic-bezier(.34,1.56,.64,1)",
                    boxShadow: step >= s ? "0 4px 14px rgba(79,110,247,.4)" : "none",
                  }}>
                    {step > s ? "✓" : s}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: step >= s ? "var(--accent)" : "var(--text2)", textTransform: "uppercase", letterSpacing: .5 }}>
                    {s === 1 ? "Profile" : "Security"}
                  </span>
                </div>
                {s === 1 && (
                  <div style={{ flex: 1, height: 3, background: step >= 2 ? "var(--g1)" : "var(--border)", margin: "0 10px 18px", transition: "background .4s ease", borderRadius: 3 }} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* ── STEP 1: Profile ── */}
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, animation: "fadeUp .35s ease" }}>

              {/* Name */}
              <div>
                <label className="ep-lbl">{t("auth.name")}</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: iconColor("name") }}>👤</span>
                  <input
                    type="text" name="name" value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocused("name")} onBlur={() => setFocused("")}
                    className="ep-input" placeholder="Rahul Sharma"
                    style={iStyle("name")}
                    onKeyDown={e => e.key === "Enter" && goToStep2()}
                  />
                </div>
                {fieldError === "name" && <div style={{ fontSize: 11, color: "var(--rose)", marginTop: 5, fontWeight: 600 }}>⚠ Please enter your full name</div>}
              </div>

              {/* Email */}
              <div>
                <label className="ep-lbl">{t("auth.email")}</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: iconColor("email") }}>📧</span>
                  <input
                    type="text" name="email" value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocused("email")} onBlur={() => setFocused("")}
                    className="ep-input" placeholder="you@example.com"
                    style={iStyle("email")}
                    onKeyDown={e => e.key === "Enter" && goToStep2()}
                  />
                </div>
                {fieldError === "email" && <div style={{ fontSize: 11, color: "var(--rose)", marginTop: 5, fontWeight: 600 }}>⚠ Please enter a valid email</div>}
              </div>

              {/* Phone */}
              <div>
                <label className="ep-lbl">{t("auth.phone")}</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: iconColor("phone") }}>📱</span>
                  <input
                    type="text" name="phone" value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocused("phone")} onBlur={() => setFocused("")}
                    className="ep-input" placeholder="+91 98765 43210"
                    style={iStyle("phone")}
                    onKeyDown={e => e.key === "Enter" && goToStep2()}
                  />
                </div>
                {fieldError === "phone" && <div style={{ fontSize: 11, color: "var(--rose)", marginTop: 5, fontWeight: 600 }}>⚠ Please enter a valid phone number</div>}
              </div>

              {/* Continue button — plain button, no form/submit */}
              <button
                type="button"
                className="ep-btn ep-btn-primary ep-btn-full"
                onClick={goToStep2}
                style={{ fontSize: 15, padding: "13px 24px", borderRadius: 14, marginTop: 4 }}
              >
                Continue →
              </button>
            </div>
          )}

          {/* ── STEP 2: Security ── */}
          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, animation: "fadeUp .35s ease" }}>

              {/* Password strength label */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                  <label className="ep-lbl" style={{ margin: 0 }}>{t("auth.password")}</label>
                  {formData.password && (
                    <span style={{ fontSize: 11, fontWeight: 700, color: strengthColors[strength] }}>{strengthLabels[strength]}</span>
                  )}
                </div>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: iconColor("password") }}>🔒</span>
                  <input
                    type={showPass ? "text" : "password"} name="password" value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setFocused("password")} onBlur={() => setFocused("")}
                    className="ep-input" placeholder="Create a strong password"
                    style={iStyle("password")}
                    onKeyDown={e => e.key === "Enter" && handleSubmit()}
                  />
                  <button
                    type="button" onClick={() => setShowPass(s => !s)}
                    style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "var(--text2)" }}
                  >{showPass ? "🙈" : "👁️"}</button>
                </div>
                {fieldError === "password" && <div style={{ fontSize: 11, color: "var(--rose)", marginTop: 5, fontWeight: 600 }}>⚠ Password must be at least 6 characters</div>}
                {/* Strength bar */}
                {formData.password && (
                  <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                    {[1,2,3,4].map(i => (
                      <div key={i} style={{ flex: 1, height: 4, borderRadius: 4, background: strength >= i ? strengthColors[strength] : "var(--border)", transition: "background .3s" }} />
                    ))}
                  </div>
                )}
              </div>

              {/* Benefits box */}
              <div style={{ background: "var(--surf2)", border: "1.5px solid var(--border)", borderRadius: 14, padding: "14px 16px" }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "var(--text2)", marginBottom: 10, textTransform: "uppercase", letterSpacing: .5 }}>What you get 🎁</div>
                {[["🤖","AI-powered study recommendations"],["📊","Detailed progress analytics"],["👥","Live group exam challenges"],["🏆","Exam rankings & leaderboards"]].map(([icon, text]) => (
                  <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 16 }}>{icon}</span>
                    <span style={{ fontSize: 12, color: "var(--text2)" }}>{text}</span>
                    <span style={{ marginLeft: "auto", color: "var(--green)", fontSize: 14 }}>✓</span>
                  </div>
                ))}
              </div>

              {/* Back + Submit */}
              <div style={{ display: "flex", gap: 10 }}>
                <button type="button" className="ep-btn ep-btn-ghost" onClick={() => setStep(1)} style={{ flex: 1 }}>← Back</button>
                <button
                  type="button"
                  className="ep-btn ep-btn-primary"
                  onClick={handleSubmit}
                  disabled={loading}
                  style={{ flex: 2, fontSize: 15, borderRadius: 14 }}
                >
                  {loading ? <><span className="ep-spinner" /> Creating…</> : "✨ Create Account"}
                </button>
              </div>
            </div>
          )}

          <p style={{ textAlign: "center", fontSize: 13, color: "var(--text2)", marginTop: 20 }}>
            {t("auth.haveAccount")}{" "}
            <a href="/login" onClick={e => { e.preventDefault(); navigate("/login"); }} style={{ color: "var(--accent)", fontWeight: 700, textDecoration: "none" }}>
              {t("common.login")} →
            </a>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}


// ─── Shared PageHeader ─────────────────────────────────────────────────────────
function PageHeader({ title, desc, emoji, action, back }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, gap: 16, flexWrap: "wrap" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {back && <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={back} style={{ padding: "7px 12px" }}>←</button>}
        {emoji && <span style={{ fontSize: 28, animation: "float 3s ease-in-out infinite" }}>{emoji}</span>}
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: "var(--text)", letterSpacing: -.5 }}>{title}</h2>
          {desc && <p style={{ fontSize: 13, color: "var(--text2)", marginTop: 3 }}>{desc}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

// ─── RouterView — renders the right page based on current route ───────────────
function RouterView() {
  const { route, navigate } = useContext(RouterCtx);
  const path = route.path;

  // Map route paths → components
  if (path === "/landing")                    return <LandingPage />;
  if (path === "/login")                      return <Login />;
  if (path === "/register")                   return <Registration />;
  if (path === "/overview")                   return <OverviewPage />;
  if (path === "/exams")                      return <ExamsPage />;
  if (path === "/home")                       return <Home />;
  if (path === "/progress")                   return <ProgressPage />;
  if (path === "/history")                    return <HistoryPage />;
  if (path === "/result")                     return <Result />;
  if (path === "/group-exams")                return <GroupExamList />;
  if (path === "/group-exams/:id")            return <GroupLobby />;
  if (path === "/group-exams/:id/leaderboard")return <Leaderboard />;
  if (path === "/group-exams/:id/start")      return <MockTestPage mode="GROUP" groupExamId={route.params.id} />;
  if (path === "/real-exams")                 return <RealExamsPage />;
  if (path === "/real-exam/:examId")          return <RealExamPreviewPage />;
  if (path === "/real-exam/start/:examId")    return <MockTestPage mode="REAL" />;
  if (path === "/real-exam-ranking")          return <RealExamRankingPage />;
  if (path === "/exam/:examId")               return <ExamPage />;
  if (path === "/subject/:examId")            return <SubjectPage />;
  if (path === "/topic/:subjectId")           return <TopicPage />;
  if (path === "/test/:topicId")              return <MockTestPage mode="SOLO" />;
  if (path === "/assignments")                return (
    <UserLayout activePage="/assignments">
      <PageHeader title="Assignments" emoji="📘" />
      <div className="ep-empty"><span className="ep-empty-icon">📘</span><h3>No assignments yet</h3><p>Your teacher hasn't assigned anything yet</p></div>
    </UserLayout>
  );
  // fallback
  return <Home />;
}

// ─── Root Demo ─────────────────────────────────────────────────────────────────
export default function UserUIDemo() {
  const [dark, setDark] = useState(true);
  useEffect(() => { injectStyles(dark); }, [dark]);

  return (
    <ThemeCtx.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
      <RouterProvider>
        <DemoShell dark={dark} setDark={setDark} />
      </RouterProvider>
    </ThemeCtx.Provider>
  );
}

function DemoShell({ dark, setDark }) {
  const { route, navigate } = useContext(RouterCtx);

  const quickNav = [
    { path: "/home",             label: "📊 Overview" },
    { path: "/exams",            label: "📋 Exams" },
    { path: "/progress",         label: "📈 Progress" },
    { path: "/history",          label: "🕐 History" },
    { path: "/real-exams",       label: "🏆 Real Exams" },
    { path: "/group-exams",      label: "👥 Groups" },
    { path: "/real-exam-ranking",label: "🥇 Ranking" },
    { path: "/login",            label: "🔐 Login" },
    { path: "/register",         label: "✨ Register" },
    { path: "/landing",          label: "🏠 Landing" },
  ];

  // Breadcrumb label for current route
  const breadcrumbMap = {
    "/login": "Login",
    "/register": "Register",
    "/landing": "Landing",
    "/home": "Dashboard Overview",
    "/overview": "Dashboard Overview",
    "/exams": "All Exams",
    "/exam/:examId": "Exam → Subjects",
    "/home": "Home",
    "/exam/:examId": "Exam → Subjects",
    "/subject/:examId": "Subjects",
    "/topic/:subjectId": "Topics",
    "/test/:topicId": "Mock Test",
    "/progress": "Progress",
    "/history": "History",
    "/result": "Result",
    "/group-exams": "Group Exams",
    "/group-exams/:id": "Group Lobby",
    "/group-exams/:id/leaderboard": "Leaderboard",
    "/real-exams": "Real Exams",
    "/real-exam/:examId": "Exam Preview",
    "/real-exam-ranking": "Ranking",
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {/* Demo toolbar */}
      <div style={{ background: "var(--surf)", borderBottom: "1.5px solid var(--border)", padding: "8px 14px", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", position: "sticky", top: 0, zIndex: 500 }}>
        <span style={{ fontWeight: 900, fontSize: 12, color: "var(--accent)", marginRight: 4 }}>DEMO:</span>
        {quickNav.map(p => (
          <button key={p.path} onClick={() => navigate(p.path)}
            style={{ padding: "4px 11px", borderRadius: 7, border: "1.5px solid", borderColor: route.path === p.path ? "var(--accent)" : "var(--border)", background: route.path === p.path ? "rgba(79,110,247,.15)" : "var(--surf2)", color: route.path === p.path ? "var(--accent)" : "var(--text2)", fontSize: 11, fontWeight: 700, cursor: "pointer", transition: "all .15s", fontFamily: "inherit" }}>
            {p.label}
          </button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: "var(--text2)", fontWeight: 600, background: "var(--surf2)", border: "1.5px solid var(--border)", padding: "3px 10px", borderRadius: 7 }}>
            📍 {breadcrumbMap[route.path] || route.path}
          </span>
          <button onClick={() => setDark(d => !d)} style={{ padding: "4px 9px", borderRadius: 7, border: "1.5px solid var(--border)", background: "var(--surf2)", cursor: "pointer", fontSize: 15 }}>{dark ? "☀️" : "🌙"}</button>
        </div>
      </div>
      <RouterView />
    </div>
  );
}