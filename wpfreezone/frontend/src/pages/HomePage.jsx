import React from "react";
import { PLUGINS, THEMES, BLOG_POSTS, PLUGIN_CATS } from "../services/data";
import PluginCard from "../components/cards/PluginCard";
import ThemeCard from "../components/cards/ThemeCard";
import BlogCard from "../components/cards/BlogCard";

export default function HomePage({ nav }) {
    const [search, setSearch] = React.useState("");

    const handleSearch = () => {
        if (search.trim()) {
            nav("plugins", null, null);
        }
    };

    const categoryColors = [
        { bg: "#3B82F6", label: "🔍 SEO" },
        { bg: "#EC4899", label: "🔒 Security" },
        { bg: "#A855F7", label: "🏗️ Builders" },
        { bg: "#10B981", label: "🎨 Design" },
        { bg: "#F59E0B", label: "⚡ Performance" },
        { bg: "#EF4444", label: "🛒 E-Commerce" }
    ];

    return (
        <div style={{ width: "100%", background: "#fff" }}>
            {/* ===== HERO SECTION ===== */}
            <div style={{
                background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
                color: "white",
                padding: "120px 40px 100px",
                textAlign: "center",
                position: "relative",
                overflow: "hidden"
            }}>
                <div style={{ maxWidth: "700px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                    
                    {/* Badge */}
                    <div style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        background: "rgba(144, 202, 249, 0.2)",
                        padding: "10px 16px",
                        borderRadius: "20px",
                        marginBottom: "32px",
                        fontSize: "13px",
                        border: "1px solid rgba(144, 202, 249, 0.3)"
                    }}>
                        <span>📥</span> 100% Free GPL Licensed Resources
                    </div>

                    {/* Main Heading */}
                    <h1 style={{
                        fontSize: "56px",
                        fontWeight: "700",
                        margin: "0 0 0px 0",
                        lineHeight: "1.1",
                        letterSpacing: "-1px"
                    }}>
                        Download Premium
                    </h1>
                    <h1 style={{
                        fontSize: "56px",
                        fontWeight: "700",
                        marginBottom: "24px",
                        lineHeight: "1.1",
                        letterSpacing: "-1px",
                        margin: "0 0 24px 0"
                    }}>
                        WordPress
                    </h1>

                    {/* Subheading */}
                    <h2 style={{
                        fontSize: "38px",
                        fontWeight: "400",
                        marginBottom: "12px",
                        color: "#90caF9",
                        letterSpacing: "0.5px"
                    }}>
                        Themes & Plugins <span style={{ fontWeight: "700" }}>for Free</span>
                    </h2>

                    {/* Description */}
                    <p style={{
                        fontSize: "16px",
                        marginBottom: "40px",
                        color: "rgba(255, 255, 255, 0.85)",
                        lineHeight: "1.6"
                    }}>
                        Access thousands of GPL licensed WordPress themes and plugins. No subscriptions. No limitations. 100% free.
                    </p>

                    {/* Search Bar */}
                    <div style={{
                        display: "flex",
                        gap: "0",
                        marginBottom: "50px",
                        maxWidth: "420px",
                        margin: "0 auto 50px",
                        borderRadius: "50px",
                        overflow: "hidden",
                        background: "white",
                        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)"
                    }}>
                        <div style={{ display: "flex", alignItems: "center", paddingLeft: "20px", color: "#666" }}>
                            🔍
                        </div>
                        <input
                            type="text"
                            placeholder="Search plugins, themes..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                            style={{
                                flex: 1,
                                border: "none",
                                outline: "none",
                                padding: "14px 16px",
                                fontSize: "15px",
                                color: "#333"
                            }}
                        />
                        <button
                            onClick={handleSearch}
                            style={{
                                background: "#3B82F6",
                                color: "white",
                                border: "none",
                                padding: "14px 28px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontSize: "15px"
                            }}
                        >
                            Search
                        </button>
                    </div>

                    {/* Stats Section */}
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "30px",
                        paddingTop: "30px",
                        borderTop: "1px solid rgba(255, 255, 255, 0.2)"
                    }}>
                        <div>
                            <div style={{ fontSize: "28px", fontWeight: "700" }}>2,400+</div>
                            <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.7)", marginTop: "4px" }}>Plugins</div>
                        </div>
                        <div>
                            <div style={{ fontSize: "28px", fontWeight: "700" }}>1,000+</div>
                            <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.7)", marginTop: "4px" }}>Themes</div>
                        </div>
                        <div>
                            <div style={{ fontSize: "28px", fontWeight: "700" }}>5M+</div>
                            <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.7)", marginTop: "4px" }}>Downloads</div>
                        </div>
                        <div>
                            <div style={{ fontSize: "28px", fontWeight: "700" }}>Daily</div>
                            <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.7)", marginTop: "4px" }}>Updates</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== MAIN CONTAINER ===== */}
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
                {/* Featured Plugins Section */}
                <section style={{ marginBottom: "80px", marginTop: "60px" }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "40px"
                    }}>
                        <div>
                            <h2 style={{ fontSize: "28px", fontWeight: "700", margin: "0 0 8px 0" }}>
                                🔌 Featured Plugins
                            </h2>
                            <p style={{ color: "#666", fontSize: "14px", margin: "0" }}>
                                Handpicked plugins that work great and are updated regularly.
                            </p>
                        </div>
                        <button
                            onClick={() => nav("plugins", null, null)}
                            style={{
                                background: "white",
                                color: "#3B82F6",
                                border: "2px solid #3B82F6",
                                padding: "10px 20px",
                                borderRadius: "25px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontSize: "14px",
                                transition: "all 0.2s"
                            }}
                        >
                            View All
                        </button>
                    </div>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "24px"
                    }}>
                        {PLUGINS.slice(0, 4).map(p => (
                            <PluginCard
                                key={p.id}
                                plugin={p}
                                onClick={(item) => nav("detail", item, "plugin")}
                            />
                        ))}
                    </div>
                </section>

                {/* Featured Themes Section */}
                <section style={{ marginBottom: "80px" }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "40px"
                    }}>
                        <div>
                            <h2 style={{ fontSize: "28px", fontWeight: "700", margin: "0 0 8px 0" }}>
                                🎨 Featured Themes
                            </h2>
                            <p style={{ color: "#666", fontSize: "14px", margin: "0" }}>
                                Beautiful, responsive themes for any website type.
                            </p>
                        </div>
                        <button
                            onClick={() => nav("themes", null, null)}
                            style={{
                                background: "white",
                                color: "#3B82F6",
                                border: "2px solid #3B82F6",
                                padding: "10px 20px",
                                borderRadius: "25px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontSize: "14px",
                                transition: "all 0.2s"
                            }}
                        >
                            View All
                        </button>
                    </div>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                        gap: "20px"
                    }}>
                        {THEMES.slice(0, 4).map(t => (
                            <ThemeCard
                                key={t.id}
                                theme={t}
                                onClick={(item) => nav("detail", item, "theme")}
                            />
                        ))}
                    </div>
                </section>

                {/* Popular Categories Section */}
                <section style={{ marginBottom: "80px" }}>
                    <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "40px" }}>
                        📂 Popular Categories
                    </h2>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                        gap: "16px"
                    }}>
                        {categoryColors.map((cat, idx) => (
                            <div
                                key={idx}
                                onClick={() => nav("plugins", null, null)}
                                style={{
                                    background: cat.bg,
                                    color: "white",
                                    padding: "28px 20px",
                                    borderRadius: "12px",
                                    textAlign: "center",
                                    cursor: "pointer",
                                    fontWeight: "600",
                                    fontSize: "15px",
                                    transition: "transform 0.2s, box-shadow 0.2s",
                                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
                                }}
                            >
                                {cat.label}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Latest Updates Section */}
                <section style={{ marginBottom: "80px" }}>
                    <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "32px" }}>
                        📋 Latest Updates
                    </h2>
                    <div style={{ background: "#f8f9fa", borderRadius: "12px", overflow: "hidden", border: "1px solid #e5e7eb" }}>
                        {PLUGINS.slice(0, 8).map((p, idx) => (
                            <div
                                key={idx}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    padding: "18px 22px",
                                    borderBottom: idx < 7 ? "1px solid #e5e7eb" : "none",
                                    cursor: "pointer",
                                    transition: "background 0.2s"
                                }}
                                onClick={() => nav("detail", p, "plugin")}
                            >
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: "600", marginBottom: "4px", fontSize: "15px" }}>
                                        {p.icon} {p.name}
                                    </div>
                                    <div style={{ fontSize: "13px", color: "#666" }}>
                                        {p.desc}
                                    </div>
                                </div>
                                <button style={{
                                    background: "#3B82F6",
                                    color: "white",
                                    border: "none",
                                    padding: "8px 16px",
                                    borderRadius: "6px",
                                    fontSize: "12px",
                                    cursor: "pointer",
                                    fontWeight: "600",
                                    whiteSpace: "nowrap",
                                    marginLeft: "20px",
                                    transition: "background 0.2s"
                                }}>
                                    Free Download
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Latest Articles Section */}
                <section style={{ marginBottom: "80px" }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "40px"
                    }}>
                        <h2 style={{ fontSize: "28px", fontWeight: "700", margin: "0" }}>
                            📰 Latest Articles
                        </h2>
                        <button
                            onClick={() => nav("blog", null, null)}
                            style={{
                                background: "white",
                                color: "#3B82F6",
                                border: "2px solid #3B82F6",
                                padding: "10px 20px",
                                borderRadius: "25px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontSize: "14px",
                                transition: "all 0.2s"
                            }}
                        >
                            Read More
                        </button>
                    </div>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                        gap: "24px"
                    }}>
                        {BLOG_POSTS.slice(0, 3).map(b => (
                            <BlogCard
                                key={b.id}
                                post={b}
                                onClick={() => nav("detail", b, "blog")}
                            />
                        ))}
                    </div>
                </section>

                {/* GPL Warning Banner */}
                <section style={{
                    background: "#FFFAED",
                    border: "2px solid #FCD34D",
                    borderRadius: "12px",
                    padding: "20px 24px",
                    marginBottom: "80px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px"
                }}>
                    <div style={{ fontSize: "24px", flexShrink: 0 }}>⚠️</div>
                    <div style={{ fontSize: "14px", color: "#333", lineHeight: "1.6" }}>
                        <strong>Disclaimer:</strong> All themes and plugins are distributed under the GPL license. We share themes and plugins for educational and promotional purposes only. We do not own the themes and plugins shown here. For more information visit <a href="https://www.gnu.org/licenses/gpl-3.0.html" style={{ color: "#2563eb", textDecoration: "none" }}>GPL.org</a>
                    </div>
                </section>
            </div>
        </div>
    );
}
