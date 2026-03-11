import { useState } from "react";
import PageHero from "../components/PageHero";

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission - integrate with backend API
        console.log("Form submitted:", formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div>
            <PageHero 
                title="Contact Us" 
                subtitle="Get in touch with the wpfreezone team"
            />
            <div className="container">
                <div style={{ maxWidth: "600px", margin: "0 auto" }}>
                    {submitted ? (
                        <div style={{
                            padding: "24px",
                            background: "#d1fae5",
                            border: "1px solid #6ee7b7",
                            borderRadius: "10px",
                            color: "#059669",
                            textAlign: "center"
                        }}>
                            <p>Thank you! Your message has been sent successfully.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            <div>
                                <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                    Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    style={{
                                        width: "100%",
                                        padding: "12px",
                                        border: "1px solid #e2e8f0",
                                        borderRadius: "6px"
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    style={{
                                        width: "100%",
                                        padding: "12px",
                                        border: "1px solid #e2e8f0",
                                        borderRadius: "6px"
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    style={{
                                        width: "100%",
                                        padding: "12px",
                                        border: "1px solid #e2e8f0",
                                        borderRadius: "6px",
                                        fontFamily: "inherit"
                                    }}
                                />
                            </div>
                            <button
                                type="submit"
                                style={{
                                    padding: "12px 24px",
                                    background: "#2563eb",
                                    color: "white",
                                    borderRadius: "6px",
                                    cursor: "pointer",
                                    fontSize: "16px",
                                    fontWeight: "bold"
                                }}
                            >
                                Send Message
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
