import { useState } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&family=Syne:wght@700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #06060f;
    --bg2: #0a0a1a;
    --glass: rgba(255,255,255,0.04);
    --glass-hover: rgba(255,255,255,0.07);
    --glass-border: rgba(255,255,255,0.08);
    --glass-border-bright: rgba(255,255,255,0.15);

    --prism-1: #7c3aed;
    --prism-2: #2563eb;
    --prism-3: #06b6d4;
    --prism-4: #a855f7;
    --prism-gradient: linear-gradient(135deg, #7c3aed, #2563eb, #06b6d4);
    --prism-glow: linear-gradient(135deg, rgba(124,58,237,0.6), rgba(37,99,235,0.6), rgba(6,182,212,0.6));

    --gold: #f59e0b;
    --rose: #f43f5e;
    --emerald: #10b981;
    --sky: #38bdf8;

    --text: rgba(255,255,255,0.92);
    --text-2: rgba(255,255,255,0.55);
    --text-3: rgba(255,255,255,0.25);
    --text-4: rgba(255,255,255,0.10);

    --display: 'Syne', sans-serif;
    --serif: 'Cormorant Garamond', serif;
    --sans: 'DM Sans', sans-serif;

    --radius-sm: 8px;
    --radius: 16px;
    --radius-lg: 24px;
  }

  html { background: var(--bg); }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Animated background orbs */
  body::before, body::after {
    content: '';
    position: fixed;
    border-radius: 50%;
    filter: blur(100px);
    pointer-events: none;
    z-index: 0;
  }
  body::before {
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%);
    top: -200px; left: -100px;
    animation: drift1 20s ease-in-out infinite alternate;
  }
  body::after {
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(6,182,212,0.14) 0%, transparent 70%);
    bottom: -100px; right: -100px;
    animation: drift2 25s ease-in-out infinite alternate;
  }
  @keyframes drift1 {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(80px, 60px) scale(1.1); }
  }
  @keyframes drift2 {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(-60px, -80px) scale(1.15); }
  }

  /* Extra orb via a div */
  .bg-orb {
    position: fixed;
    width: 400px; height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%);
    top: 50%; right: 10%;
    filter: blur(80px);
    pointer-events: none;
    z-index: 0;
    animation: drift1 18s ease-in-out 5s infinite alternate;
  }

  .app-wrap {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 24px 80px;
    position: relative;
    z-index: 1;
  }

  /* ─── Header ─── */
  .app-header {
    padding: 56px 0 48px;
    position: relative;
  }
  .header-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
  }
  .eyebrow-line {
    height: 1px;
    width: 40px;
    background: var(--prism-gradient);
  }
  .eyebrow-text {
    font-family: var(--sans);
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    background: var(--prism-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .header-content {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 32px;
  }

  h1.title {
    font-family: var(--display);
    font-size: clamp(3.2rem, 7vw, 5.5rem);
    font-weight: 800;
    line-height: 0.92;
    letter-spacing: -0.03em;
    color: var(--text);
    position: relative;
  }
  h1.title .highlight {
    background: var(--prism-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .header-sub {
    font-family: var(--serif);
    font-size: 1.1rem;
    font-style: italic;
    font-weight: 300;
    color: var(--text-2);
    margin-top: 10px;
    letter-spacing: 0.02em;
  }

  /* Stat pills */
  .stat-row { display: flex; gap: 8px; flex-wrap: wrap; }
  .stat-pill {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    border-radius: 50px;
    padding: 10px 20px;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    text-align: center;
    min-width: 80px;
  }
  .stat-pill-num {
    font-family: var(--display);
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1;
  }
  .stat-pill-label {
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-3);
    margin-top: 2px;
  }

  /* Divider */
  .header-divider {
    height: 1px;
    background: linear-gradient(to right, transparent, var(--glass-border-bright), transparent);
    margin: 32px 0 28px;
  }

  /* ─── Toolbar ─── */
  .toolbar {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius);
    padding: 20px 24px;
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    align-items: flex-end;
    margin-bottom: 24px;
    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06);
  }

  /* ─── Field ─── */
  .field-wrap { display: flex; flex-direction: column; gap: 6px; flex: 1 1 160px; }
  .field-label {
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-3);
  }
  .field-input {
    font-family: var(--sans);
    font-size: 0.88rem;
    font-weight: 400;
    padding: 10px 14px;
    background: rgba(255,255,255,0.05);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-sm);
    color: var(--text);
    outline: none;
    transition: all 0.2s ease;
    width: 100%;
    -webkit-appearance: none;
    appearance: none;
  }
  .field-input:focus {
    border-color: rgba(124,58,237,0.6);
    background: rgba(124,58,237,0.08);
    box-shadow: 0 0 0 3px rgba(124,58,237,0.15), 0 0 20px rgba(124,58,237,0.1);
  }
  .field-input::placeholder { color: var(--text-4); }
  .field-input option { background: #1a1a2e; }
  .field-input.has-error { border-color: rgba(244,63,94,0.6); }
  .field-error { font-size: 0.7rem; color: var(--rose); }

  /* ─── Button ─── */
  .btn {
    font-family: var(--sans);
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.03em;
    padding: 10px 22px;
    border: 1px solid transparent;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    position: relative;
    overflow: hidden;
  }
  .btn-primary {
    background: var(--prism-gradient);
    color: white;
    border: none;
    box-shadow: 0 4px 20px rgba(124,58,237,0.4);
  }
  .btn-primary::before {
    content: '';
    position: absolute; inset: 0;
    background: rgba(255,255,255,0);
    transition: background 0.2s;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(124,58,237,0.5);
  }
  .btn-primary:hover::before { background: rgba(255,255,255,0.1); }
  .btn-danger {
    background: rgba(244,63,94,0.1);
    border-color: rgba(244,63,94,0.3);
    color: var(--rose);
  }
  .btn-danger:hover {
    background: rgba(244,63,94,0.2);
    border-color: rgba(244,63,94,0.6);
    box-shadow: 0 4px 16px rgba(244,63,94,0.2);
  }
  .btn-outline {
    background: var(--glass);
    border-color: var(--glass-border-bright);
    color: var(--text-2);
    backdrop-filter: blur(10px);
  }
  .btn-outline:hover {
    background: var(--glass-hover);
    color: var(--text);
    border-color: var(--glass-border-bright);
    transform: translateY(-1px);
  }
  .btn-ghost {
    background: transparent;
    border-color: var(--glass-border);
    color: var(--text-3);
  }
  .btn-ghost:hover {
    background: var(--glass);
    color: var(--text-2);
    border-color: var(--glass-border-bright);
  }
  .btn-sm { padding: 6px 14px; font-size: 0.75rem; border-radius: 50px; }
  .btn:disabled { opacity: 0.35; cursor: not-allowed; transform: none !important; }

  /* ─── Badge ─── */
  .badge {
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 3px 10px;
    border-radius: 50px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid;
  }
  .badge::before {
    content: '';
    width: 5px; height: 5px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 6px currentColor;
    flex-shrink: 0;
  }
  .badge-success {
    color: var(--emerald);
    border-color: rgba(16,185,129,0.3);
    background: rgba(16,185,129,0.08);
  }
  .badge-neutral {
    color: var(--text-3);
    border-color: var(--glass-border);
    background: transparent;
  }
  .badge-gold {
    color: var(--gold);
    border-color: rgba(245,158,11,0.3);
    background: rgba(245,158,11,0.08);
  }
  .badge-rose {
    color: var(--rose);
    border-color: rgba(244,63,94,0.3);
    background: rgba(244,63,94,0.08);
  }

  /* ─── Section row ─── */
  .section-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    gap: 12px;
  }
  .section-title {
    font-family: var(--serif);
    font-size: 1rem;
    font-style: italic;
    font-weight: 300;
    color: var(--text-3);
    letter-spacing: 0.02em;
  }

  /* ─── Add Form ─── */
  .add-form-panel {
    background: var(--glass);
    border: 1px solid var(--glass-border-bright);
    border-radius: var(--radius-lg);
    margin-bottom: 24px;
    overflow: hidden;
    backdrop-filter: blur(40px);
    -webkit-backdrop-filter: blur(40px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08);
    position: relative;
  }
  .add-form-panel::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--prism-gradient);
  }
  .add-form-header {
    padding: 18px 24px;
    border-bottom: 1px solid var(--glass-border);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .add-form-header h3 {
    font-family: var(--display);
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    background: var(--prism-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .add-form-body {
    padding: 24px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 18px;
    align-items: end;
  }

  /* ─── Grid & List ─── */
  .student-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 16px;
  }
  .student-list-view { display: flex; flex-direction: column; gap: 10px; }

  /* ─── Student Card ─── */
  .student-card {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-lg);
    padding: 22px 24px;
    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);
    transition: all 0.28s cubic-bezier(0.4,0,0.2,1);
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05);
    animation: cardIn 0.35s cubic-bezier(0.4,0,0.2,1) both;
  }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(16px) scale(0.98); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  .student-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.04) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
  }
  .student-card:hover {
    border-color: var(--glass-border-bright);
    background: var(--glass-hover);
    transform: translateY(-4px);
    box-shadow:
      0 20px 60px rgba(0,0,0,0.35),
      0 0 0 1px rgba(255,255,255,0.1),
      inset 0 1px 0 rgba(255,255,255,0.1);
  }
  .student-card:hover::before { opacity: 1; }

  /* Prismatic top accent on cards */
  .card-accent {
    position: absolute;
    top: 0; left: 24px; right: 24px;
    height: 1px;
    background: var(--prism-gradient);
    opacity: 0;
    transition: opacity 0.3s;
    border-radius: 0 0 2px 2px;
  }
  .student-card:hover .card-accent { opacity: 1; }

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 16px;
    gap: 12px;
  }
  .card-avatar {
    width: 48px; height: 48px;
    border-radius: 14px;
    background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3));
    border: 1px solid var(--glass-border-bright);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--display);
    font-size: 1rem;
    font-weight: 700;
    color: var(--text);
    flex-shrink: 0;
    backdrop-filter: blur(10px);
  }
  .card-badges { display: flex; flex-direction: column; gap: 5px; align-items: flex-end; }

  .card-name {
    font-family: var(--display);
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--text);
    margin-bottom: 2px;
    line-height: 1.1;
  }
  .card-course {
    font-family: var(--serif);
    font-size: 0.88rem;
    font-style: italic;
    font-weight: 300;
    color: var(--text-2);
    margin-bottom: 16px;
  }

  .card-grade-row {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 0;
    border-top: 1px solid var(--glass-border);
    border-bottom: 1px solid var(--glass-border);
    margin-bottom: 16px;
  }
  .grade-circle {
    width: 54px; height: 54px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--display);
    font-size: 1.4rem;
    font-weight: 700;
    flex-shrink: 0;
    position: relative;
  }
  .grade-circle::before {
    content: '';
    position: absolute; inset: -1px;
    border-radius: 50%;
    background: var(--gc-gradient, var(--prism-gradient));
    z-index: -1;
    opacity: 0.5;
  }
  .grade-circle::after {
    content: '';
    position: absolute; inset: 1px;
    border-radius: 50%;
    background: var(--bg2);
    z-index: -1;
  }
  .grade-info { flex: 1; }
  .grade-bar-track {
    height: 3px;
    background: var(--glass-border);
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 5px;
  }
  .grade-bar-fill {
    height: 100%;
    border-radius: 2px;
    transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
  }
  .grade-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .grade-tag {
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-3);
  }
  .grade-pct {
    font-family: var(--display);
    font-size: 0.75rem;
    color: var(--text-3);
  }
  .card-actions { display: flex; gap: 8px; justify-content: flex-end; }

  /* ─── List Card ─── */
  .student-card.list-card {
    padding: 14px 20px;
    border-radius: var(--radius);
    display: flex;
    align-items: center;
    gap: 18px;
  }
  .list-avatar {
    width: 40px; height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3));
    border: 1px solid var(--glass-border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--display);
    font-size: 0.88rem;
    font-weight: 700;
    flex-shrink: 0;
  }
  .list-main { flex: 1; display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
  .list-name { font-family: var(--display); font-size: 1.05rem; font-weight: 700; letter-spacing: -0.01em; min-width: 150px; }
  .list-course {
    font-family: var(--serif);
    font-size: 0.88rem;
    font-style: italic;
    font-weight: 300;
    color: var(--text-2);
    flex: 1;
  }
  .list-grade {
    font-family: var(--display);
    font-size: 1.2rem;
    font-weight: 700;
    min-width: 42px;
  }
  .list-badges { display: flex; gap: 6px; flex-wrap: wrap; }
  .list-actions { display: flex; gap: 6px; flex-shrink: 0; }

  /* ─── Empty State ─── */
  .empty-state {
    grid-column: 1 / -1;
    text-align: center;
    padding: 100px 24px;
  }
  .empty-glyph {
    font-family: var(--serif);
    font-size: 4rem;
    color: var(--text-4);
    margin-bottom: 20px;
    font-style: italic;
    font-weight: 300;
  }
  .empty-state h3 {
    font-family: var(--display);
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--text-3);
    margin-bottom: 8px;
    letter-spacing: -0.02em;
  }
  .empty-state p {
    font-family: var(--serif);
    font-style: italic;
    font-size: 1rem;
    font-weight: 300;
    color: var(--text-4);
  }

  /* ─── View Toggle ─── */
  .view-toggle {
    display: flex;
    background: rgba(255,255,255,0.04);
    border: 1px solid var(--glass-border);
    border-radius: 50px;
    padding: 3px;
    gap: 2px;
  }
  .view-btn {
    padding: 5px 12px;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--text-3);
    border-radius: 50px;
    font-size: 0.9rem;
    transition: all 0.2s;
    line-height: 1;
  }
  .view-btn.active {
    background: var(--prism-gradient);
    color: white;
    box-shadow: 0 2px 12px rgba(124,58,237,0.4);
  }
  .view-btn:hover:not(.active) { color: var(--text-2); background: var(--glass); }

  /* ─── Responsive ─── */
  @media (max-width: 680px) {
    .header-content { flex-direction: column; align-items: flex-start; }
    .student-grid { grid-template-columns: 1fr; }
    .add-form-body { grid-template-columns: 1fr; }
    .field-wrap { flex: 1 1 100%; }
    .list-course { display: none; }
  }
`;

// Grade helpers
function gradeColor(g) {
  if (g >= 90) return { text: "#f59e0b", gradient: "linear-gradient(135deg, #f59e0b, #ef4444)" };
  if (g >= 75) return { text: "#10b981", gradient: "linear-gradient(135deg, #10b981, #06b6d4)" };
  if (g >= 60) return { text: "#38bdf8", gradient: "linear-gradient(135deg, #7c3aed, #38bdf8)" };
  return { text: "#f43f5e", gradient: "linear-gradient(135deg, #f43f5e, #f59e0b)" };
}
function gradeLabel(g) {
  if (g >= 90) return "Outstanding";
  if (g >= 75) return "Proficient";
  if (g >= 60) return "Developing";
  return "At Risk";
}

// ─── StyleInjector ─────────────────────────────────────────────────────────
function StyleInjector() { return <style>{STYLES}</style>; }

// ─── Badge ─────────────────────────────────────────────────────────────────
function Badge({ type = "neutral", children }) {
  return <span className={`badge badge-${type}`}>{children}</span>;
}

// ─── Button ────────────────────────────────────────────────────────────────
function Button({ variant = "primary", size, onClick, disabled, children }) {
  return (
    <button
      className={`btn btn-${variant}${size ? ` btn-${size}` : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// ─── Input ─────────────────────────────────────────────────────────────────
function Input({ label, error, ...props }) {
  return (
    <div className="field-wrap">
      {label && <label className="field-label">{label}</label>}
      <input className={`field-input${error ? " has-error" : ""}`} {...props} />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

// ─── StudentCard ───────────────────────────────────────────────────────────
function StudentCard({ student, onToggle, onDelete }) {
  const isTop = student.grade >= 90;
  const initials = student.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
  const colors = gradeColor(student.grade);

  return (
    <div className="student-card">
      <div className="card-accent" />
      <div className="card-top">
        <div className="card-avatar">{initials}</div>
        <div className="card-badges">
          <Badge type={student.isPresent ? "success" : "neutral"}>
            {student.isPresent ? "Present" : "Absent"}
          </Badge>
          {isTop && <Badge type="gold">★ Top Performer</Badge>}
        </div>
      </div>

      <div className="card-name">{student.name}</div>
      <div className="card-course">{student.course}</div>

      <div className="card-grade-row">
        <div
          className="grade-circle"
          style={{ color: colors.text, "--gc-gradient": colors.gradient }}
        >
          {student.grade}
        </div>
        <div className="grade-info">
          <div className="grade-bar-track">
            <div
              className="grade-bar-fill"
              style={{ width: `${student.grade}%`, background: colors.gradient }}
            />
          </div>
          <div className="grade-meta">
            <span className="grade-tag">{gradeLabel(student.grade)}</span>
            <span className="grade-pct">{student.grade}/100</span>
          </div>
        </div>
      </div>

      <div className="card-actions">
        <Button variant="ghost" size="sm" onClick={() => onToggle(student.id)}>
          {student.isPresent ? "Mark Absent" : "Mark Present"}
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(student.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}

// ─── StudentRow ────────────────────────────────────────────────────────────
function StudentRow({ student, onToggle, onDelete }) {
  const isTop = student.grade >= 90;
  const initials = student.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
  const colors = gradeColor(student.grade);
  return (
    <div className="student-card list-card">
      <div className="list-avatar">{initials}</div>
      <div className="list-main">
        <div className="list-name">{student.name}</div>
        <div className="list-course">{student.course}</div>
        <div className="list-grade" style={{ color: colors.text }}>{student.grade}</div>
        <div className="list-badges">
          <Badge type={student.isPresent ? "success" : "neutral"}>
            {student.isPresent ? "Present" : "Absent"}
          </Badge>
          {isTop && <Badge type="gold">★ Top</Badge>}
        </div>
      </div>
      <div className="list-actions">
        <Button variant="ghost" size="sm" onClick={() => onToggle(student.id)}>Toggle</Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(student.id)}>✕</Button>
      </div>
    </div>
  );
}

// ─── Initial Data ──────────────────────────────────────────────────────────
const INITIAL_STUDENTS = [
  { id: 1001, name: "Sajhon Asthetic", course: "Molecular Biology", grade: 94, isPresent: true },
  { id: 1002, name: "Rabi Shrestha", course: "Art History", grade: 82, isPresent: true },
  { id: 1003, name: "Pratap Tamang", course: "Computer Science", grade: 97, isPresent: false },
  { id: 1004, name: "Bijaya Muktan", course: "Philosophy", grade: 71, isPresent: true },
  { id: 1005, name: "Pryatna Shrestha", course: "Economics", grade: 88, isPresent: true },
  { id: 1006, name: "Bishesh khadka", course: "Computer Science", grade: 56, isPresent: false },
];

// ─── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [search, setSearch] = useState("");
  const [filterCourse, setFilterCourse] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState("grid");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", course: "", grade: "" });
  const [errors, setErrors] = useState({});

  const displayed = students
    .filter(s => {
      const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
      const matchCourse = filterCourse === "all" || s.course === filterCourse;
      const matchStatus = filterStatus === "all" ||
        (filterStatus === "present" && s.isPresent) ||
        (filterStatus === "absent" && !s.isPresent);
      return matchSearch && matchCourse && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "grade-desc") return b.grade - a.grade;
      if (sortBy === "grade-asc") return a.grade - b.grade;
      return 0;
    });

  function handleToggle(id) {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, isPresent: !s.isPresent } : s));
  }
  function handleDelete(id) {
    setStudents(prev => prev.filter(s => s.id !== id));
  }
  function validateForm() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.course.trim()) e.course = "Course is required";
    const g = Number(form.grade);
    if (!form.grade) e.grade = "Grade is required";
    else if (isNaN(g) || g < 0 || g > 100) e.grade = "Must be 0–100";
    return e;
  }
  function handleAdd() {
    const e = validateForm();
    if (Object.keys(e).length) { setErrors(e); return; }
    setStudents(prev => [...prev, {
      id: Date.now(), name: form.name.trim(),
      course: form.course.trim(), grade: Number(form.grade), isPresent: true,
    }]);
    setForm({ name: "", course: "", grade: "" });
    setErrors({});
    setShowForm(false);
  }
  function handleFormChange(field, val) {
    setForm(prev => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  const presentCount = students.filter(s => s.isPresent).length;
  const topCount = students.filter(s => s.grade >= 90).length;
  const avgGrade = students.length
    ? Math.round(students.reduce((a, s) => a + s.grade, 0) / students.length)
    : 0;

  return (
    <>
      <StyleInjector />
      <div className="bg-orb" />
      <div className="app-wrap">

        {/* Header */}
        <header className="app-header">
          <div className="header-eyebrow">
            <div className="eyebrow-line" />
            <span className="eyebrow-text">Academic Management System</span>
            <div className="eyebrow-line" />
          </div>
          <div className="header-content">
            <div>
              <h1 className="title">
                Student<br />
                <span className="highlight">Directory</span>
              </h1>
              <p className="header-sub">Track, manage & celebrate academic excellence</p>
            </div>
            <div className="stat-row">
              <div className="stat-pill">
                <div className="stat-pill-num">{students.length}</div>
                <div className="stat-pill-label">Enrolled</div>
              </div>
              <div className="stat-pill">
                <div className="stat-pill-num" style={{ background: "linear-gradient(135deg,#10b981,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{presentCount}</div>
                <div className="stat-pill-label">Present</div>
              </div>
              <div className="stat-pill">
                <div className="stat-pill-num" style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{topCount}</div>
                <div className="stat-pill-label">Top Perf</div>
              </div>
              <div className="stat-pill">
                <div className="stat-pill-num" style={{ background: "var(--prism-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{avgGrade}</div>
                <div className="stat-pill-label">Avg Grade</div>
              </div>
            </div>
          </div>
          <div className="header-divider" />
        </header>

        {/* Toolbar */}
        <div className="toolbar">
          <Input label="Search students" placeholder="Search by name…" value={search}
            onChange={e => setSearch(e.target.value)} />
          <div className="field-wrap">
            <label className="field-label">Course</label>
            <select className="field-input" value={filterCourse} onChange={e => setFilterCourse(e.target.value)}>
              <option value="all">All courses</option>
              {[...new Set(students.map(s => s.course))].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field-wrap">
            <label className="field-label">Status</label>
            <select className="field-input" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All students</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
            </select>
          </div>
          <div className="field-wrap">
            <label className="field-label">Sort by</label>
            <select className="field-input" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="name">Name A–Z</option>
              <option value="grade-desc">Grade ↓ High</option>
              <option value="grade-asc">Grade ↑ Low</option>
            </select>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label className="field-label">View</label>
            <div className="view-toggle">
              <button className={`view-btn${viewMode === "grid" ? " active" : ""}`} onClick={() => setViewMode("grid")}>⊞</button>
              <button className={`view-btn${viewMode === "list" ? " active" : ""}`} onClick={() => setViewMode("list")}>☰</button>
            </div>
          </div>
        </div>

        {/* Section row */}
        <div className="section-row">
          <span className="section-title">
            {displayed.length === 0 ? "No results" : `Showing ${displayed.length} student${displayed.length !== 1 ? "s" : ""}`}
          </span>
          <Button variant={showForm ? "outline" : "primary"} onClick={() => setShowForm(v => !v)}>
            {showForm ? "✕ Cancel" : "+ Add Student"}
          </Button>
        </div>

        {/* Add Form */}
        {showForm && (
          <div className="add-form-panel">
            <div className="add-form-header">
              <h3>Enroll New Student</h3>
            </div>
            <div className="add-form-body">
              <Input label="Full Name" placeholder="Jane Smith" value={form.name}
                onChange={e => handleFormChange("name", e.target.value)} error={errors.name} />
              <Input label="Course" placeholder="e.g. Philosophy" value={form.course}
                onChange={e => handleFormChange("course", e.target.value)} error={errors.course} />
              <Input label="Grade (0–100)" type="number" min="0" max="100" placeholder="85"
                value={form.grade} onChange={e => handleFormChange("grade", e.target.value)} error={errors.grade} />
              <div style={{ display: "flex", alignItems: "flex-end" }}>
                <Button variant="primary" onClick={handleAdd}>Enroll Student</Button>
              </div>
            </div>
          </div>
        )}

        {/* Student List */}
        <div className={viewMode === "grid" ? "student-grid" : "student-list-view"}>
          {displayed.length === 0 ? (
            <div className="empty-state">
              <div className="empty-glyph">∅</div>
              <h3>{students.length === 0 ? "No students yet" : "No results found"}</h3>
              <p>{students.length === 0
                ? "Add your first student to get started"
                : "Try adjusting your search or filters"}
              </p>
            </div>
          ) : viewMode === "grid"
            ? displayed.map(s => <StudentCard key={s.id} student={s} onToggle={handleToggle} onDelete={handleDelete} />)
            : displayed.map(s => <StudentRow key={s.id} student={s} onToggle={handleToggle} onDelete={handleDelete} />)
          }
        </div>

      </div>
    </>
  );
}
