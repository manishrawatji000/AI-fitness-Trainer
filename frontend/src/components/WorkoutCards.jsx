import React, { useState } from "react";

const WORKOUTS = [
  {
    id: "mountain",
    title: "Mountain Climb Challenge",
    icon: "\uD83E\uDDD7",
    time: "12 min",
    difficulty: "Hard",
    calories: "180 kcal",
    gradient: "linear-gradient(135deg, #ff6b35, #ff4757)",
    shadow: "rgba(255, 107, 53, 0.3)",
    aiNote: "Great for building endurance and core strength.",
    exercises: ["Mountain Climbers", "Burpees", "Plank Hold", "High Knees"],
  },
  {
    id: "fatburn",
    title: "Fat Burn Blast",
    icon: "\uD83D\uDD25",
    time: "10 min",
    difficulty: "Medium",
    calories: "150 kcal",
    gradient: "linear-gradient(135deg, #ff4757, #ff6b9d)",
    shadow: "rgba(255, 71, 87, 0.3)",
    aiNote: "Optimized HIIT sequence for maximum calorie burn.",
    exercises: ["Jumping Jacks", "Squat Jumps", "Bicycle Crunches", "Sprint in Place"],
  },
  {
    id: "energy",
    title: "5 Min Energy Boost",
    icon: "\u26A1",
    time: "5 min",
    difficulty: "Easy",
    calories: "60 kcal",
    gradient: "linear-gradient(135deg, #ffd700, #ff6b35)",
    shadow: "rgba(255, 215, 0, 0.3)",
    aiNote: "Perfect quick pick-me-up when you need a burst of energy.",
    exercises: ["Arm Circles", "Jumping Jacks", "Toe Touches", "Power Squats"],
  },
  {
    id: "strength",
    title: "Strength Builder",
    icon: "\uD83D\uDCAA",
    time: "20 min",
    difficulty: "Hard",
    calories: "220 kcal",
    gradient: "linear-gradient(135deg, #00d4ff, #a855f7)",
    shadow: "rgba(0, 212, 255, 0.3)",
    aiNote: "Focus on compound movements for full body strength.",
    exercises: ["Push-ups", "Squats", "Lunges", "Plank to Push-up"],
  },
  {
    id: "yoga",
    title: "Zen Flow",
    icon: "\uD83E\uDDD8",
    time: "15 min",
    difficulty: "Easy",
    calories: "80 kcal",
    gradient: "linear-gradient(135deg, #a855f7, #6366f1)",
    shadow: "rgba(168, 85, 247, 0.3)",
    aiNote: "Calming yoga flow to improve flexibility and reduce stress.",
    exercises: ["Sun Salutation", "Warrior Pose", "Tree Pose", "Child's Pose"],
  },
  {
    id: "hiit",
    title: "HIIT Inferno",
    icon: "\uD83C\uDF1F",
    time: "15 min",
    difficulty: "Extreme",
    calories: "250 kcal",
    gradient: "linear-gradient(135deg, #00ff88, #00d4ff)",
    shadow: "rgba(0, 255, 136, 0.3)",
    aiNote: "Maximum intensity intervals for elite fat burning.",
    exercises: ["Burpee Tuck Jumps", "Sprint Intervals", "Box Jumps", "Battle Ropes"],
  },
];

const difficultyColor = (d) => {
  switch (d) {
    case "Easy": return "#00ff88";
    case "Medium": return "#ffd700";
    case "Hard": return "#ff6b35";
    case "Extreme": return "#ff4757";
    default: return "#94a3b8";
  }
};

const WorkoutCards = ({ onSelectWorkout }) => {
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
        <span style={{ fontSize: 14 }}>{"\uD83C\uDFAE"}</span>
        <span
          style={{
            fontSize: 11,
            color: "#64748b",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            fontWeight: 600,
          }}
        >
          Workout Challenges
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
        }}
      >
        {WORKOUTS.map((w, idx) => (
          <div
            key={w.id}
            onClick={() => setExpanded(expanded === w.id ? null : w.id)}
            style={{
              background: "linear-gradient(145deg, rgba(10, 17, 40, 0.95), rgba(15, 25, 55, 0.85))",
              borderRadius: 20,
              padding: 22,
              border: expanded === w.id ? `1px solid ${w.shadow}` : "1px solid rgba(100, 120, 180, 0.15)",
              boxShadow: expanded === w.id ? `0 0 30px ${w.shadow}` : "0 8px 32px rgba(0, 0, 0, 0.3)",
              cursor: "pointer",
              transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
              animation: `cardFloat 0.5s ease both`,
              animationDelay: `${idx * 0.08}s`,
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              if (expanded !== w.id) {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 12px 40px ${w.shadow}`;
              }
            }}
            onMouseLeave={(e) => {
              if (expanded !== w.id) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.3)";
              }
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  background: w.gradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  flexShrink: 0,
                  boxShadow: `0 4px 15px ${w.shadow}`,
                }}
              >
                {w.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#f0f4ff" }}>{w.title}</div>
                <div style={{ display: "flex", gap: 12, marginTop: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, color: "#94a3b8" }}>{"\u23F1\uFE0F"} {w.time}</span>
                  <span style={{ fontSize: 11, color: difficultyColor(w.difficulty), fontWeight: 600 }}>
                    {w.difficulty}
                  </span>
                  <span style={{ fontSize: 11, color: "#ff6b35" }}>{"\uD83D\uDD25"} {w.calories}</span>
                </div>
              </div>
            </div>

            {/* AI recommendation */}
            <div
              style={{
                marginTop: 12,
                fontSize: 12,
                color: "#94a3b8",
                lineHeight: 1.4,
                padding: "8px 10px",
                background: "rgba(0, 255, 136, 0.04)",
                borderRadius: 10,
                border: "1px solid rgba(0, 255, 136, 0.08)",
              }}
            >
              <span style={{ color: "#00ff88", fontWeight: 600 }}>AI: </span>
              {w.aiNote}
            </div>

            {/* Expanded content */}
            {expanded === w.id && (
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: "1px solid rgba(100, 120, 180, 0.15)",
                  animation: "slideUp 0.3s ease both",
                }}
              >
                <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
                  Exercises
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {w.exercises.map((ex, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: 13,
                        color: "#e2e8f0",
                        padding: "6px 10px",
                        background: "rgba(100, 120, 180, 0.06)",
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span style={{ color: "#00ff88", fontSize: 12, fontWeight: 700 }}>{i + 1}</span>
                      {ex}
                    </div>
                  ))}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectWorkout(w);
                  }}
                  style={{
                    marginTop: 14,
                    width: "100%",
                    padding: "12px",
                    borderRadius: 12,
                    border: "none",
                    background: w.gradient,
                    color: "#050a18",
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    boxShadow: `0 4px 20px ${w.shadow}`,
                    transition: "all 0.25s ease",
                  }}
                >
                  Start Challenge
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutCards;
