import React, { useState } from "react";

const MOODS = [
  {
    id: "tired",
    icon: "\uD83D\uDE34",
    label: "Tired",
    color: "#a855f7",
    gradient: "linear-gradient(135deg, #a855f7, #6366f1)",
    workout: {
      title: "Gentle Recovery Flow",
      description: "Light stretching and breathing exercises to restore your energy without overexerting.",
      duration: "10 min",
      intensity: "Low",
      exercises: ["Gentle Stretching", "Deep Breathing", "Foam Rolling", "Light Yoga"],
    },
  },
  {
    id: "normal",
    icon: "\uD83D\uDE10",
    label: "Normal",
    color: "#00d4ff",
    gradient: "linear-gradient(135deg, #00d4ff, #0099ff)",
    workout: {
      title: "Balanced Training",
      description: "A well-rounded workout to maintain your fitness level and build consistency.",
      duration: "20 min",
      intensity: "Medium",
      exercises: ["Warm-up Jog", "Push-ups", "Squats", "Cool-down Stretch"],
    },
  },
  {
    id: "energetic",
    icon: "\u26A1",
    label: "Energetic",
    color: "#00ff88",
    gradient: "linear-gradient(135deg, #00ff88, #00d4ff)",
    workout: {
      title: "Power HIIT Session",
      description: "Channel that energy into an intense HIIT workout for maximum gains!",
      duration: "25 min",
      intensity: "High",
      exercises: ["Burpees", "Box Jumps", "Sprint Intervals", "Mountain Climbers"],
    },
  },
  {
    id: "stressed",
    icon: "\uD83D\uDE24",
    label: "Stressed",
    color: "#ff6b35",
    gradient: "linear-gradient(135deg, #ff6b35, #ffd700)",
    workout: {
      title: "Stress Relief Yoga",
      description: "Let's release that tension. A calming yoga flow to clear your mind and relax your body.",
      duration: "15 min",
      intensity: "Low",
      exercises: ["Child's Pose", "Cat-Cow Stretch", "Warrior II", "Savasana"],
    },
  },
];

const intensityColor = (i) => {
  switch (i) {
    case "Low": return "#a855f7";
    case "Medium": return "#00d4ff";
    case "High": return "#00ff88";
    default: return "#94a3b8";
  }
};

const MoodSelector = ({ onSelectWorkout }) => {
  const [selected, setSelected] = useState(null);
  const mood = MOODS.find((m) => m.id === selected);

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
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <span style={{ fontSize: 14 }}>{"\uD83E\uDDE0"}</span>
        <span
          style={{
            fontSize: 11,
            color: "#64748b",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            fontWeight: 600,
          }}
        >
          Mood Check
        </span>
      </div>
      <h3 style={{ fontSize: 20, fontWeight: 800, color: "#f0f4ff", marginBottom: 20 }}>
        How are you feeling today?
      </h3>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
        {MOODS.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelected(m.id)}
            style={{
              flex: "1 1 100px",
              padding: "18px 12px",
              borderRadius: 16,
              border: selected === m.id
                ? `2px solid ${m.color}`
                : "1px solid rgba(100, 120, 180, 0.15)",
              background: selected === m.id
                ? `${m.color}12`
                : "rgba(10, 17, 40, 0.8)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              fontFamily: "inherit",
              boxShadow: selected === m.id ? `0 0 25px ${m.color}40` : "none",
              transform: selected === m.id ? "scale(1.05)" : "scale(1)",
            }}
            onMouseEnter={(e) => {
              if (selected !== m.id) {
                e.currentTarget.style.borderColor = `${m.color}50`;
                e.currentTarget.style.transform = "scale(1.03)";
              }
            }}
            onMouseLeave={(e) => {
              if (selected !== m.id) {
                e.currentTarget.style.borderColor = "rgba(100, 120, 180, 0.15)";
                e.currentTarget.style.transform = "scale(1)";
              }
            }}
          >
            <span style={{ fontSize: 32 }}>{m.icon}</span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: selected === m.id ? m.color : "#94a3b8",
              }}
            >
              {m.label}
            </span>
          </button>
        ))}
      </div>

      {/* AI Recommendation */}
      {mood && (
        <div
          style={{
            animation: "slideUp 0.4s ease both",
            background: "rgba(0, 0, 0, 0.2)",
            borderRadius: 18,
            padding: 22,
            border: `1px solid ${mood.color}30`,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: "#94a3b8",
              marginBottom: 10,
              lineHeight: 1.5,
            }}
          >
            <span style={{ color: "#00ff88", fontWeight: 600 }}>AI Coach: </span>
            {selected === "stressed"
              ? "I can see you're stressed. Let's release that tension together."
              : selected === "tired"
              ? "Rest is important! Let's do something gentle to help you recover."
              : selected === "energetic"
              ? "Love that energy! Let's channel it into something powerful."
              : "Sounds good! Let's keep the momentum going with a solid session."}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: mood.gradient,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                flexShrink: 0,
                boxShadow: `0 4px 15px ${mood.color}50`,
              }}
            >
              {mood.icon}
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#f0f4ff" }}>{mood.workout.title}</div>
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{mood.workout.description}</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 16, marginBottom: 14 }}>
            <span style={{ fontSize: 12, color: "#94a3b8" }}>
              {"\u23F1\uFE0F"} {mood.workout.duration}
            </span>
            <span style={{ fontSize: 12, color: intensityColor(mood.workout.intensity), fontWeight: 600 }}>
              {mood.workout.intensity} intensity
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
            {mood.workout.exercises.map((ex, i) => (
              <span
                key={i}
                style={{
                  fontSize: 11,
                  padding: "5px 10px",
                  borderRadius: 8,
                  background: "rgba(100, 120, 180, 0.08)",
                  border: "1px solid rgba(100, 120, 180, 0.12)",
                  color: "#e2e8f0",
                }}
              >
                {ex}
              </span>
            ))}
          </div>

          <button
            onClick={() => onSelectWorkout(mood.workout)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 12,
              border: "none",
              background: mood.gradient,
              color: "#050a18",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              fontFamily: "inherit",
              boxShadow: `0 4px 20px ${mood.color}50`,
              transition: "all 0.25s ease",
            }}
          >
            Start {mood.workout.title}
          </button>
        </div>
      )}
    </div>
  );
};

export default MoodSelector;
