const NAV = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  { id: "exam",      icon: "📋", label: "Exam Manager" },
  { id: "subject",   icon: "📚", label: "Subject Manager" },
  { id: "topic",     icon: "🏷️",  label: "Topic Manager" },
  { id: "question",  icon: "❓", label: "Question Manager" },
  { id: "ai",        icon: "🤖", label: "AI Generator" },
];

export function Sidebar({ open, activeTab, setTab, onClose }) {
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
