export default function Sidebar() {
    return (
        <aside style={{
            padding: "16px",
            background: "#f8fafc",
            borderRadius: "10px",
            border: "1px solid #e2e8f0"
        }}>
            <h3 style={{ marginBottom: "16px" }}>Categories</h3>
            <ul style={{ listStyle: "none" }}>
                <li style={{ padding: "8px 0", borderBottom: "1px solid #e2e8f0" }}>
                    <a href="#" style={{ color: "#2563eb" }}>All</a>
                </li>
                <li style={{ padding: "8px 0", borderBottom: "1px solid #e2e8f0" }}>
                    <a href="#" style={{ color: "#2563eb" }}>Popular</a>
                </li>
                <li style={{ padding: "8px 0", borderBottom: "1px solid #e2e8f0" }}>
                    <a href="#" style={{ color: "#2563eb" }}>New</a>
                </li>
                <li style={{ padding: "8px 0" }}>
                    <a href="#" style={{ color: "#2563eb" }}>Top Rated</a>
                </li>
            </ul>
        </aside>
    );
}
