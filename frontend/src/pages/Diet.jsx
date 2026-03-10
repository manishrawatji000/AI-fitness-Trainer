// src/pages/Diet.jsx
import React, { useState } from "react";
import API from "../api.js";

const Diet = () => {
  const [metrics, setMetrics] = useState({
    age: "",
    gender: "male",
    heightCm: "",
    weightKg: "",
    activityLevel: "moderate",
    goal: "maintain",
  });
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState("");

  const onChange = (e) =>
    setMetrics((m) => ({ ...m, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await API.post("/diet/save-metrics", {
        ...metrics,
        age: Number(metrics.age),
        heightCm: Number(metrics.heightCm),
        weightKg: Number(metrics.weightKg),
      });
      const { data } = await API.get("/diet/plan");
      setPlan(data);
    } catch (err) {
      setError(err.response?.data?.message || "Error generating diet plan");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* AI Coach note */}
      <div
        style={{
          padding: "14px 18px",
          background: "rgba(0, 255, 136, 0.06)",
          border: "1px solid rgba(0, 255, 136, 0.15)",
          borderRadius: 14,
          fontSize: 13,
          color: "#94a3b8",
          lineHeight: 1.5,
        }}
      >
        <span style={{ color: "#00ff88", fontWeight: 600 }}>{"\uD83E\uDD16"} AI Coach: </span>
        Tell me about yourself and I&apos;ll create a personalized nutrition plan with exact macros and meal suggestions.
      </div>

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
          <span style={{ fontSize: 14 }}>{"\uD83C\uDF4E"}</span>
          <span
            style={{
              fontSize: 11,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              fontWeight: 600,
            }}
          >
            Personalized Diet Plan
          </span>
        </div>

        {error && <p className="error-text">{error}</p>}

        <form
          onSubmit={onSubmit}
          className="grid-2"
          style={{ alignItems: "flex-start" }}
        >
          <div style={{ maxWidth: 380 }}>
            <div className="form-group">
              <label className="form-label">Age</label>
              <input
                className="form-input"
                name="age"
                value={metrics.age}
                onChange={onChange}
                placeholder="e.g. 25"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Gender</label>
              <select
                className="form-select"
                name="gender"
                value={metrics.gender}
                onChange={onChange}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Height (cm)</label>
              <input
                className="form-input"
                name="heightCm"
                value={metrics.heightCm}
                onChange={onChange}
                placeholder="e.g. 175"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Weight (kg)</label>
              <input
                className="form-input"
                name="weightKg"
                value={metrics.weightKg}
                onChange={onChange}
                placeholder="e.g. 70"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Activity level</label>
              <select
                className="form-select"
                name="activityLevel"
                value={metrics.activityLevel}
                onChange={onChange}
              >
                <option value="sedentary">Sedentary</option>
                <option value="light">Light</option>
                <option value="moderate">Moderate</option>
                <option value="active">Active</option>
                <option value="very_active">Very active</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Goal</label>
              <select
                className="form-select"
                name="goal"
                value={metrics.goal}
                onChange={onChange}
              >
                <option value="lose">Lose fat</option>
                <option value="maintain">Maintain</option>
                <option value="gain">Gain muscle</option>
              </select>
            </div>
            <button className="btn-primary" type="submit" style={{ width: "100%" }}>
              {"\u26A1"} Generate AI Diet Plan
            </button>
          </div>

          {plan && (
            <div style={{ animation: "slideUp 0.4s ease both" }}>
              <div className="section-label">Daily targets</div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: 10,
                  marginTop: 8,
                  marginBottom: 16,
                }}
              >
                {[
                  { label: "Calories", value: `${plan.dietPlan.calories}`, unit: "kcal", color: "#ff6b35" },
                  { label: "Protein", value: `${plan.dietPlan.macros.protein}`, unit: "g", color: "#00d4ff" },
                  { label: "Carbs", value: `${plan.dietPlan.macros.carbs}`, unit: "g", color: "#00ff88" },
                  { label: "Fats", value: `${plan.dietPlan.macros.fats}`, unit: "g", color: "#a855f7" },
                ].map((m) => (
                  <div
                    key={m.label}
                    style={{
                      padding: "12px 14px",
                      borderRadius: 14,
                      background: `${m.color}08`,
                      border: `1px solid ${m.color}25`,
                    }}
                  >
                    <div style={{ fontSize: 10, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      {m.label}
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: m.color, lineHeight: 1.2, marginTop: 2 }}>
                      {m.value}
                      <span style={{ fontSize: 12, fontWeight: 500, color: "#94a3b8", marginLeft: 4 }}>{m.unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="section-label">Meal Plan</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                {plan.dietPlan.meals.map((meal) => (
                  <div
                    key={meal.name}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 14,
                      border: "1px solid rgba(100, 120, 180, 0.15)",
                      background: "rgba(100, 120, 180, 0.04)",
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#f0f4ff", marginBottom: 6 }}>
                      {meal.name}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {meal.items.map((item) => (
                        <span
                          key={item}
                          style={{
                            fontSize: 11,
                            padding: "4px 10px",
                            borderRadius: 8,
                            background: "rgba(0, 255, 136, 0.06)",
                            border: "1px solid rgba(0, 255, 136, 0.1)",
                            color: "#e2e8f0",
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Diet;
