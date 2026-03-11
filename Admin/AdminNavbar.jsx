import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { toast } from "./ToastProvider";
import { ThemeCtx } from "./ThemeCtx";


export function AdminNavbar({ onMenuClick }) {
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
