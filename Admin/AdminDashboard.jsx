import { useState, useEffect, createContext, useContext } from "react";
import api from "../Api/axios"
// ─── Theme Context ────────────────────────────────────────────────────────────
export const ThemeCtx = createContext({ dark: true, toggle: () => {} });

// ─── Fake API (mirrors your real api calls — swap with your axios instance) ──
// const fakeDb = {
//   exams: [
//     { id: 1, name: "SSC CGL 2025" },
//     { id: 2, name: "UPSC Prelims" },
//   ],
//   subjects: [
//     { id: 1, examId: 1, name: "Mathematics" },
//     { id: 2, examId: 1, name: "English" },
//     { id: 3, examId: 2, name: "History" },
//   ],
//   topics: [
//     { id: 1, subjectId: 1, name: "Percentage" },
//     { id: 2, subjectId: 1, name: "Algebra" },
//     { id: 3, subjectId: 2, name: "Grammar" },
//   ],
//   questions: [
//     {
//       id: 1, topicId: 1, subjectId: 1,
//       question: "What is 25% of 200?",
//       type: "MCQ", difficulty: "EASY",
//       options: ["25", "50", "75", "100"],
//       correct: 1, correctMultiple: [], correctNumeric: null, tolerance: null,
//       subject: { name: "Mathematics" }, topic: { name: "Percentage" }
//     },
//   ],
//   nextId: { exams: 3, subjects: 4, topics: 4, questions: 2 },
// };

const delay = (ms = 200) => new Promise(r => setTimeout(r, ms));

// export const api = {
//   get: async (url) => {
//     await delay();
//     if (url === "/admin/exams") return { data: [...fakeDb.exams] };
//     if (url.startsWith("/admin/subjects?examId=")) {
//       const eid = Number(url.split("=")[1]);
//       return { data: fakeDb.subjects.filter(s => s.examId === eid) };
//     }
//     if (url.startsWith("/admin/topics?subjectId=")) {
//       const sid = Number(url.split("=")[1]);
//       return { data: fakeDb.topics.filter(t => t.subjectId === sid) };
//     }
//     if (url.startsWith("/admin/questions?topicId=")) {
//       const tid = Number(url.split("=")[1]);
//       return { data: fakeDb.questions.filter(q => q.topicId === tid) };
//     }
//     if (url.startsWith("/review/drafts/topic/")) return { data: [] };
//     return { data: [] };
//   },
//   post: async (url, body) => {
//     await delay();
//     if (url === "/admin/exams") {
//       const item = { id: fakeDb.nextId.exams++, name: body.name };
//       fakeDb.exams.push(item);
//       return { data: item };
//     }
//     if (url === "/admin/subjects") {
//       const item = { id: fakeDb.nextId.subjects++, examId: Number(body.examId), name: body.name };
//       fakeDb.subjects.push(item);
//       return { data: item };
//     }
//     if (url === "/admin/topics") {
//       const item = { id: fakeDb.nextId.topics++, subjectId: Number(body.subjectId), name: body.name };
//       fakeDb.topics.push(item);
//       return { data: item };
//     }
//     if (url === "/admin/questions") {
//       const sub = fakeDb.subjects.find(s => s.id === fakeDb.topics.find(t => t.id === body.topicId)?.subjectId);
//       const top = fakeDb.topics.find(t => t.id === body.topicId);
//       const item = { id: fakeDb.nextId.questions++, ...body, subject: { name: sub?.name || "" }, topic: { name: top?.name || "" } };
//       fakeDb.questions.push(item);
//       return { data: item };
//     }
//     return { data: {} };
//   },
//   put: async (url, body) => {
//     await delay();
//     if (url.startsWith("/admin/exams/")) {
//       const id = Number(url.split("/").pop());
//       const idx = fakeDb.exams.findIndex(e => e.id === id);
//       if (idx !== -1) fakeDb.exams[idx] = { ...fakeDb.exams[idx], ...body };
//     }
//     if (url.startsWith("/admin/subjects/")) {
//       const id = Number(url.split("/").pop());
//       const idx = fakeDb.subjects.findIndex(s => s.id === id);
//       if (idx !== -1) fakeDb.subjects[idx] = { ...fakeDb.subjects[idx], ...body };
//     }
//     if (url.startsWith("/admin/topics/")) {
//       const id = Number(url.split("/").pop());
//       const idx = fakeDb.topics.findIndex(t => t.id === id);
//       if (idx !== -1) fakeDb.topics[idx] = { ...fakeDb.topics[idx], ...body };
//     }
//     if (url.startsWith("/admin/questions/")) {
//       const id = Number(url.split("/").pop());
//       const idx = fakeDb.questions.findIndex(q => q.id === id);
//       if (idx !== -1) fakeDb.questions[idx] = { ...fakeDb.questions[idx], ...body };
//     }
//     return { data: {} };
//   },
//   delete: async (url) => {
//     await delay();
//     if (url.startsWith("/admin/exams/")) {
//       const id = Number(url.split("/").pop());
//       fakeDb.exams = fakeDb.exams.filter(e => e.id !== id);
//     }
//     if (url.startsWith("/admin/subjects/")) {
//       const id = Number(url.split("/").pop());
//       fakeDb.subjects = fakeDb.subjects.filter(s => s.id !== id);
//     }
//     if (url.startsWith("/admin/topics/")) {
//       const id = Number(url.split("/").pop());
//       fakeDb.topics = fakeDb.topics.filter(t => t.id !== id);
//     }
//     if (url.startsWith("/admin/questions/")) {
//       const id = Number(url.split("/").pop());
//       fakeDb.questions = fakeDb.questions.filter(q => q.id !== id);
//     }
//     return { data: {} };
//   }
// };

// ─── CSS-in-JS styles ─────────────────────────────────────────────────────────
const FONT_URL = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap";

function injectGlobalStyles(dark) {
  const id = "examprep-styles";
  let el = document.getElementById(id);
  if (!el) { el = document.createElement("style"); el.id = id; document.head.appendChild(el); }

  const link = document.getElementById("examprep-font");
  if (!link) {
    const lk = document.createElement("link");
    lk.id = "examprep-font"; lk.rel = "stylesheet"; lk.href = FONT_URL;
    document.head.appendChild(lk);
  }

  el.textContent = `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Outfit', sans-serif !important; }

    :root {
      --bg:        ${dark ? "#0d1117" : "#f0f4ff"};
      --bg2:       ${dark ? "#161b22" : "#ffffff"};
      --bg3:       ${dark ? "#1c2333" : "#e8eeff"};
      --surface:   ${dark ? "#21262d" : "#ffffff"};
      --surface2:  ${dark ? "#2d333b" : "#f5f7ff"};
      --border:    ${dark ? "#30363d" : "#dde3ff"};
      --text:      ${dark ? "#e6edf3" : "#1a1f36"};
      --text2:     ${dark ? "#8b949e" : "#6b7280"};
      --accent:    #6366f1;
      --accent2:   #06b6d4;
      --accent3:   #f59e0b;
      --success:   #22c55e;
      --danger:    #ef4444;
      --pink:      #ec4899;
      --grad1:     linear-gradient(135deg, #6366f1, #06b6d4);
      --grad2:     linear-gradient(135deg, #f59e0b, #ec4899);
      --grad3:     linear-gradient(135deg, #22c55e, #06b6d4);
      --shadow:    ${dark ? "0 4px 24px rgba(0,0,0,0.4)" : "0 4px 24px rgba(99,102,241,0.12)"};
      --shadow-lg: ${dark ? "0 8px 40px rgba(0,0,0,0.6)" : "0 8px 40px rgba(99,102,241,0.2)"};
    }

    /* ── Scrollbar ── */
    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

    /* ── Animations ── */
    @keyframes fadeUp   { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
    @keyframes slideRight { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
    @keyframes pop      { 0%,100%{transform:scale(1)} 50%{transform:scale(1.12)} }
    @keyframes spin     { to { transform:rotate(360deg); } }
    @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:0.5} }
    @keyframes shimmer  { from{background-position:-200% 0} to{background-position:200% 0} }
    @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    @keyframes wiggle   { 0%,100%{transform:rotate(0)} 25%{transform:rotate(-8deg)} 75%{transform:rotate(8deg)} }
    @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:0.2} }
    @keyframes gradient-shift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes slideDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }

    .anim-fadeUp { animation: fadeUp 0.45s ease both; }
    .anim-pop    { animation: pop 0.3s ease; }

    /* ── Input / Select / Textarea ── */
    .ep-input {
      background: var(--surface2);
      border: 1.5px solid var(--border);
      border-radius: 10px;
      padding: 10px 14px;
      width: 100%;
      color: var(--text);
      font-family: 'Outfit', sans-serif;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      resize: vertical;
    }
    .ep-input:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
    }
    .ep-input::placeholder { color: var(--text2); }
    .ep-input:disabled { opacity: 0.45; cursor: not-allowed; }
    select.ep-input option { background: var(--surface); }

    /* ── Buttons ── */
    .ep-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 7px;
      padding: 10px 18px; border-radius: 10px; border: none;
      font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 600;
      cursor: pointer; transition: all 0.2s; white-space: nowrap;
    }
    .ep-btn:active { transform: scale(0.97); }
    .ep-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .ep-btn-primary { background: var(--grad1); color: white; box-shadow: 0 4px 15px rgba(99,102,241,0.35); }
    .ep-btn-primary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(99,102,241,0.5); }
    .ep-btn-success { background: var(--grad3); color: white; box-shadow: 0 4px 12px rgba(34,197,94,0.3); }
    .ep-btn-success:hover:not(:disabled) { transform: translateY(-1px); }
    .ep-btn-ghost  { background: var(--surface2); color: var(--text); border: 1.5px solid var(--border); }
    .ep-btn-ghost:hover:not(:disabled)  { border-color: var(--accent); color: var(--accent); }
    .ep-btn-danger { background: rgba(239,68,68,0.1); color: var(--danger); border: 1.5px solid rgba(239,68,68,0.25); }
    .ep-btn-danger:hover:not(:disabled) { background: rgba(239,68,68,0.2); }
    .ep-btn-warn   { background: rgba(245,158,11,0.1); color: var(--accent3); border: 1.5px solid rgba(245,158,11,0.25); }
    .ep-btn-warn:hover:not(:disabled)   { background: rgba(245,158,11,0.2); }
    .ep-btn-sm { padding: 6px 12px; font-size: 12px; border-radius: 8px; }
    .ep-btn-xs { padding: 4px 9px; font-size: 11px; border-radius: 7px; }
    .ep-btn-full { width: 100%; }

    /* ── Badge ── */
    .ep-badge {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 3px 9px; border-radius: 20px; font-size: 11px; font-weight: 700;
    }
    .ep-badge-indigo { background: rgba(99,102,241,0.15); color: #818cf8; border: 1px solid rgba(99,102,241,0.25); }
    .ep-badge-cyan   { background: rgba(6,182,212,0.15);  color: #22d3ee; border: 1px solid rgba(6,182,212,0.25); }
    .ep-badge-amber  { background: rgba(245,158,11,0.15); color: #fbbf24; border: 1px solid rgba(245,158,11,0.25); }
    .ep-badge-green  { background: rgba(34,197,94,0.15);  color: #4ade80; border: 1px solid rgba(34,197,94,0.25); }
    .ep-badge-red    { background: rgba(239,68,68,0.15);  color: #f87171; border: 1px solid rgba(239,68,68,0.25); }
    .ep-badge-pink   { background: rgba(236,72,153,0.15); color: #f472b6; border: 1px solid rgba(236,72,153,0.25); }

    /* ── Card ── */
    .ep-card {
      background: var(--surface);
      border: 1.5px solid var(--border);
      border-radius: 18px;
      box-shadow: var(--shadow);
    }
    .ep-card-header { padding: 18px 22px; border-bottom: 1.5px solid var(--border); }
    .ep-card-body   { padding: 22px; }

    /* ── List item ── */
    .ep-list-item {
      display: flex; align-items: center; justify-content: space-between;
      padding: 13px 16px; border-radius: 12px; margin-bottom: 8px;
      background: var(--surface2); border: 1.5px solid var(--border);
      transition: all 0.2s; animation: fadeUp 0.3s ease both;
    }
    .ep-list-item:hover { border-color: var(--accent); transform: translateX(3px); }

    /* ── Modal ── */
    .ep-modal-overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.65); backdrop-filter: blur(10px);
      z-index: 300; display: flex; align-items: center; justify-content: center;
      padding: 16px; animation: fadeIn 0.2s ease;
    }
    .ep-modal {
      background: var(--surface); border: 1.5px solid var(--border);
      border-radius: 22px; width: 100%; max-width: 540px;
      max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow-lg);
      animation: fadeUp 0.35s cubic-bezier(.34,1.56,.64,1);
    }
    .ep-modal-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 22px 24px 0;
    }
    .ep-modal-title { font-size: 20px; font-weight: 800; color: var(--text); }
    .ep-modal-body  { padding: 20px 24px 24px; }

    /* ── Toast ── */
    .ep-toast-wrap {
      position: fixed; bottom: 24px; right: 24px; z-index: 999;
      display: flex; flex-direction: column; gap: 8px;
    }
    .ep-toast {
      display: flex; align-items: center; gap: 12px;
      padding: 13px 18px; border-radius: 14px;
      background: var(--surface); border: 1.5px solid var(--border);
      box-shadow: var(--shadow-lg); font-size: 14px; font-weight: 500;
      min-width: 260px; max-width: 360px; color: var(--text);
      animation: slideDown 0.35s cubic-bezier(.34,1.56,.64,1);
    }
    .ep-toast.success { border-color: rgba(34,197,94,0.4); }
    .ep-toast.error   { border-color: rgba(239,68,68,0.4); }
    .ep-toast.info    { border-color: rgba(99,102,241,0.4); }

    /* ── Spinner ── */
    .ep-spinner { width:18px;height:18px;border:2.5px solid rgba(255,255,255,0.3);border-top-color:white;border-radius:50%;animation:spin 0.7s linear infinite; }

    /* ── Section label ── */
    .ep-section-label { font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--text2);padding:10px 14px 6px; }

    /* ── Gradient animated text ── */
    .ep-grad-text {
      background: linear-gradient(270deg, #6366f1, #06b6d4, #f59e0b, #ec4899, #22c55e);
      background-size: 300% 300%;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
      animation: gradient-shift 5s ease infinite;
    }

    /* ── Floating emoji ── */
    .ep-emoji-float { display:inline-block; animation: float 3s ease-in-out infinite; }
    .ep-emoji-wiggle { display:inline-block; animation: wiggle 1s ease-in-out infinite; }

    /* ── Progress bar ── */
    .ep-progress { height:5px;background:var(--border);border-radius:5px;overflow:hidden; }
    .ep-progress-fill { height:100%;background:var(--grad1);border-radius:5px;transition:width 0.8s ease; }

    /* ── Empty state ── */
    .ep-empty { text-align:center;padding:48px 20px; }
    .ep-empty-icon { font-size:56px;margin-bottom:12px;animation:float 3s ease-in-out infinite;display:block; }
    .ep-empty h3 { font-size:18px;font-weight:700;color:var(--text);margin-bottom:6px; }
    .ep-empty p  { font-size:13px;color:var(--text2); }

    /* ── Shimmer skeleton ── */
    .ep-skeleton {
      background: linear-gradient(90deg, var(--surface2) 25%, var(--surface) 50%, var(--surface2) 75%);
      background-size: 200% 100%; border-radius: 8px;
      animation: shimmer 1.5s infinite;
    }

    /* ── Tabs ── */
    .ep-tabs { display:flex;gap:4px;background:var(--surface2);border-radius:14px;padding:5px; }
    .ep-tab  {
      display:flex;align-items:center;gap:7px;
      padding:10px 18px;border-radius:10px;font-size:14px;font-weight:600;
      cursor:pointer;transition:all 0.22s;border:none;background:none;
      color:var(--text2);font-family:'Outfit',sans-serif;white-space:nowrap;
    }
    .ep-tab.active {
      background:var(--surface);color:var(--text);
      box-shadow: 0 2px 10px rgba(99,102,241,0.15);
    }
    .ep-tab:hover:not(.active) { color:var(--text); }

    /* ── Sidebar ── */
    .ep-sidebar {
      position:fixed;top:0;left:0;bottom:0;width:260px;
      background:var(--surface);border-right:1.5px solid var(--border);
      z-index:200;display:flex;flex-direction:column;
      transition:transform 0.35s cubic-bezier(.4,0,.2,1);
    }
    .ep-sidebar.closed { transform:translateX(-260px); }
    .ep-main { margin-left:260px;min-height:100vh;transition:margin-left 0.35s cubic-bezier(.4,0,.2,1); display:flex;flex-direction:column; }
    .ep-main.full { margin-left:0; }

    /* ── Mobile overlay ── */
    .ep-mob-overlay { display:none;position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:199;transition:opacity 0.3s; }

    /* ── Stat card ── */
    .ep-stat {
      background:var(--surface);border:1.5px solid var(--border);border-radius:18px;
      padding:22px;position:relative;overflow:hidden;
      transition:all 0.25s;cursor:default;animation:fadeUp 0.45s ease both;
    }
    .ep-stat:hover { transform:translateY(-3px);border-color:var(--accent);box-shadow:var(--shadow); }
    .ep-stat-value { font-size:34px;font-weight:900;line-height:1; }
    .ep-stat-label { font-size:12px;color:var(--text2);font-weight:600;text-transform:uppercase;letter-spacing:0.5px;margin-top:4px; }
    .ep-stat::after { content:'';position:absolute;right:-20px;top:-20px;width:90px;height:90px;border-radius:50%;opacity:0.07; }

    /* ── Form group ── */
    .ep-form-group { margin-bottom:16px; }
    .ep-label { display:block;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--text2);margin-bottom:7px; }

    /* ── Responsive ── */
    @media (max-width: 900px) {
      .ep-sidebar { transform:translateX(-260px) !important; }
      .ep-sidebar.mob-open { transform:translateX(0) !important; }
      .ep-main { margin-left:0 !important; }
      .ep-mob-overlay { display:block; opacity:0; pointer-events:none; }
      .ep-mob-overlay.show { opacity:1; pointer-events:all; }
    }
    @media (max-width: 600px) {
      .ep-tabs { flex-wrap:nowrap;overflow-x:auto; }
      .ep-tab  { padding:9px 13px;font-size:12px; }
    }
    @media (max-width: 480px) {
      .ep-modal { border-radius:16px; }
      .ep-form-row { grid-template-columns:1fr !important; }
    }
    .ep-form-row { display:grid;grid-template-columns:1fr 1fr;gap:14px; }
  `;
}

// ─── Toast System ─────────────────────────────────────────────────────────────
let _addToast = () => {};
export function toast(msg, type = "success") { _addToast(msg, type); }

function ToastProvider() {
  const [list, setList] = useState([]);
  useEffect(() => {
    _addToast = (msg, type) => {
      const id = Date.now();
      setList(prev => [...prev, { id, msg, type }]);
      setTimeout(() => setList(prev => prev.filter(t => t.id !== id)), 3000);
    };
  }, []);
  const icons = { success: "✅", error: "❌", info: "ℹ️" };
  return (
    <div className="ep-toast-wrap">
      {list.map(t => (
        <div key={t.id} className={`ep-toast ${t.type}`}>
          <span>{icons[t.type] || "ℹ️"}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Confirm Modal ────────────────────────────────────────────────────────────
let _confirm = () => {};
export function confirmDialog(msg) {
  return new Promise(res => { _confirm(msg, res); });
}

function ConfirmProvider() {
  const [state, setState] = useState(null);
  useEffect(() => {
    _confirm = (msg, res) => setState({ msg, res });
  }, []);
  if (!state) return null;
  const close = (v) => { state.res(v); setState(null); };
  return (
    <div className="ep-modal-overlay" onClick={() => close(false)}>
      <div className="ep-modal" style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
        <div className="ep-modal-body" style={{ paddingTop: 28, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🤔</div>
          <div style={{ fontWeight: 700, fontSize: 17, color: "var(--text)", marginBottom: 8 }}>Are you sure?</div>
          <p style={{ color: "var(--text2)", fontSize: 14, marginBottom: 24 }}>{state.msg}</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button className="ep-btn ep-btn-ghost" onClick={() => close(false)}>Cancel</button>
            <button className="ep-btn ep-btn-danger" onClick={() => close(true)}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function AdminNavbar({ onMenuClick }) {
  const { dark, toggle } = useContext(ThemeCtx);
  const [drop, setDrop] = useState(false);
  const name = "Admin";

  return (
    <header style={{
      background: "var(--surface)", borderBottom: "1.5px solid var(--border)",
      padding: "0 24px", height: 64, display: "flex", alignItems: "center",
      gap: 14, position: "sticky", top: 0, zIndex: 100,
      backdropFilter: "blur(20px)"
    }}>
      <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={onMenuClick} style={{ padding: "8px 10px" }}>
        ☰
      </button>

      <div style={{ flex: 1 }}>
        <span style={{ fontWeight: 900, fontSize: 20, color: "var(--accent)" }}>ExamPrep</span>
        <span style={{ fontSize: 12, color: "var(--text2)", marginLeft: 6, fontWeight: 500 }}>Admin</span>
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={toggle}
        className="ep-btn ep-btn-ghost ep-btn-sm"
        style={{ padding: "8px 12px", fontSize: 18 }}
        title="Toggle theme"
      >
        {dark ? "☀️" : "🌙"}
      </button>

      {/* Avatar */}
      <div style={{ position: "relative" }}>
        <div
          onClick={() => setDrop(d => !d)}
          style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "var(--grad1)", color: "white",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 800, cursor: "pointer", fontSize: 16, userSelect: "none"
          }}
        >
          A
        </div>
        {drop && (
          <div style={{
            position: "absolute", right: 0, top: 46, width: 160,
            background: "var(--surface)", border: "1.5px solid var(--border)",
            borderRadius: 14, overflow: "hidden", boxShadow: "var(--shadow-lg)",
            animation: "slideDown 0.2s ease"
          }}>
            <div style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, borderBottom: "1px solid var(--border)", color: "var(--text)" }}>
              👤 Admin User
            </div>
            <button
              className="ep-btn ep-btn-ghost"
              style={{ width: "100%", justifyContent: "flex-start", borderRadius: 0, border: "none", padding: "10px 14px", fontSize: 13 }}
              onClick={() => { setDrop(false); toast("Logged out!", "info"); }}
            >
              🚪 Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  { id: "exam",      icon: "📋", label: "Exam Manager" },
  { id: "subject",   icon: "📚", label: "Subject Manager" },
  { id: "topic",     icon: "🏷️",  label: "Topic Manager" },
  { id: "question",  icon: "❓", label: "Question Manager" },
  { id: "ai",        icon: "🤖", label: "AI Generator" },
];

function Sidebar({ open, activeTab, setTab, onClose }) {
  return (
    <aside className={`ep-sidebar${open ? " mob-open" : ""}`}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 18px", borderBottom: "1.5px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "var(--grad1)", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20, animation: "float 3s ease-in-out infinite"
          }}>🎓</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18, color: "var(--text)" }}>ExamPrep</div>
            <div style={{ fontSize: 10, color: "var(--text2)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "14px 12px", overflowY: "auto" }}>
        <div className="ep-section-label">Navigation</div>
        {NAV.map((item, i) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => { setTab(item.id); onClose(); }}
              style={{
                display: "flex", alignItems: "center", gap: 12, width: "100%",
                padding: "11px 14px", borderRadius: 12, marginBottom: 3,
                border: active ? "1.5px solid rgba(99,102,241,0.3)" : "1.5px solid transparent",
                background: active ? "rgba(99,102,241,0.1)" : "transparent",
                color: active ? "var(--accent)" : "var(--text2)",
                fontFamily: "'Outfit',sans-serif", fontSize: 14, fontWeight: 600,
                cursor: "pointer", textAlign: "left", transition: "all 0.2s",
                animation: `slideRight 0.3s ease ${i * 0.05}s both`,
                position: "relative",
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = "var(--surface2)"; e.currentTarget.style.color = "var(--text)"; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = active ? "var(--accent)" : "var(--text2)"; }}
            >
              {active && <span style={{ position: "absolute", left: 0, top: "20%", bottom: "20%", width: 3, background: "var(--accent)", borderRadius: "0 3px 3px 0" }} />}
              <span style={{ fontSize: 18, width: 22, textAlign: "center" }}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "14px 16px", borderTop: "1.5px solid var(--border)" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          background: "var(--surface2)", borderRadius: 12, padding: "10px 12px"
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "var(--grad1)", display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 800, fontSize: 14
          }}>A</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text)" }}>Admin User</div>
            <div style={{ fontSize: 11, color: "var(--accent)", fontWeight: 600 }}>Super Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({ setTab }) {
  const [counts, setCounts] = useState({ exams: 0, subjects: 0, topics: 0, questions: 0 });

useEffect(() => {
  (async () => {
    try {
      const examsRes = await api.get("/admin/exams");
      const subjectsRes = await api.get("/admin/subjects?examId=1");
      const topicsRes = await api.get("/admin/topics?subjectId=1");
      const questionsRes = await api.get("/admin/questions?topicId=1");

      setCounts({
        exams: examsRes.data.length,
        subjects: subjectsRes.data.length,
        topics: topicsRes.data.length,
        questions: questionsRes.data.length
      });

    } catch (err) {
      console.error(err);
    }
  })();
}, []);
  const stats = [
    { label: "Total Exams",    value: counts.exams,     icon: "📋", grad: "var(--grad1)", delay: "0s"    },
    { label: "Subjects",       value: counts.subjects,   icon: "📚", grad: "var(--grad2)", delay: "0.07s" },
    { label: "Topics",         value: counts.topics,     icon: "🏷️",  grad: "var(--grad3)", delay: "0.14s" },
    { label: "Questions",      value: counts.questions,  icon: "❓", grad: "linear-gradient(135deg,#ec4899,#6366f1)", delay: "0.21s" },
  ];

  const quickActions = [
    { label: "Create Exam",     icon: "📋", tab: "exam",     color: "#6366f1" },
    { label: "Add Subject",     icon: "📚", tab: "subject",  color: "#06b6d4" },
    { label: "Add Topic",       icon: "🏷️",  tab: "topic",   color: "#f59e0b" },
    { label: "Add Question",    icon: "❓", tab: "question", color: "#22c55e" },
    { label: "AI Generator",    icon: "🤖", tab: "ai",       color: "#ec4899" },
  ];

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(6,182,212,0.08))",
        border: "1.5px solid var(--border)", borderRadius: 22,
        padding: "32px 28px", marginBottom: 28,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 16
      }}>
        <div>
          <div style={{ fontSize: 13, color: "var(--text2)", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Welcome back 👋</div>
          <h1 style={{ fontSize: 32, fontWeight: 900, color: "var(--text)", marginBottom: 6 }}>
            <span className="ep-grad-text">Admin Dashboard</span>
          </h1>
          <p style={{ color: "var(--text2)", fontSize: 14 }}>Manage exams, subjects, topics & questions all in one place.</p>
        </div>
        <div style={{ fontSize: 72, animation: "float 3s ease-in-out infinite" }}>🎓</div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 16, marginBottom: 28 }}>
        {stats.map((s, i) => (
          <div key={i} className="ep-stat" style={{ animationDelay: s.delay }}>
            <div style={{ fontSize: 32, marginBottom: 10, animation: "float 3s ease-in-out infinite" }}>{s.icon}</div>
            <div className="ep-stat-value" style={{ background: s.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {s.value}
            </div>
            <div className="ep-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="ep-card">
        <div className="ep-card-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: "var(--text)" }}>⚡ Quick Actions</div>
        </div>
        <div className="ep-card-body" style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {quickActions.map((a, i) => (
            <button
              key={i}
              className="ep-btn ep-btn-ghost"
              onClick={() => setTab(a.tab)}
              style={{
                borderColor: a.color + "44",
                animation: `fadeUp 0.4s ease ${i * 0.07}s both`,
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = a.color; e.currentTarget.style.color = a.color; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = a.color + "44"; e.currentTarget.style.color = "var(--text)"; }}
            >
              <span style={{ fontSize: 18 }}>{a.icon}</span> {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ExamManager ──────────────────────────────────────────────────────────────
function ExamManager() {
  const [exams, setExams] = useState([]);
  const [name, setName] = useState("");
  const [editExam, setEditExam] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const load = async () => {
    const res = await api.get("/admin/exams");
    setExams(res.data);
  };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditExam(null); setName(""); setShowModal(true); };
  const openEdit = (exam) => { setEditExam(exam); setName(exam.name); setShowModal(true); };

  const submit = async () => {
    if (!name.trim()) return toast("Exam name required", "error");
    setLoading(true);
    try {
      if (editExam) {
        await api.put(`/admin/exams/${editExam.id}`, { name });
        toast("Exam updated! ✏️");
      } else {
        await api.post("/admin/exams", { name });
        toast("Exam created! 🎉");
      }
      setShowModal(false); setName(""); setEditExam(null); load();
    } catch { toast("Failed to save", "error"); }
    setLoading(false);
  };

  const remove = async (id) => {
    if (!await confirmDialog("This will delete the exam permanently.")) return;
    await api.delete(`/admin/exams/${id}`);
    toast("Exam deleted 🗑️", "info"); load();
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <PageHeader title="📋 Exam Manager" desc="Create and manage all your exams" action={<button className="ep-btn ep-btn-primary" onClick={openAdd}>＋ New Exam</button>} />

      <div className="ep-card">
        <div className="ep-card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 800, color: "var(--text)" }}>All Exams</span>
          <span className="ep-badge ep-badge-indigo">{exams.length} total</span>
        </div>
        <div className="ep-card-body">
          {exams.length === 0 ? (
            <div className="ep-empty">
              <span className="ep-empty-icon">📭</span>
              <h3>No exams yet</h3>
              <p>Create your first exam to get started</p>
            </div>
          ) : exams.map((exam, i) => (
            <div key={exam.id} className="ep-list-item" style={{ animationDelay: `${i * 0.05}s` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(99,102,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📋</div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--text)", fontSize: 15 }}>{exam.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text2)" }}>ID: {exam.id}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="ep-btn ep-btn-warn ep-btn-sm" onClick={() => openEdit(exam)}>✏️ Edit</button>
                <button className="ep-btn ep-btn-danger ep-btn-sm" onClick={() => remove(exam.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="ep-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ep-modal" onClick={e => e.stopPropagation()}>
            <div className="ep-modal-header">
              <div className="ep-modal-title">{editExam ? "✏️ Edit Exam" : "📋 New Exam"}</div>
              <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="ep-modal-body">
              <div className="ep-form-group">
                <label className="ep-label">Exam Name *</label>
                <input className="ep-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. SSC CGL 2025" onKeyDown={e => e.key === "Enter" && submit()} />
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button className="ep-btn ep-btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="ep-btn ep-btn-primary" onClick={submit} disabled={loading}>
                  {loading ? <span className="ep-spinner" /> : (editExam ? "Update" : "Create")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SubjectManager ───────────────────────────────────────────────────────────
function SubjectManager() {
  const [exams, setExams] = useState([]);
  const [examId, setExamId] = useState("");
  const [name, setName] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => { api.get("/admin/exams").then(res => setExams(res.data)); }, []);

  const loadSubjects = async (id) => {
    if (!id) { setSubjects([]); return; }
    const res = await api.get(`/admin/subjects?examId=${id}`);
    setSubjects(res.data);
  };

  const openAdd = () => {
    if (!examId) return toast("Select exam first", "error");
    setEditId(null); setName(""); setShowModal(true);
  };
  const openEdit = (s) => { setEditId(s.id); setName(s.name); setShowModal(true); };

  const submit = async () => {
    if (!examId) return toast("Select exam first", "error");
    if (!name.trim()) return toast("Enter subject name", "error");
    setLoading(true);
    try {
      if (editId) { await api.put(`/admin/subjects/${editId}`, { name }); toast("Subject updated! ✏️"); }
      else { await api.post("/admin/subjects", { name, examId }); toast("Subject added! 🎉"); }
      setShowModal(false); setName(""); setEditId(null); loadSubjects(examId);
    } catch { toast("Failed", "error"); }
    setLoading(false);
  };

  const remove = async (id) => {
    if (!await confirmDialog("Delete this subject?")) return;
    await api.delete(`/admin/subjects/${id}`);
    toast("Deleted 🗑️", "info"); loadSubjects(examId);
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <PageHeader title="📚 Subject Manager" desc="Manage subjects for each exam" action={<button className="ep-btn ep-btn-primary" onClick={openAdd} disabled={!examId}>＋ Add Subject</button>} />

      <div className="ep-card" style={{ marginBottom: 20 }}>
        <div className="ep-card-body">
          <label className="ep-label">Select Exam</label>
          <select className="ep-input" value={examId} onChange={e => { setExamId(e.target.value); loadSubjects(e.target.value); }}>
            <option value="">— Choose Exam —</option>
            {exams.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </div>
      </div>

      <div className="ep-card">
        <div className="ep-card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 800, color: "var(--text)" }}>Subjects</span>
          <span className="ep-badge ep-badge-cyan">{subjects.length}</span>
        </div>
        <div className="ep-card-body">
          {!examId ? (
            <div className="ep-empty"><span className="ep-empty-icon">👆</span><h3>Select an Exam</h3><p>Choose an exam above to see subjects</p></div>
          ) : subjects.length === 0 ? (
            <div className="ep-empty"><span className="ep-empty-icon">📚</span><h3>No subjects yet</h3><p>Add subjects for this exam</p></div>
          ) : subjects.map((s, i) => (
            <div key={s.id} className="ep-list-item" style={{ animationDelay: `${i * 0.05}s` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(6,182,212,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📚</div>
                <div style={{ fontWeight: 700, color: "var(--text)" }}>{s.name}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="ep-btn ep-btn-warn ep-btn-sm" onClick={() => openEdit(s)}>✏️</button>
                <button className="ep-btn ep-btn-danger ep-btn-sm" onClick={() => remove(s.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="ep-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ep-modal" onClick={e => e.stopPropagation()}>
            <div className="ep-modal-header">
              <div className="ep-modal-title">{editId ? "✏️ Edit Subject" : "📚 Add Subject"}</div>
              <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="ep-modal-body">
              <div className="ep-form-group">
                <label className="ep-label">Subject Name *</label>
                <input className="ep-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Mathematics" onKeyDown={e => e.key === "Enter" && submit()} />
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button className="ep-btn ep-btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="ep-btn ep-btn-primary" onClick={submit} disabled={loading}>
                  {loading ? <span className="ep-spinner" /> : (editId ? "Update" : "Add")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── TopicManager ─────────────────────────────────────────────────────────────
function TopicManager() {
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => { api.get("/admin/exams").then(res => setExams(res.data)); }, []);

  const loadSubjects = async (eid) => {
    const res = await api.get(`/admin/subjects?examId=${eid}`);
    setSubjects(res.data); setSubjectId(""); setTopics([]);
  };

  const loadTopics = async (sid) => {
    if (!sid) return;
    const res = await api.get(`/admin/topics?subjectId=${sid}`);
    setTopics(res.data);
  };

  const openAdd = () => {
    if (!subjectId) return toast("Select subject first", "error");
    setEditId(null); setName(""); setShowModal(true);
  };
  const openEdit = (t) => { setEditId(t.id); setName(t.name); setShowModal(true); };

  const submit = async () => {
    if (!subjectId) return toast("Select subject first", "error");
    if (!name.trim()) return toast("Enter topic name", "error");
    setLoading(true);
    try {
      if (editId) { await api.put(`/admin/topics/${editId}`, { name, subjectId }); toast("Topic updated! ✏️"); }
      else { await api.post("/admin/topics", { name, subjectId }); toast("Topic added! 🎉"); }
      setShowModal(false); setName(""); setEditId(null); loadTopics(subjectId);
    } catch { toast("Failed", "error"); }
    setLoading(false);
  };

  const remove = async (id) => {
    if (!await confirmDialog("Delete this topic?")) return;
    await api.delete(`/admin/topics/${id}`);
    toast("Deleted 🗑️", "info"); loadTopics(subjectId);
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <PageHeader title="🏷️ Topic Manager" desc="Organise topics under subjects" action={<button className="ep-btn ep-btn-primary" onClick={openAdd} disabled={!subjectId}>＋ Add Topic</button>} />

      <div className="ep-card" style={{ marginBottom: 20 }}>
        <div className="ep-card-body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label className="ep-label">Exam</label>
            <select className="ep-input" value={examId} onChange={e => { setExamId(e.target.value); loadSubjects(e.target.value); }}>
              <option value="">— Select Exam —</option>
              {exams.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </div>
          <div>
            <label className="ep-label">Subject</label>
            <select className="ep-input" value={subjectId} onChange={e => { setSubjectId(e.target.value); loadTopics(e.target.value); }} disabled={!examId}>
              <option value="">— Select Subject —</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="ep-card">
        <div className="ep-card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 800, color: "var(--text)" }}>Topics</span>
          <span className="ep-badge ep-badge-amber">{topics.length}</span>
        </div>
        <div className="ep-card-body">
          {!subjectId ? (
            <div className="ep-empty"><span className="ep-empty-icon">👆</span><h3>Select Exam → Subject</h3><p>Choose above to see topics</p></div>
          ) : topics.length === 0 ? (
            <div className="ep-empty"><span className="ep-empty-icon">🏷️</span><h3>No topics yet</h3><p>Add topics for this subject</p></div>
          ) : topics.map((t, i) => (
            <div key={t.id} className="ep-list-item" style={{ animationDelay: `${i * 0.05}s` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(245,158,11,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🏷️</div>
                <div style={{ fontWeight: 700, color: "var(--text)" }}>{t.name}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="ep-btn ep-btn-warn ep-btn-sm" onClick={() => openEdit(t)}>✏️</button>
                <button className="ep-btn ep-btn-danger ep-btn-sm" onClick={() => remove(t.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="ep-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ep-modal" onClick={e => e.stopPropagation()}>
            <div className="ep-modal-header">
              <div className="ep-modal-title">{editId ? "✏️ Edit Topic" : "🏷️ Add Topic"}</div>
              <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="ep-modal-body">
              <div className="ep-form-group">
                <label className="ep-label">Topic Name *</label>
                <input className="ep-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Percentage" onKeyDown={e => e.key === "Enter" && submit()} />
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button className="ep-btn ep-btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="ep-btn ep-btn-primary" onClick={submit} disabled={loading}>
                  {loading ? <span className="ep-spinner" /> : (editId ? "Update" : "Add")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── QuestionForm ─────────────────────────────────────────────────────────────
const emptyForm = { question: "", type: "MCQ", difficulty: "EASY", options: ["", "", "", ""], correct: 0, correctMultiple: [], correctNumeric: "", tolerance: "" };

function QuestionFormModal({ topicId, editQuestion, onClose, refresh }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editQuestion) {
      setForm({ question: editQuestion.question || "", type: editQuestion.type || "MCQ", difficulty: editQuestion.difficulty || "EASY", options: editQuestion.options || ["", "", "", ""], correct: editQuestion.correct ?? 0, correctMultiple: editQuestion.correctMultiple || [], correctNumeric: editQuestion.correctNumeric || "", tolerance: editQuestion.tolerance || "" });
    } else { setForm(emptyForm); }
  }, [editQuestion]);

  const handleOptionChange = (i, v) => { const u = [...form.options]; u[i] = v; setForm({ ...form, options: u }); };
  const handleMultiCorrect = (i) => {
    const u = form.correctMultiple.includes(i) ? form.correctMultiple.filter(x => x !== i) : [...form.correctMultiple, i];
    setForm({ ...form, correctMultiple: u });
  };

  const submit = async () => {
    if (!topicId) return toast("Select topic first", "error");
    if (!form.question.trim()) return toast("Enter question text", "error");
    if (form.type !== "NAQ" && form.options.filter(o => o.trim()).length < 2) return toast("Add at least 2 options", "error");
    setLoading(true);
    const payload = {
      question: form.question, topicId: Number(topicId), type: form.type, difficulty: form.difficulty,
      options: form.type !== "NAQ" ? form.options : null,
      correct: form.type === "MCQ" ? form.correct : null,
      correctMultiple: form.type === "MULTI" ? form.correctMultiple : null,
      correctNumeric: form.type === "NAQ" ? Number(form.correctNumeric) : null,
      tolerance: form.type === "NAQ" ? Number(form.tolerance) : null,
    };
    try {
      if (editQuestion) { await api.put(`/admin/questions/${editQuestion.id}`, payload); toast("Question updated! ✏️"); }
      else { await api.post("/admin/questions", payload); toast("Question added! 🎉"); }
      onClose(); refresh();
    } catch { toast("Failed to save", "error"); }
    setLoading(false);
  };

  const diffColors = { EASY: "#22c55e", MEDIUM: "#f59e0b", DIFFICULT: "#ef4444" };
  const typeColors  = { MCQ: "#6366f1", MULTI: "#06b6d4", NAQ: "#ec4899" };

  return (
    <div className="ep-modal-overlay" onClick={onClose}>
      <div className="ep-modal" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
        <div className="ep-modal-header">
          <div className="ep-modal-title">{editQuestion ? "✏️ Edit Question" : "❓ Add Question"}</div>
          <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={onClose}>✕</button>
        </div>
        <div className="ep-modal-body">
          <div className="ep-form-group">
            <label className="ep-label">Question Text *</label>
            <textarea className="ep-input" rows={3} value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} placeholder="Enter your question here..." />
          </div>

          <div className="ep-form-row" style={{ marginBottom: 16 }}>
            <div>
              <label className="ep-label">Question Type</label>
              <select className="ep-input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option value="MCQ">MCQ – Single Correct</option>
                <option value="MULTI">MULTI – Multiple Correct</option>
                <option value="NAQ">NAQ – Numeric Answer</option>
              </select>
            </div>
            <div>
              <label className="ep-label">Difficulty</label>
              <select className="ep-input" value={form.difficulty} onChange={e => setForm({ ...form, difficulty: e.target.value })}>
                <option value="EASY">🟢 Easy</option>
                <option value="MEDIUM">🟡 Medium</option>
                <option value="DIFFICULT">🔴 Difficult</option>
              </select>
            </div>
          </div>

          {/* Tags */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <span className="ep-badge" style={{ background: typeColors[form.type] + "22", color: typeColors[form.type], border: `1px solid ${typeColors[form.type]}44` }}>{form.type}</span>
            <span className="ep-badge" style={{ background: diffColors[form.difficulty] + "22", color: diffColors[form.difficulty], border: `1px solid ${diffColors[form.difficulty]}44` }}>{form.difficulty}</span>
          </div>

          {/* Options */}
          {form.type !== "NAQ" && (
            <div className="ep-form-group">
              <label className="ep-label">Answer Options</label>
              {form.options.map((opt, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ width: 28, height: 28, borderRadius: 7, background: "var(--surface2)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12, color: "var(--text2)", flexShrink: 0 }}>{String.fromCharCode(65 + i)}</span>
                    <input className="ep-input" value={opt} onChange={e => handleOptionChange(i, e.target.value)} placeholder={`Option ${String.fromCharCode(65 + i)}`} style={{ marginBottom: 0 }} />
                    {form.type === "MCQ" && (
                      <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", whiteSpace: "nowrap", fontSize: 13, color: "var(--text2)" }}>
                        <input type="radio" checked={form.correct === i} onChange={() => setForm({ ...form, correct: i })} style={{ accentColor: "var(--success)", width: 16, height: 16 }} />
                        Correct
                      </label>
                    )}
                    {form.type === "MULTI" && (
                      <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", whiteSpace: "nowrap", fontSize: 13, color: "var(--text2)" }}>
                        <input type="checkbox" checked={form.correctMultiple.includes(i)} onChange={() => handleMultiCorrect(i)} style={{ accentColor: "var(--success)", width: 16, height: 16 }} />
                        Correct
                      </label>
                    )}
                  </div>
                </div>
              ))}
              <button className="ep-btn ep-btn-ghost ep-btn-sm" onClick={() => setForm({ ...form, options: [...form.options, ""] })} style={{ marginTop: 4 }}>＋ Add Option</button>
            </div>
          )}

          {form.type === "NAQ" && (
            <div className="ep-form-row" style={{ marginBottom: 16 }}>
              <div>
                <label className="ep-label">Correct Answer *</label>
                <input type="number" className="ep-input" placeholder="Numeric answer" value={form.correctNumeric} onChange={e => setForm({ ...form, correctNumeric: e.target.value })} />
              </div>
              <div>
                <label className="ep-label">Tolerance (±)</label>
                <input type="number" className="ep-input" placeholder="Optional tolerance" value={form.tolerance} onChange={e => setForm({ ...form, tolerance: e.target.value })} />
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
            <button className="ep-btn ep-btn-ghost" onClick={onClose}>Cancel</button>
            <button className="ep-btn ep-btn-primary" onClick={submit} disabled={loading}>
              {loading ? <span className="ep-spinner" /> : (editQuestion ? "Update Question" : "Add Question")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── QuestionManager ──────────────────────────────────────────────────────────
function QuestionManager() {
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [editQuestion, setEditQuestion] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("ALL");

  useEffect(() => { api.get("/admin/exams").then(res => setExams(res.data)); }, []);

  const loadSubjects = async (eid) => { const res = await api.get(`/admin/subjects?examId=${eid}`); setSubjects(res.data); setSubjectId(""); setTopics([]); setTopicId(""); setQuestions([]); };
  const loadTopics = async (sid) => { if (!sid) return; const res = await api.get(`/admin/topics?subjectId=${sid}`); setTopics(res.data); setTopicId(""); setQuestions([]); };
  const loadQuestions = async (tid) => { if (!tid) return; const res = await api.get(`/admin/questions?topicId=${tid}`); setQuestions(res.data); };

  const remove = async (id) => {
    if (!await confirmDialog("Delete this question permanently?")) return;
    await api.delete(`/admin/questions/${id}`);
    toast("Question deleted 🗑️", "info"); loadQuestions(topicId);
  };

  const filtered = questions.filter(q => {
    const matchS = q.question.toLowerCase().includes(search.toLowerCase());
    const matchT = filterType === "ALL" || q.type === filterType;
    return matchS && matchT;
  });

  const typeColor = { MCQ: "#6366f1", MULTI: "#06b6d4", NAQ: "#ec4899" };
  const diffColor = { EASY: "#22c55e", MEDIUM: "#f59e0b", DIFFICULT: "#ef4444" };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <PageHeader title="❓ Question Manager" desc="Build your question bank" action={topicId ? <button className="ep-btn ep-btn-primary" onClick={() => { setEditQuestion(null); setShowForm(true); }}>＋ Add Question</button> : null} />

      {/* Hierarchy selects */}
      <div className="ep-card" style={{ marginBottom: 20 }}>
        <div className="ep-card-body" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14 }}>
          <div>
            <label className="ep-label">Exam</label>
            <select className="ep-input" value={examId} onChange={e => { setExamId(e.target.value); loadSubjects(e.target.value); }}>
              <option value="">— Exam —</option>
              {exams.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </div>
          <div>
            <label className="ep-label">Subject</label>
            <select className="ep-input" value={subjectId} onChange={e => { setSubjectId(e.target.value); loadTopics(e.target.value); }} disabled={!examId}>
              <option value="">— Subject —</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="ep-label">Topic</label>
            <select className="ep-input" value={topicId} onChange={e => { setTopicId(e.target.value); loadQuestions(e.target.value); }} disabled={!subjectId}>
              <option value="">— Topic —</option>
              {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
        </div>
      </div>

      {topicId && (
        <div className="ep-card">
          <div className="ep-card-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontWeight: 800, color: "var(--text)" }}>Questions</span>
              <span className="ep-badge ep-badge-green">{filtered.length}</span>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input className="ep-input" placeholder="🔍 Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 180 }} />
              <select className="ep-input" value={filterType} onChange={e => setFilterType(e.target.value)} style={{ width: 120 }}>
                <option value="ALL">All Types</option>
                <option value="MCQ">MCQ</option>
                <option value="MULTI">MULTI</option>
                <option value="NAQ">NAQ</option>
              </select>
            </div>
          </div>
          <div className="ep-card-body">
            {filtered.length === 0 ? (
              <div className="ep-empty"><span className="ep-empty-icon">🤔</span><h3>No questions</h3><p>{search ? "Try a different search" : "Add your first question above"}</p></div>
            ) : filtered.map((q, i) => (
              <div key={q.id} style={{ background: "var(--surface2)", border: "1.5px solid var(--border)", borderRadius: 14, padding: "16px 18px", marginBottom: 12, animation: `fadeUp 0.3s ease ${i * 0.04}s both`, transition: "all 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = typeColor[q.type] + "66"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 10 }}>
                  <div style={{ display: "flex", gap: 10, flex: 1 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: typeColor[q.type] + "22", color: typeColor[q.type], display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>{i + 1}</div>
                    <p style={{ fontWeight: 600, color: "var(--text)", fontSize: 14, lineHeight: 1.5 }}>{q.question}</p>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <span className="ep-badge" style={{ background: typeColor[q.type] + "22", color: typeColor[q.type], border: `1px solid ${typeColor[q.type]}44` }}>{q.type}</span>
                    <span className="ep-badge" style={{ background: diffColor[q.difficulty] + "22", color: diffColor[q.difficulty], border: `1px solid ${diffColor[q.difficulty]}44` }}>{q.difficulty}</span>
                  </div>
                </div>

                {q.type !== "NAQ" && q.options && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 6, marginBottom: 10 }}>
                    {q.options.map((opt, oi) => {
                      const isCorrect = q.type === "MCQ" ? q.correct === oi : q.correctMultiple?.includes(oi);
                      return (
                        <div key={oi} style={{ padding: "6px 10px", borderRadius: 8, fontSize: 13, background: isCorrect ? "rgba(34,197,94,0.1)" : "var(--surface)", border: `1px solid ${isCorrect ? "rgba(34,197,94,0.3)" : "var(--border)"}`, color: isCorrect ? "var(--success)" : "var(--text2)", fontWeight: isCorrect ? 600 : 400 }}>
                          {String.fromCharCode(65 + oi)}. {opt} {isCorrect ? "✓" : ""}
                        </div>
                      );
                    })}
                  </div>
                )}
                {q.type === "NAQ" && <div style={{ fontSize: 13, color: "var(--success)", fontWeight: 600, marginBottom: 10 }}>Answer: {q.correctNumeric} {q.tolerance ? `± ${q.tolerance}` : ""}</div>}

                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                  <button className="ep-btn ep-btn-warn ep-btn-sm" onClick={() => { setEditQuestion(q); setShowForm(true); }}>✏️ Edit</button>
                  <button className="ep-btn ep-btn-danger ep-btn-sm" onClick={() => remove(q.id)}>🗑️ Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!topicId && (
        <div className="ep-card">
          <div className="ep-card-body">
            <div className="ep-empty"><span className="ep-empty-icon">👆</span><h3>Select Exam → Subject → Topic</h3><p>Then questions will appear here</p></div>
          </div>
        </div>
      )}

      {showForm && <QuestionFormModal topicId={topicId} editQuestion={editQuestion} onClose={() => setShowForm(false)} refresh={() => loadQuestions(topicId)} />}
    </div>
  );
}

// ─── AI Generator ─────────────────────────────────────────────────────────────
function TeacherAiGenerator() {
  const [file, setFile] = useState(null);
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [count, setCount] = useState(5);
  const [type, setType] = useState("MCQ");
  const [difficulty, setDifficulty] = useState("EASY");
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => { api.get("/admin/exams").then(res => setExams(res.data)); }, []);

  const loadSubjects = async (eid) => { const res = await api.get(`/admin/subjects?examId=${eid}`); setSubjects(res.data); setSubjectId(""); setTopics([]); setTopicId(""); };
  const loadTopics = async (sid) => { const res = await api.get(`/admin/topics?subjectId=${sid}`); setTopics(res.data); setTopicId(""); };
  const loadDrafts = async () => { const res = await api.get(`/review/drafts/topic/${topicId}`); setDrafts(res.data); };

  const generate = async () => {
    if (!file) return toast("Upload a file first", "error");
    if (!topicId) return toast("Select topic first", "error");
    setLoading(true);
    try {
      // Simulating generation with dummy data
      await new Promise(r => setTimeout(r, 1800));
      const sample = [
        { id: Date.now(), question: `Sample generated question about ${topics.find(t => t.id == topicId)?.name}?`, type, difficulty, options: ["Option A", "Option B", "Option C", "Option D"], correct: 0, correctMultiple: [], correctNumeric: null },
        { id: Date.now() + 1, question: `Another AI question for topic ${topicId}?`, type, difficulty, options: ["Choice 1", "Choice 2", "Choice 3", "Choice 4"], correct: 1, correctMultiple: [], correctNumeric: null },
      ];
      setDrafts(sample);
      toast("Questions generated! 🤖");
    } catch { toast("AI generation failed", "error"); }
    setLoading(false);
  };

  const remove = async (id) => { if (!await confirmDialog("Delete this draft?")) return; setDrafts(d => d.filter(q => q.id !== id)); toast("Draft deleted", "info"); };
  const approve = async () => { if (!topicId) return; setDrafts([]); toast("All questions approved! ✅"); };

  const typeColor = { MCQ: "#6366f1", MULTI: "#06b6d4", NAQ: "#ec4899" };
  const diffColor = { EASY: "#22c55e", MEDIUM: "#f59e0b", HARD: "#ef4444" };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <PageHeader title="🤖 AI Generator" desc="Generate questions from documents using AI" />

      {/* File upload */}
      <div
        className="ep-card"
        style={{ marginBottom: 20, borderStyle: "dashed", borderColor: dragOver ? "var(--accent)" : "var(--border)", background: dragOver ? "rgba(99,102,241,0.05)" : "var(--surface)", transition: "all 0.2s" }}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={e => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) setFile(f); toast(`File ready: ${f?.name}`, "info"); }}
      >
        <div className="ep-card-body" style={{ textAlign: "center", padding: "32px" }}>
          <div style={{ fontSize: 48, marginBottom: 12, animation: file ? "pop 0.3s ease" : "float 3s ease-in-out infinite" }}>{file ? "✅" : "📄"}</div>
          <div style={{ fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>
            {file ? file.name : "Drop your document here"}
          </div>
          <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 16 }}>
            {file ? `${(file.size / 1024).toFixed(1)} KB ready` : "PDF, DOC, TXT supported"}
          </div>
          <label className="ep-btn ep-btn-ghost" style={{ cursor: "pointer" }}>
            📁 Browse File
            <input type="file" style={{ display: "none" }} onChange={e => { const f = e.target.files[0]; if (f) { setFile(f); toast(`File loaded: ${f.name}`, "info"); } }} />
          </label>
        </div>
      </div>

      {/* Settings */}
      <div className="ep-card" style={{ marginBottom: 20 }}>
        <div className="ep-card-header"><span style={{ fontWeight: 800, color: "var(--text)" }}>⚙️ Generation Settings</span></div>
        <div className="ep-card-body">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14, marginBottom: 16 }}>
            <div>
              <label className="ep-label">Exam</label>
              <select className="ep-input" value={examId} onChange={e => { setExamId(e.target.value); loadSubjects(e.target.value); }}>
                <option value="">— Exam —</option>
                {exams.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </div>
            <div>
              <label className="ep-label">Subject</label>
              <select className="ep-input" value={subjectId} onChange={e => { setSubjectId(e.target.value); loadTopics(e.target.value); }} disabled={!examId}>
                <option value="">— Subject —</option>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="ep-label">Topic</label>
              <select className="ep-input" value={topicId} onChange={e => setTopicId(e.target.value)} disabled={!subjectId}>
                <option value="">— Topic —</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="ep-label">Question Type</label>
              <select className="ep-input" value={type} onChange={e => setType(e.target.value)}>
                <option value="MCQ">MCQ</option>
                <option value="MULTI">MULTI</option>
                <option value="NAQ">NAQ</option>
              </select>
            </div>
            <div>
              <label className="ep-label">Difficulty</label>
              <select className="ep-input" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
                <option value="EASY">🟢 Easy</option>
                <option value="MEDIUM">🟡 Medium</option>
                <option value="HARD">🔴 Hard</option>
              </select>
            </div>
            <div>
              <label className="ep-label">Count ({count})</label>
              <input type="range" min={1} max={20} value={count} onChange={e => setCount(Number(e.target.value))} style={{ width: "100%", accentColor: "var(--accent)", marginTop: 6 }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text2)", marginTop: 2 }}><span>1</span><span style={{ fontWeight: 700, color: "var(--accent)" }}>{count}</span><span>20</span></div>
            </div>
          </div>

          <div className="ep-form-group">
            <label className="ep-label">Teacher Instruction (optional)</label>
            <textarea className="ep-input" rows={3} placeholder="e.g. Focus on application-based questions, avoid theory..." value={prompt} onChange={e => setPrompt(e.target.value)} />
          </div>

          <button className="ep-btn ep-btn-success ep-btn-full" onClick={generate} disabled={loading}>
            {loading ? <><span className="ep-spinner" /> Generating with AI…</> : <><span>🤖</span> Generate {count} Questions</>}
          </button>
        </div>
      </div>

      {/* Drafts */}
      {drafts.length > 0 && (
        <div className="ep-card" style={{ animation: "fadeUp 0.4s ease" }}>
          <div className="ep-card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontWeight: 800, color: "var(--text)" }}>📝 Generated Drafts <span className="ep-badge ep-badge-pink" style={{ marginLeft: 8 }}>{drafts.length}</span></div>
            <button className="ep-btn ep-btn-primary ep-btn-sm" onClick={approve}>✅ Approve All</button>
          </div>
          <div className="ep-card-body">
            {drafts.map((q, i) => (
              <div key={q.id} style={{ background: "var(--surface2)", border: "1.5px solid var(--border)", borderRadius: 14, padding: 16, marginBottom: 12, animation: `fadeUp 0.3s ease ${i * 0.07}s both` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                  <p style={{ fontWeight: 600, color: "var(--text)", fontSize: 14 }}>{q.question}</p>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <span className="ep-badge" style={{ background: typeColor[q.type] + "22", color: typeColor[q.type], border: `1px solid ${typeColor[q.type]}44` }}>{q.type}</span>
                    <span className="ep-badge" style={{ background: diffColor[q.difficulty] + "22", color: diffColor[q.difficulty], border: `1px solid ${diffColor[q.difficulty]}44` }}>{q.difficulty}</span>
                  </div>
                </div>
                {q.options?.map((opt, oi) => {
                  const isCorrect = q.type === "MCQ" ? q.correct === oi : q.correctMultiple?.includes(oi);
                  return (
                    <div key={oi} style={{ padding: "5px 10px", borderRadius: 7, fontSize: 13, marginBottom: 4, background: isCorrect ? "rgba(34,197,94,0.1)" : "var(--surface)", color: isCorrect ? "var(--success)" : "var(--text2)", fontWeight: isCorrect ? 600 : 400 }}>
                      {String.fromCharCode(65 + oi)}. {opt} {isCorrect ? " ✓" : ""}
                    </div>
                  );
                })}
                <div style={{ display: "flex", gap: 8, marginTop: 10, justifyContent: "flex-end" }}>
                  <button className="ep-btn ep-btn-danger ep-btn-sm" onClick={() => remove(q.id)}>🗑️ Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PageHeader helper ────────────────────────────────────────────────────────
function PageHeader({ title, desc, action }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24, gap: 16, flexWrap: "wrap" }}>
      <div>
        <h2 style={{ fontSize: 26, fontWeight: 900, color: "var(--text)", letterSpacing: -0.5 }}>{title}</h2>
        {desc && <p style={{ fontSize: 14, color: "var(--text2)", marginTop: 4 }}>{desc}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [dark, setDark] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => { injectGlobalStyles(dark); }, [dark]);

  const toggle = () => setDark(d => !d);

  const pages = {
    dashboard: <Dashboard setTab={setActiveTab} />,
    exam:      <ExamManager />,
    subject:   <SubjectManager />,
    topic:     <TopicManager />,
    question:  <QuestionManager />,
    ai:        <TeacherAiGenerator />,
  };

  return (
    <ThemeCtx.Provider value={{ dark, toggle }}>
      <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "'Outfit',sans-serif", color: "var(--text)" }}>

        {/* Mobile overlay */}
        <div
          className={`ep-mob-overlay${sidebarOpen ? " show" : ""}`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar */}
        <Sidebar
          open={sidebarOpen}
          activeTab={activeTab}
          setTab={(t) => { setActiveTab(t); setSidebarOpen(false); }}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main */}
        <div className="ep-main" style={{ marginLeft: 260 }}>
          <AdminNavbar onMenuClick={() => setSidebarOpen(s => !s)} />
          <main style={{ padding: "28px 24px", maxWidth: 1100, margin: "0 auto", width: "100%" }}>
            {pages[activeTab]}
          </main>
        </div>

        <ToastProvider />
        <ConfirmProvider />
      </div>
    </ThemeCtx.Provider>
  );
}