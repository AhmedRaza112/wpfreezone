import React from "react";

export default function BlogCard({ post, onClick }) {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <article 
            onClick={() => onClick(post)}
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
            <div style={{ fontSize: "32px", marginBottom: "12px" }}>{post.img}</div>
            <h3 style={{ marginBottom: "8px" }}>{post.title}</h3>
            <p style={{ color: "#64748b", marginBottom: "12px", fontSize: "14px" }}>{post.excerpt}</p>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748b" }}>
                <span>{post.category}</span>
                <span>{post.date}</span>
                <span>{post.readTime}</span>
            </div>
        </article>
    );
}
