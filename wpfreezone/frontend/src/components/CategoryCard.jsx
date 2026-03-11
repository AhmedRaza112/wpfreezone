import React from "react";
import UI from "../styles/uiConstants";

export default function CategoryCard({ bgGradient, icon, title, count, onClick }) {
    const [hover, setHover] = React.useState(false);

    const baseStyle = {
        padding: "28px 20px",
        borderRadius: "12px",
        textAlign: "center",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: "15px",
        color: "white",
        transition: "transform 0.22s cubic-bezier(.2,.9,.2,1), box-shadow 0.22s, border 0.18s",
        background: bgGradient,
        userSelect: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        minHeight: "120px",
        justifyContent: "center",
        border: "2px solid transparent"
    };

    const hoverStyle = hover ? {
        transform: "translateY(-8px) scale(1.03)",
        boxShadow: "0 18px 40px rgba(59,130,246,0.22)",
        border: `2px solid ${UI.colors.primary}`
    } : {};

    return (
        <div
            onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{ ...baseStyle, ...hoverStyle }}
        >
            <div style={{ fontSize: "28px" }}>{icon}</div>
            <div style={{ fontSize: "15px", fontWeight: 700 }}>{title}</div>
            <div style={{ fontSize: "13px", opacity: 0.9 }}>{count}</div>
        </div>
    );
}
