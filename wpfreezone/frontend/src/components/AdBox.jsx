export default function AdBox({ h = 90 }) {
    return (
        <div style={{
            margin: "16px 0",
            background: "#f1f5f9",
            border: "1px dashed #cbd5e1",
            height: h,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
        }}>
            📢 Google AdSense
        </div>
    );
}
