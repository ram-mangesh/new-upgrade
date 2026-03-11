const FONT_URL = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap";

 export function injectGlobalStyles(dark) {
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
