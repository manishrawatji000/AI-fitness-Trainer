// src/pages/Progress.jsx
import React, { useEffect, useState } from "react";
import API from "../api.js";
import ProgressJourney from "../components/ProgressJourney.jsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Progress = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get("/progress/summary");
        const map = {};

        data.workouts.forEach((w) => {
          const d = new Date(w.date).toLocaleDateString();
          if (!map[d]) map[d] = { date: d, caloriesBurned: 0, protein: 0 };
          map[d].caloriesBurned += w.estimatedCalories || 50;
        });

        data.meals.forEach((m) => {
          const d = new Date(m.date).toLocaleDateString();
          if (!map[d]) map[d] = { date: d, caloriesBurned: 0, protein: 0 };
          map[d].protein += m.protein || 0;
        });

        const arr = Object.values(map).sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );
        setData(arr);
      } catch (err) {
        console.error(err);
        setError("Could not load progress data (check /progress backend route).");
      }
    };

    load();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Gamified Journey */}
      <ProgressJourney />

      {/* Charts */}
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
          <span style={{ fontSize: 14 }}>{"\uD83D\uDCC8"}</span>
          <span
            style={{
              fontSize: 11,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              fontWeight: 600,
            }}
          >
            Detailed Analytics
          </span>
        </div>

        {error && <p className="error-text">{error}</p>}

        {data.length === 0 ? (
          <div
            style={{
              padding: "24px",
              textAlign: "center",
              color: "#94a3b8",
              fontSize: 14,
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 12 }}>{"\uD83D\uDCCA"}</div>
            <p>No data yet. Complete workouts and log meals to see your trends here.</p>
          </div>
        ) : (
          <>
            <div className="section-label">Calories Burned</div>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 120, 180, 0.1)" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(10, 17, 40, 0.95)",
                      border: "1px solid rgba(100, 120, 180, 0.2)",
                      borderRadius: 12,
                      color: "#f0f4ff",
                      fontSize: 12,
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="caloriesBurned"
                    stroke="#ff6b35"
                    strokeWidth={2}
                    dot={{ fill: "#ff6b35", r: 4 }}
                    activeDot={{ r: 6, fill: "#ff4757" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="section-label" style={{ marginTop: 24 }}>
              Protein Intake
            </div>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 120, 180, 0.1)" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(10, 17, 40, 0.95)",
                      border: "1px solid rgba(100, 120, 180, 0.2)",
                      borderRadius: 12,
                      color: "#f0f4ff",
                      fontSize: 12,
                    }}
                  />
                  <Legend />
                  <Bar dataKey="protein" fill="#00d4ff" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Progress;
