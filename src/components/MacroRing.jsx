import React from 'react';

export default function MacroRing({ label, value, goal, color }) {
  const pct = Math.min((value / goal) * 100, 100);
  const r = 30;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <div className="macro-ring">
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 40 40)"
        />
        <text x="40" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">
          {Math.round(value)}
        </text>
        <text x="40" y="50" textAnchor="middle" fontSize="9" fill="#6b7280">
          /{goal}
        </text>
      </svg>
      <p className="ring-label" style={{ color }}>{label}</p>
    </div>
  );
}
