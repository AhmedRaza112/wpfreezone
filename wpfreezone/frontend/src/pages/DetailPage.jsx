import AdBox from "../components/AdBox";
import Stars from "../components/Stars";

export default function DetailPage({ item, type }) {
    if (!item) {
        return <div className="container"><p>No item selected</p></div>;
    }

    return (
        <div className="container">
            <button onClick={() => window.history.back()} style={{
                padding: "8px 16px",
                marginBottom: "24px",
                background: "#2563eb",
                color: "white",
                borderRadius: "6px",
                cursor: "pointer"
            }}>
                ← Back
            </button>

            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "32px" }}>
                <div>
                    <div style={{ fontSize: "64px", marginBottom: "24px", textAlign: "center" }}>
                        {item.icon || item.preview || item.img}
                    </div>

                    <h1 style={{ marginBottom: "12px" }}>{item.name || item.title}</h1>
                    
                    {type === "plugin" && (
                        <>
                            <Stars r={item.rating} />
                            <div style={{ margin: "24px 0", color: "#64748b" }}>
                                <p><strong>Version:</strong> {item.version}</p>
                                <p><strong>Category:</strong> {item.category}</p>
                                <p><strong>Size:</strong> {item.size}</p>
                                <p><strong>Downloads:</strong> {item.downloads}</p>
                                <p><strong>Last Updated:</strong> {item.updated}</p>
                            </div>
                        </>
                    )}

                    {type === "theme" && (
                        <>
                            <Stars r={item.rating} />
                            <div style={{ margin: "24px 0", color: "#64748b" }}>
                                <p><strong>Version:</strong> {item.version}</p>
                                <p><strong>Category:</strong> {item.category}</p>
                                <p><strong>Size:</strong> {item.size}</p>
                            </div>
                        </>
                    )}

                    {type === "blog" && (
                        <div style={{ margin: "24px 0", color: "#64748b" }}>
                            <p><strong>Category:</strong> {item.category}</p>
                            <p><strong>Date:</strong> {item.date}</p>
                            <p><strong>Read Time:</strong> {item.readTime}</p>
                            <p style={{ marginTop: "16px" }}>{item.excerpt}</p>
                        </div>
                    )}

                    <p style={{ marginTop: "24px", lineHeight: "1.8" }}>
                        {item.description || "Detailed information about this item would be loaded from the backend API."}
                    </p>

                    <div style={{ marginTop: "24px" }}>
                        <button style={{
                            padding: "12px 24px",
                            background: "#2563eb",
                            color: "white",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "16px",
                            fontWeight: "bold"
                        }}>
                            {type === "plugin" ? "Download Plugin" : type === "theme" ? "Download Theme" : "Read Full Article"}
                        </button>
                    </div>
                </div>

                <div>
                    <AdBox h={300} />
                </div>
            </div>
        </div>
    );
}
