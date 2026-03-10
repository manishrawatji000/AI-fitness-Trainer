import React, { useEffect, useState } from "react";

const Ring = ({ size, strokeWidth, progress, color, gradientId, label, icon, value, unit }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(circumference - (progress / 100) * circumference);
    }, 300);
    return () => clearTimeout(timer);
  }, [progress, circumference]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color[0]} />
              <stop offset="100%" stopColor={color[1]} />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(100, 120, 180, 0.1)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
              filter: `drop-shadow(0 0 8px ${color[0]}50)`,
            }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontSize: size * 0.2, lineHeight: 1 }}>{icon}</span>
          <span
            style={{
              fontSize: size * 0.22,
              fontWeight: 800,
              color: color[0],
              lineHeight: 1.2,
              marginTop: 2,
            }}
          >
            {value}
          </span>
          <span style={{ fontSize: size * 0.09, color: "#94a3b8", fontWeight: 500 }}>{unit}</span>
        </div>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#f0f4ff" }}>{label}</div>
        <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{progress}% complete</div>
      </div>
    </div>
  );
};

const EnergyRings = ({ calories = 1540, caloriesGoal = 2200, workouts = 3, workoutsGoal = 5, recovery = 78 }) => {
  const calProgress = Math.min(100, Math.round((calories / caloriesGoal) * 100));
  const strProgress = Math.min(100, Math.round((workouts / workoutsGoal) * 100));
  const healthProgress = Math.min(100, recovery);

  const remaining = caloriesGoal - calories;
  const getMessage = () => {
    if (calProgress >= 100) return "Amazing! You crushed today's calorie goal!";
    if (calProgress >= 70) return `You're ${calProgress}% there! A quick 5-min HIIT will finish it.`;
    if (calProgress >= 40) return `Good progress! ${remaining} kcal to go. Keep pushing!`;
    return "Let's get moving! Your energy rings are waiting to be filled.";
  };

  return (
    <div
      style={{
        background: "linear-gradient(145deg, rgba(10, 17, 40, 0.95), rgba(15, 25, 55, 0.85))",
        borderRadius: 24,
        padding: 28,
        border: "1px solid rgba(100, 120, 180, 0.15)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
        <span style={{ fontSize: 14 }}>&#x1F3AF;</span>
        <span style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 600 }}>
          Today&apos;s Energy Rings
        </span>
      </div>

      <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 20 }}>
        <Ring
          size={130}
          strokeWidth={10}
          progress={calProgress}
          color={["#ff6b35", "#ff4757"]}
          gradientId="fireRing"
          label="Energy"
          icon="&#x1F525;"
          value={calories}
          unit="kcal"
        />
        <Ring
          size={130}
          strokeWidth={10}
          progress={strProgress}
          color={["#00d4ff", "#a855f7"]}
          gradientId="strengthRing"
          label="Strength"
          icon="&#x1F4AA;"
          value={`${workouts}/${workoutsGoal}`}
          unit="workouts"
        />
        <Ring
          size={130}
          strokeWidth={10}
          progress={healthProgress}
          color={["#ff4757", "#ff6b9d"]}
          gradientId="healthRing"
          label="Recovery"
          icon="&#x2764;&#xFE0F;"
          value={`${recovery}%`}
          unit="score"
        />
      </div>

      <div
        style={{
          marginTop: 20,
          padding: "14px 18px",
          background: "rgba(0, 255, 136, 0.06)",
          border: "1px solid rgba(0, 255, 136, 0.15)",
          borderRadius: 14,
          fontSize: 13,
          color: "#94a3b8",
          lineHeight: 1.5,
        }}
      >
        <span style={{ color: "#00ff88", fontWeight: 600 }}>AI Coach: </span>
        {getMessage()}
      </div>
    </div>
  );
};

export default EnergyRings;
