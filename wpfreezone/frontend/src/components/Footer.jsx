import React from "react";

export default function Footer({ nav }) {
    const [email, setEmail] = React.useState("");

    const handleSubscribe = () => {
        if (email.trim()) {
            alert("Thanks for subscribing!");
            setEmail("");
        }
    };

    return (
        <>
            {/* Main Footer */}
            <footer style={{
                background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                color: "white",
                padding: "60px 40px 40px",
                marginTop: "120px"
            }}>
                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                    
                    {/* Footer Content Grid */}
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "40px",
                        marginBottom: "60px"
                    }}>
                        
                        {/* Column 1: Brand Info + Social */}
                        <div>
                            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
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
                                    fontSize: "18px"
                                }}>
                                    ⚡
                                </div>
                                <div>
                                    <div style={{ fontWeight: "700", fontSize: "16px" }}>WPFreeZone</div>
                                    <div style={{ fontSize: "10px", color: "#94a3b8", fontWeight: "600" }}>FREE GPL RESOURCES</div>
                                </div>
                            </div>
                            <p style={{
                                fontSize: "14px",
                                color: "#cbd5e1",
                                lineHeight: "1.6",
                                marginBottom: "16px"
                            }}>
                                Your #1 source for free GPL-licensed WordPress themes and plugins. Download, test, and learn.
                            </p>
                            {/* Social Icons */}
                            <div style={{ display: "flex", gap: "12px" }}>
                                {[
                                    { icon: "f", label: "Facebook" },
                                    { icon: "t", label: "Twitter" },
                                    { icon: "▶", label: "YouTube" },
                                    { icon: "in", label: "LinkedIn" }
                                ].map((social, idx) => (
                                    <a
                                        key={idx}
                                        href="#"
                                        style={{
                                            width: "36px",
                                            height: "36px",
                                            background: "rgba(255, 255, 255, 0.1)",
                                            borderRadius: "6px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: "#cbd5e1",
                                            textDecoration: "none",
                                            fontSize: "12px",
                                            fontWeight: "600",
                                            transition: "all 0.2s"
                                        }}
                                        title={social.label}
                                        onMouseEnter={(e) => {
                                            e.target.style.background = "#3b82f6";
                                            e.target.style.color = "white";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = "rgba(255, 255, 255, 0.1)";
                                            e.target.style.color = "#cbd5e1";
                                        }}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Column 2: Important Pages */}
                        <div>
                            <h3 style={{
                                fontSize: "16px",
                                fontWeight: "700",
                                marginBottom: "20px",
                                color: "white"
                            }}>
                                Important Pages
                            </h3>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                                {["Home", "Plugins", "Themes", "Blog", "About Us", "Contact"].map((item) => (
                                    <li key={item} style={{ marginBottom: "12px" }}>
                                        <button
                                            onClick={() => nav(item.toLowerCase().replace(" ", "-"))}
                                            style={{
                                                background: "none",
                                                border: "none",
                                                color: "#cbd5e1",
                                                fontSize: "14px",
                                                cursor: "pointer",
                                                padding: "0",
                                                transition: "color 0.2s"
                                            }}
                                            onMouseEnter={(e) => e.target.style.color = "#60a5fa"}
                                            onMouseLeave={(e) => e.target.style.color = "#cbd5e1"}
                                        >
                                            {item}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Categories */}
                        <div>
                            <h3 style={{
                                fontSize: "16px",
                                fontWeight: "700",
                                marginBottom: "20px",
                                color: "white"
                            }}>
                                Categories
                            </h3>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                                {[
                                    "SEO Plugins",
                                    "Security Plugins",
                                    "Page Builders",
                                    "WooCommerce",
                                    "Blog Themes",
                                    "Business Themes",
                                    "eCommerce Themes",
                                    "Elementor Themes"
                                ].map((item) => (
                                    <li key={item} style={{ marginBottom: "12px" }}>
                                        <a
                                            href="#"
                                            style={{
                                                color: "#cbd5e1",
                                                fontSize: "14px",
                                                textDecoration: "none",
                                                transition: "color 0.2s"
                                            }}
                                            onMouseEnter={(e) => e.target.style.color = "#60a5fa"}
                                            onMouseLeave={(e) => e.target.style.color = "#cbd5e1"}
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 4: Newsletter + Contact */}
                        <div>
                            <h3 style={{
                                fontSize: "16px",
                                fontWeight: "700",
                                marginBottom: "12px",
                                color: "white"
                            }}>
                                Newsletter
                            </h3>
                            <p style={{
                                fontSize: "14px",
                                color: "#cbd5e1",
                                marginBottom: "16px",
                                lineHeight: "1.5"
                            }}>
                                Get notified when new plugins and themes are added.
                            </p>
                            
                            {/* Email Input */}
                            <div style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "12px",
                                marginBottom: "28px"
                            }}>
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={{
                                        padding: "12px 16px",
                                        borderRadius: "8px",
                                        border: "1px solid rgba(255, 255, 255, 0.2)",
                                        background: "rgba(255, 255, 255, 0.05)",
                                        color: "white",
                                        fontSize: "14px",
                                        outline: "none",
                                        transition: "border 0.2s"
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.3)"}
                                    onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.2)"}
                                />
                                <button
                                    onClick={handleSubscribe}
                                    style={{
                                        background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                                        color: "white",
                                        border: "none",
                                        padding: "12px 24px",
                                        borderRadius: "25px",
                                        fontWeight: "600",
                                        fontSize: "14px",
                                        cursor: "pointer",
                                        transition: "all 0.2s"
                                    }}
                                    onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"}
                                    onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
                                >
                                    Subscribe
                                </button>
                            </div>

                            {/* Contact */}
                            <h3 style={{
                                fontSize: "16px",
                                fontWeight: "700",
                                marginBottom: "12px",
                                color: "white"
                            }}>
                                Contact
                            </h3>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                                <li style={{ marginBottom: "8px" }}>
                                    <a
                                        href="mailto:support@wpfreezone.com"
                                        style={{
                                            color: "#60a5fa",
                                            fontSize: "14px",
                                            textDecoration: "none",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px"
                                        }}
                                    >
                                        ✉️ support@wpfreezone.com
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://www.wpfreezone.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            color: "#60a5fa",
                                            fontSize: "14px",
                                            textDecoration: "none",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px"
                                        }}
                                    >
                                        🌐 www.wpfreezone.com
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Divider */}
                    <div style={{
                        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                        paddingTop: "20px"
                    }}>
                        <p style={{
                            fontSize: "12px",
                            color: "#94a3b8",
                            textAlign: "center"
                        }}>
                            © 2024 WPFreeZone. All rights reserved | Get notified when new plugins and themes are added for advertising and testing purposes.
                        </p>
                    </div>
                </div>
            </footer>

            {/* Disclaimer Banner */}
            <div style={{
                background: "#FCD34D",
                padding: "16px 40px",
                textAlign: "center",
                fontSize: "14px",
                color: "#92400e",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px"
            }}>
                <span style={{ fontSize: "18px" }}>⚠️</span>
                <span>All files available on this website are distributed under the GPL license. We share themes and plugins for educational and testing purposes.</span>
            </div>
        </>
    );
}
