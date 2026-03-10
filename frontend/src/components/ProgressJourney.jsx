import React, { useEffect, useState } from "react";
import API from "../api.js";

const STAGES = [
  {
    id: "beginner",
    name: "Beginner Island",
    icon: "\uD83C\uDFDD\uFE0F",
    description: "Your journey begins here. Building foundations.",
    minWorkouts: 0,
    color: "#00d4ff",
    gradient: "linear-gradient(135deg, #00d4ff, #0099ff)",
  },
  {
    id: "explorer",
    name: "Explorer's Path",
    icon: "\uD83E\uDDED",
    description: "Getting comfortable with routines.",
    minWorkouts: 5,
    color: "#a855f7",
    gradient: "linear-gradient(135deg, #a855f7, #6366f1)",
  },
  {
    id: "strength",
    name: "Strength Valley",
    icon: "\u26F0\uFE0F",
    description: "Real gains are happening. Keep pushing!",
    minWorkouts: 15,
    color: "#ff6b35",
    gradient: "linear-gradient(135deg, #ff6b35, #ffd700)",
  },
  {
    id: "warrior",
    name: "Warrior Ridge",
    icon: "\u2694\uFE0F",
    description: "You're becoming unstoppable.",
    minWorkouts: 30,
    color: "#ff4757",
    gradient: "linear-gradient(135deg, #ff4757, #ff6b9d)",
  },
  {
    id: "athlete",
    name: "Athlete Mountain",
    icon: "\uD83C\uDFD4\uFE0F",
    description: "Peak performance. You're an elite athlete.",
    minWorkouts: 50,
    color: "#00ff88",
    gradient: "linear-gradient(135deg, #00ff88, #00d4ff)",
  },
];

const ProgressJourney = () => {
  const [totalWorkouts, setTotalWorkouts] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get("/progress/summary");
        setTotalWorkouts(data.workouts ? data.workouts.length : 0);
      } catch (err) {
        // Use demo data if API unavailable
        setTotalWorkouts(8);
      }
      setLoaded(true);
    };
    load();
  }, []);

  const currentStageIdx = STAGES.reduce((acc, stage, idx) => {
    return totalWorkouts >= stage.minWorkouts ? idx : acc;
  }, 0);

  const currentStage = STAGES[currentStageIdx];
  const nextStage = STAGES[currentStageIdx + 1];
  const progressToNext = nextStage
    ? Math.min(
        100,
        Math.round(
          ((totalWorkouts - currentStage.minWorkouts) /
            (nextStage.minWorkouts - currentStage.minWorkouts)) *
            100
        )
      )
    : 100;

  if (!loaded) return null;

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
        <span style={{ fontSize: 14 }}>{"\uD83D\uDDFA\uFE0F"}</span>
        <span
          style={{
            fontSize: 11,
            color: "#64748b",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            fontWeight: 600,
          }}
        >
          Your Fitness Journey
        </span>
      </div>

      {/* Current stage highlight */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 24,
          padding: "18px 20px",
          background: `${currentStage.color}10`,
          border: `1px solid ${currentStage.color}30`,
          borderRadius: 18,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: currentStage.gradient,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            flexShrink: 0,
            boxShadow: `0 4px 20px ${currentStage.color}40`,
          }}
        >
          {currentStage.icon}
        </div>
        <div>
          <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Current Stage
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#f0f4ff" }}>{currentStage.name}</div>
          <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 2 }}>{currentStage.description}</div>
        </div>
      </div>

      {/* Progress to next stage */}
      {nextStage && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: "#94a3b8" }}>
              Progress to {nextStage.name}
            </span>
            <span style={{ fontSize: 12, color: currentStage.color, fontWeight: 700 }}>
              {progressToNext}%
            </span>
          </div>
          <div
            style={{
              height: 8,
              borderRadius: 4,
              background: "rgba(100, 120, 180, 0.1)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progressToNext}%`,
                borderRadius: 4,
                background: currentStage.gradient,
                transition: "width 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow: `0 0 10px ${currentStage.color}50`,
              }}
            />
          </div>
          <div style={{ fontSize: 11, color: "#64748b", marginTop: 6 }}>
            {totalWorkouts} workouts completed &middot; {nextStage.minWorkouts - totalWorkouts} more to reach {nextStage.name}
          </div>
        </div>
      )}

      {/* Journey path */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {STAGES.map((stage, idx) => {
          const isCompleted = idx < currentStageIdx;
          const isCurrent = idx === currentStageIdx;
          const isLocked = idx > currentStageIdx;

          return (
            <div key={stage.id}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: isCurrent ? `${stage.color}08` : "transparent",
                  border: isCurrent ? `1px solid ${stage.color}20` : "1px solid transparent",
                  opacity: isLocked ? 0.4 : 1,
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: isLocked ? "rgba(100, 120, 180, 0.1)" : stage.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    flexShrink: 0,
                    boxShadow: isLocked ? "none" : `0 2px 10px ${stage.color}30`,
                  }}
                >
                  {isLocked ? "\uD83D\uDD12" : isCompleted ? "\u2705" : stage.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: isCurrent ? 700 : 500,
                      color: isLocked ? "#64748b" : "#f0f4ff",
                    }}
                  >
                    {stage.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>
                    {stage.minWorkouts} workouts to unlock
                  </div>
                </div>
                {isCurrent && (
                  <span
                    style={{
                      fontSize: 10,
                      padding: "3px 8px",
                      borderRadius: 6,
                      background: `${stage.color}20`,
                      color: stage.color,
                      fontWeight: 600,
                    }}
                  >
                    YOU ARE HERE
                  </span>
                )}
                {isCompleted && (
                  <span style={{ fontSize: 10, color: "#00ff88", fontWeight: 600 }}>COMPLETED</span>
                )}
              </div>
              {idx < STAGES.length - 1 && (
                <div
                  style={{
                    width: 2,
                    height: 16,
                    marginLeft: 31,
                    background: isCompleted || isCurrent
                      ? `linear-gradient(to bottom, ${stage.color}, ${STAGES[idx + 1].color})`
                      : "rgba(100, 120, 180, 0.1)",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* AI message */}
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
        {nextStage
          ? `You're doing great at ${currentStage.name}! Just ${nextStage.minWorkouts - totalWorkouts} more workouts to reach ${nextStage.name}. Keep the momentum going!`
          : "Incredible! You've reached the peak — Athlete Mountain! You're truly elite. Keep maintaining this amazing discipline!"}
      </div>
    </div>
  );
};

export default ProgressJourney;
