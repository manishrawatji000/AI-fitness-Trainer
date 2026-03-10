// src/pages/Dashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import AICoach from "../components/AICoach.jsx";
import EnergyRings from "../components/EnergyRings.jsx";
import MoodSelector from "../components/MoodSelector.jsx";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleCoachAction = (action) => {
    switch (action) {
      case "workout":
        navigate("/workout");
        break;
      case "plan":
        navigate("/diet");
        break;
      case "stretch":
        navigate("/workout");
        break;
      default:
        break;
    }
  };

  const handleMoodWorkout = () => {
    navigate("/workout");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* AI Coach — center of the interface */}
      <AICoach onAction={handleCoachAction} />

      {/* Energy Rings */}
      <EnergyRings
        calories={1540}
        caloriesGoal={2200}
        workouts={3}
        workoutsGoal={5}
        recovery={78}
      />

      {/* Mood-Based Workout Selection */}
      <MoodSelector onSelectWorkout={handleMoodWorkout} />
    </div>
  );
};

export default Dashboard;
