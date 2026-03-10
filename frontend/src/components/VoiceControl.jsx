import React, { useState, useEffect, useRef, useCallback } from "react";

const VoiceControl = ({ onCommand }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [supported, setSupported] = useState(true);
  const [lastCommand, setLastCommand] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let finalTranscript = "";
      let interimTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      setTranscript(interimTranscript || finalTranscript);

      if (finalTranscript) {
        processCommand(finalTranscript.toLowerCase().trim());
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          /* ignore */
        }
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const processCommand = useCallback((text) => {
    const commands = [
      { patterns: ["next exercise", "next", "skip"], action: "next" },
      { patterns: ["pause", "stop", "wait", "hold"], action: "pause" },
      { patterns: ["resume", "continue", "start", "go"], action: "resume" },
      { patterns: ["harder", "increase", "more intense", "level up"], action: "harder" },
      { patterns: ["easier", "decrease", "less intense", "slow down"], action: "easier" },
      { patterns: ["repeat", "again", "one more"], action: "repeat" },
      { patterns: ["rest", "break", "take a break"], action: "rest" },
    ];

    for (const cmd of commands) {
      for (const pattern of cmd.patterns) {
        if (text.includes(pattern)) {
          setLastCommand(cmd.action);
          if (onCommand) onCommand(cmd.action, text);
          return;
        }
      }
    }

    setLastCommand("unknown");
    if (onCommand) onCommand("unknown", text);
  }, [onCommand]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript("");
      setLastCommand("");
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const commandLabels = {
    next: "Next Exercise",
    pause: "Paused",
    resume: "Resumed",
    harder: "Intensity Up",
    easier: "Intensity Down",
    repeat: "Repeat",
    rest: "Taking a Break",
    unknown: "Command not recognized",
  };

  if (!supported) {
    return (
      <div
        style={{
          padding: "12px 16px",
          borderRadius: 14,
          background: "rgba(255, 71, 87, 0.08)",
          border: "1px solid rgba(255, 71, 87, 0.2)",
          fontSize: 13,
          color: "#94a3b8",
        }}
      >
        Voice control is not supported in this browser. Try Chrome or Edge.
      </div>
    );
  }

  return (
    <div
      style={{
        background: "linear-gradient(145deg, rgba(10, 17, 40, 0.95), rgba(15, 25, 55, 0.85))",
        borderRadius: 20,
        padding: 22,
        border: isListening
          ? "1px solid rgba(0, 255, 136, 0.3)"
          : "1px solid rgba(100, 120, 180, 0.15)",
        boxShadow: isListening
          ? "0 0 30px rgba(0, 255, 136, 0.15)"
          : "0 8px 32px rgba(0, 0, 0, 0.3)",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {/* Mic button */}
        <button
          onClick={toggleListening}
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            border: "none",
            background: isListening
              ? "linear-gradient(135deg, #00ff88, #00d4ff)"
              : "rgba(100, 120, 180, 0.1)",
            color: isListening ? "#050a18" : "#94a3b8",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            transition: "all 0.3s ease",
            boxShadow: isListening ? "0 0 30px rgba(0, 255, 136, 0.4)" : "none",
            animation: isListening ? "pulse 1.5s ease-in-out infinite" : "none",
            flexShrink: 0,
          }}
        >
          {"\uD83C\uDF99\uFE0F"}
        </button>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#f0f4ff" }}>
            {isListening ? "Listening..." : "Voice Control"}
          </div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
            {isListening
              ? transcript || "Say a command..."
              : "Tap the mic to use voice commands"}
          </div>
        </div>

        {/* Status indicator */}
        {lastCommand && lastCommand !== "unknown" && (
          <div
            style={{
              padding: "6px 12px",
              borderRadius: 10,
              background: "rgba(0, 255, 136, 0.1)",
              border: "1px solid rgba(0, 255, 136, 0.2)",
              fontSize: 11,
              color: "#00ff88",
              fontWeight: 600,
              animation: "slideUp 0.3s ease both",
            }}
          >
            {commandLabels[lastCommand]}
          </div>
        )}
      </div>

      {/* Command hints */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          marginTop: 14,
        }}
      >
        {["Next exercise", "Pause", "Resume", "Harder", "Easier", "Rest"].map((cmd) => (
          <span
            key={cmd}
            style={{
              fontSize: 10,
              padding: "4px 8px",
              borderRadius: 6,
              background: "rgba(100, 120, 180, 0.06)",
              border: "1px solid rgba(100, 120, 180, 0.1)",
              color: "#64748b",
            }}
          >
            &quot;{cmd}&quot;
          </span>
        ))}
      </div>
    </div>
  );
};

export default VoiceControl;
