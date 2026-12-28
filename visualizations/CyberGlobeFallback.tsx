"use client";

export function CyberGlobeFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 320 320"
        className="h-64 w-64 sm:h-72 sm:w-72"
        role="img"
        aria-label="Cybersecurity global network globe illustration"
      >
        <defs>
          <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#0EA5E9" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#06111F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="160" r="140" fill="url(#globeGlow)" />
        <circle
          cx="160"
          cy="160"
          r="98"
          fill="#091A2B"
          fillOpacity="0.82"
          stroke="#38BDF8"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="98"
          ry="34"
          fill="none"
          stroke="#7DD3FC"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="98"
          ry="68"
          fill="none"
          stroke="#7DD3FC"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="42"
          ry="98"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="76"
          ry="98"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="132"
          ry="44"
          transform="rotate(-22 160 160)"
          fill="none"
          stroke="#22D3EE"
          strokeOpacity="0.4"
          strokeDasharray="4 6"
          strokeWidth="1.2"
        />
        {[
          [110, 120],
          [205, 134],
          [148, 200],
          [190, 185],
          [125, 175],
          [165, 92],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="3.5"
            fill={idx % 2 === 0 ? "#22D3EE" : "#7DD3FC"}
          />
        ))}
      </svg>
    </div>
  );
}
