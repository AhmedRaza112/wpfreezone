import React from "react";
import Stars from "../Stars";

export default function ThemeCard({ theme, onClick }) {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <div 
            onClick={() => onClick(theme)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                padding: "16px",
                border: isHovered ? "2px solid #3b82f6" : "1px solid #e2e8f0",
                borderRadius: "10px",
                background: "white",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                transform: isHovered ? "translateY(-8px) scale(1.02)" : "translateY(0) scale(1)",
                boxShadow: isHovered 
                    ? "0 12px 32px rgba(59, 130, 246, 0.3)" 
                    : "0 1px 3px rgba(0, 0, 0, 0.05)"
            }}>
            <div style={{ fontSize: "48px", marginBottom: "12px", textAlign: "center" }}>{theme.preview}</div>
            <h3 style={{ marginBottom: "8px" }}>{theme.name}</h3>
            <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "8px" }}>
                <span>v{theme.version}</span> • <span>{theme.category}</span>
            </div>
            <Stars r={theme.rating} />
            <button style={{
                marginTop: "12px",
                padding: "8px 16px",
                background: "#2563eb",
                color: "white",
                borderRadius: "6px",
                cursor: "pointer",
                width: "100%",
                fontWeight: "600",
                transition: "all 0.2s"
            }}
            onMouseEnter={(e) => e.target.style.background = "#1d4ed8"}
            onMouseLeave={(e) => e.target.style.background = "#2563eb"}
            >
                Preview
            </button>
        </div>
    );
}
