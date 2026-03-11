export default function PageHero({ title, subtitle }) {
    return (
        <section style={{
            background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
            color: "white",
            padding: "60px 20px",
            marginBottom: "40px",
            textAlign: "center",
            borderRadius: "10px"
        }}>
            <h1 style={{ fontSize: "36px", marginBottom: "12px" }}>{title}</h1>
            {subtitle && <p style={{ fontSize: "18px", opacity: 0.9 }}>{subtitle}</p>}
        </section>
    );
}
