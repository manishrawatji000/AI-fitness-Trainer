import React, { useState, useEffect, useRef } from "react";

const GREETINGS = [
  "Good morning! Ready for a 10-minute fat burn session?",
  "Hey there! Your body is warmed up from yesterday. Let's build on that momentum!",
  "Welcome back! I noticed you've been consistent this week. That's real progress!",
  "Let's crush it today! I've got a perfect workout plan ready for you.",
  "Your muscles have recovered well. Time to push a little harder today!",
];

const getGreeting = () => {
  const hour = new Date().getHours();
  let timeGreeting = "Good evening";
  if (hour < 12) timeGreeting = "Good morning";
  else if (hour < 17) timeGreeting = "Good afternoon";

  const randomMsg = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
  return `${timeGreeting}! ${randomMsg}`;
};

const TypingText = ({ text, speed = 30 }) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span>
      {displayed}
      {!done && (
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: 18,
            background: "#00ff88",
            marginLeft: 2,
            animation: "pulse 1s ease-in-out infinite",
            verticalAlign: "text-bottom",
          }}
        />
      )}
    </span>
  );
};

const AICoach = ({ onAction }) => {
  const [greeting] = useState(getGreeting);
  const avatarRef = useRef(null);

  const actions = [
    { label: "Start Workout", icon: "\u26A1", key: "workout", gradient: "linear-gradient(135deg, #00ff88, #00d4ff)" },
    { label: "Change Plan", icon: "\uD83D\uDCCB", key: "plan", gradient: "linear-gradient(135deg, #a855f7, #6366f1)" },
    { label: "Quick Stretch", icon: "\uD83E\uDDD8", key: "stretch", gradient: "linear-gradient(135deg, #ff6b35, #ffd700)" },
  ];

  return (
    <div
      style={{
        background: "linear-gradient(145deg, rgba(10, 17, 40, 0.95), rgba(15, 25, 55, 0.85))",
        borderRadius: 24,
        padding: 32,
        border: "1px solid rgba(100, 120, 180, 0.15)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow effects */}
      <div
        style={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 255, 136, 0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: -60,
          width: 160,
          height: 160,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 212, 255, 0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* AI Avatar */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div
            ref={avatarRef}
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              background: "linear-gradient(135deg, #00ff88, #00d4ff)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              boxShadow: "0 0 30px rgba(0, 255, 136, 0.3), 0 8px 20px rgba(0, 0, 0, 0.3)",
              animation: "glow 3s ease-in-out infinite",
              flexShrink: 0,
            }}
          >
            <span role="img" aria-label="robot">{"\uD83E\uDD16"}</span>
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#f0f4ff" }}>
              FitAI Coach
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#00ff88",
                  boxShadow: "0 0 8px rgba(0, 255, 136, 0.5)",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              <span style={{ fontSize: 11, color: "#64748b", fontWeight: 500 }}>Online &middot; Your personal trainer</span>
            </div>
          </div>
        </div>

        {/* Chat bubble */}
        <div
          style={{
            background: "rgba(0, 255, 136, 0.06)",
            border: "1px solid rgba(0, 255, 136, 0.15)",
            borderRadius: "4px 18px 18px 18px",
            padding: "18px 22px",
            marginBottom: 28,
            fontSize: 16,
            lineHeight: 1.6,
            color: "#e2e8f0",
            fontWeight: 500,
          }}
        >
          <TypingText text={greeting} speed={25} />
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {actions.map((action) => (
            <button
              key={action.key}
              onClick={() => onAction(action.key)}
              style={{
                flex: "1 1 140px",
                padding: "16px 20px",
                borderRadius: 16,
                border: "1px solid rgba(100, 120, 180, 0.2)",
                background: "rgba(10, 17, 40, 0.8)",
                color: "#f0f4ff",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: "inherit",
                fontSize: 14,
                fontWeight: 600,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(0, 255, 136, 0.3)";
                e.currentTarget.style.background = "rgba(0, 255, 136, 0.06)";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(0, 255, 136, 0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(100, 120, 180, 0.2)";
                e.currentTarget.style.background = "rgba(10, 17, 40, 0.8)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: action.gradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                {action.icon}
              </span>
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AICoach;
