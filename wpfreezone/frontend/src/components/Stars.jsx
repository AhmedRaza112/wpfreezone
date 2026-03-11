export default function Stars({ r }) {
    return (
        <div style={{ display: "flex", gap: 2 }}>
            {[1, 2, 3, 4, 5].map(i => (
                <span key={i} style={{ color: i <= Math.floor(r) ? "#f59e0b" : "#d1d5db" }}>
                    ★
                </span>
            ))}
            <span>{r}</span>
        </div>
    );
}
