// src/pages/Workout.jsx
import React, { useState } from "react";
import PoseWorkout from "../components/PoseWorkout.jsx";
import WorkoutCards from "../components/WorkoutCards.jsx";
import VoiceControl from "../components/VoiceControl.jsx";

const Workout = () => {
  const [mode, setMode] = useState("cards"); // "cards" | "live"
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  const handleSelectWorkout = (workout) => {
    setSelectedWorkout(workout);
    setMode("live");
  };

  const handleVoiceCommand = (action) => {
    switch (action) {
      case "pause":
        // Could integrate with PoseWorkout pause
        break;
      case "resume":
        break;
      default:
        break;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Voice Control */}
      <VoiceControl onCommand={handleVoiceCommand} />

      {mode === "cards" ? (
        <>
          {/* Gamified Workout Cards */}
          <WorkoutCards onSelectWorkout={handleSelectWorkout} />
        </>
      ) : (
        <>
          {/* Active workout header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 20px",
              background: "linear-gradient(145deg, rgba(10, 17, 40, 0.95), rgba(15, 25, 55, 0.85))",
              borderRadius: 18,
              border: "1px solid rgba(0, 255, 136, 0.2)",
              boxShadow: "0 0 20px rgba(0, 255, 136, 0.1)",
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                Active Workout
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#f0f4ff", marginTop: 2 }}>
                {selectedWorkout ? selectedWorkout.title : "AI Trainer Session"}
              </div>
            </div>
            <button
              onClick={() => { setMode("cards"); setSelectedWorkout(null); }}
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                border: "1px solid rgba(100, 120, 180, 0.2)",
                background: "rgba(10, 17, 40, 0.8)",
                color: "#f0f4ff",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.25s ease",
              }}
            >
              {"\u2190"} Back to Challenges
            </button>
          </div>

          {/* Live Pose Workout */}
          <div
            style={{
              background: "linear-gradient(145deg, rgba(10, 17, 40, 0.95), rgba(15, 25, 55, 0.85))",
              borderRadius: 24,
              padding: 28,
              border: "1px solid rgba(100, 120, 180, 0.15)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div className="badge">
                <span className="badge-dot" />
                AI Pose Detection Active
              </div>
            </div>
            <PoseWorkout />
          </div>
        </>
      )}
    </div>
  );
};

export default Workout;
