import React, { useState, useEffect, useCallback } from "react";

const NOTIFICATIONS = [
  {
    id: 1,
    icon: "\uD83E\uDDD8",
    message: "You've been sitting for a while. Let's do a quick stretch!",
    type: "reminder",
    color: "#a855f7",
  },
  {
    id: 2,
    icon: "\uD83D\uDD25",
    message: "You're 2 workouts away from beating last week's record!",
    type: "motivation",
    color: "#ff6b35",
  },
  {
    id: 3,
    icon: "\uD83C\uDFC6",
    message: "Amazing consistency! You've worked out 3 days in a row.",
    type: "achievement",
    color: "#ffd700",
  },
  {
    id: 4,
    icon: "\uD83D\uDCAA",
    message: "Your strength has improved 15% this month. Keep it up!",
    type: "progress",
    color: "#00d4ff",
  },
  {
    id: 5,
    icon: "\u2764\uFE0F",
    message: "Great recovery score today! Your body is ready for action.",
    type: "health",
    color: "#ff4757",
  },
  {
    id: 6,
    icon: "\u26A1",
    message: "Perfect time for a workout! Your energy levels peak around now.",
    type: "suggestion",
    color: "#00ff88",
  },
];

const SmartNotifications = () => {
  const [visible, setVisible] = useState([]);
  const [dismissed, setDismissed] = useState([]);

  const showNotification = useCallback(() => {
    const available = NOTIFICATIONS.filter(
      (n) => !visible.some((v) => v.id === n.id) && !dismissed.includes(n.id)
    );
    if (available.length === 0) return;

    const notif = available[Math.floor(Math.random() * available.length)];
    setVisible((prev) => [...prev, { ...notif, timestamp: Date.now() }]);

    // Auto-dismiss after 8 seconds
    setTimeout(() => {
      setVisible((prev) => prev.filter((v) => v.id !== notif.id));
    }, 8000);
  }, [visible, dismissed]);

  useEffect(() => {
    // Show first notification after 3 seconds
    const timer1 = setTimeout(() => showNotification(), 3000);
    // Show second after 12 seconds
    const timer2 = setTimeout(() => showNotification(), 12000);
    // Show third after 25 seconds
    const timer3 = setTimeout(() => showNotification(), 25000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [showNotification]);

  const dismiss = (id) => {
    setVisible((prev) => prev.filter((v) => v.id !== id));
    setDismissed((prev) => [...prev, id]);
  };

  if (visible.length === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 76,
        right: 20,
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        maxWidth: 360,
      }}
    >
      {visible.map((notif, idx) => (
        <div
          key={notif.id}
          style={{
            background: "linear-gradient(145deg, rgba(10, 17, 40, 0.98), rgba(15, 25, 55, 0.95))",
            borderRadius: 16,
            padding: "14px 16px",
            border: `1px solid ${notif.color}30`,
            boxShadow: `0 8px 32px rgba(0, 0, 0, 0.5), 0 0 20px ${notif.color}15`,
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            animation: "slideDown 0.4s ease both",
            animationDelay: `${idx * 0.1}s`,
            backdropFilter: "blur(20px)",
            cursor: "pointer",
          }}
          onClick={() => dismiss(notif.id)}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: `${notif.color}15`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              flexShrink: 0,
            }}
          >
            {notif.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: notif.color, fontWeight: 600, marginBottom: 3 }}>
              AI Coach
            </div>
            <div style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.4 }}>
              {notif.message}
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              dismiss(notif.id);
            }}
            style={{
              background: "none",
              border: "none",
              color: "#64748b",
              cursor: "pointer",
              fontSize: 14,
              padding: 0,
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            &#x2715;
          </button>
        </div>
      ))}
    </div>
  );
};

export default SmartNotifications;
