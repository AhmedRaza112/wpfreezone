import PageHero from "../components/PageHero";

export default function AboutPage() {
    return (
        <div>
            <PageHero 
                title="About wpfreezone" 
                subtitle="Your resource for free WordPress content"
            />
            <div className="container">
                <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                    <h2 style={{ marginBottom: "16px" }}>Our Mission</h2>
                    <p style={{ marginBottom: "24px", color: "#64748b", lineHeight: "1.8" }}>
                        wpfreezone is dedicated to providing free, high-quality WordPress plugins, themes, and resources to developers and site owners worldwide. We believe in democratizing WordPress development tools.
                    </p>

                    <h2 style={{ marginBottom: "16px" }}>Why Choose Us?</h2>
                    <ul style={{ marginBottom: "24px", color: "#64748b", lineHeight: "1.8", paddingLeft: "20px" }}>
                        <li>✓ Curated collection of plugins and themes</li>
                        <li>✓ Regular updates and quality assurance</li>
                        <li>✓ Community-driven recommendations</li>
                        <li>✓ Free and open resources</li>
                        <li>✓ Expert reviews and tutorials</li>
                    </ul>

                    <h2 style={{ marginBottom: "16px" }}>Our Community</h2>
                    <p style={{ color: "#64748b", lineHeight: "1.8" }}>
                        Join thousands of WordPress developers and site owners who trust wpfreezone for their resource needs. Stay updated with the latest WordPress trends and best practices.
                    </p>
                </div>
            </div>
        </div>
    );
}
