export default function Header({ page, nav }) {
    const [searchValue, setSearchValue] = React.useState("");

    const handleSearch = () => {
        if (searchValue.trim()) {
            nav("plugins", null, null);
        }
    };

    return (
        <header style={{
            background: "#fff",
            borderBottom: "1px solid #e5e7eb",
            padding: "0",
            position: "sticky",
            top: 0,
            zIndex: 100,
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)"
        }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "12px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                
                {/* Logo Section */}
                <div 
                    onClick={() => nav("home")}
                    style={{
                        display: "flex", 
                        alignItems: "center", 
                        gap: "12px", 
                        cursor: "pointer",
                        flexShrink: 0
                    }}
                >
                    {/* Logo Icon */}
                    <div style={{
                        width: "40px",
                        height: "40px",
                        background: "linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%)",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "700",
                        color: "white",
                        fontSize: "20px"
                    }}>
                        ⚡
                    </div>
                    <div>
                        <div style={{ fontWeight: "700", fontSize: "18px", color: "#1e293b" }}>WPFreeZone</div>
                        <div style={{ fontSize: "11px", color: "#64748b", fontWeight: "600", letterSpacing: "0.5px" }}>FREE GPL RESOURCES</div>
                    </div>
                </div>

                {/* Navigation Menu */}
                <nav style={{ display: "flex", gap: "32px", flex: 1, marginLeft: "60px" }}>
                    {["Home", "Plugins", "Themes", "Blog", "About Us", "Contact"].map((item) => (
                        <button
                            key={item}
                            onClick={() => nav(item.toLowerCase().replace(" ", "-"))}
                            style={{
                                background: "none",
                                border: "none",
                                fontSize: "15px",
                                color: page === item.toLowerCase().replace(" ", "-") ? "#3b82f6" : "#475569",
                                fontWeight: page === item.toLowerCase().replace(" ", "-") ? "600" : "500",
                                cursor: "pointer",
                                transition: "color 0.2s",
                                padding: "0"
                            }}
                            onMouseEnter={(e) => e.target.style.color = "#3b82f6"}
                            onMouseLeave={(e) => e.target.style.color = page === item.toLowerCase().replace(" ", "-") ? "#3b82f6" : "#475569"}
                        >
                            {item}
                        </button>
                    ))}
                </nav>

                {/* Search Bar */}
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#f1f5f9",
                    borderRadius: "25px",
                    padding: "8px 16px",
                    minWidth: "240px"
                }}>
                    <span style={{ color: "#94a3b8", fontSize: "16px" }}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search plugins & themes..."
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                        style={{
                            flex: 1,
                            background: "none",
                            border: "none",
                            outline: "none",
                            fontSize: "13px",
                            color: "#1e293b"
                        }}
                    />
                </div>
            </div>
        </header>
    );
}

import React from "react";
