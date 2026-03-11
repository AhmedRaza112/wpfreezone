import { BLOG_POSTS } from "../services/data";
import BlogCard from "../components/cards/BlogCard";
import PageHero from "../components/PageHero";

export default function BlogPage({ nav }) {
    return (
        <div>
            <PageHero 
                title="Blog" 
                subtitle="WordPress tips, tutorials, and industry news"
            />
            <div className="container">
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                    gap: "24px"
                }}>
                    {BLOG_POSTS.map(post => (
                        <BlogCard
                            key={post.id}
                            post={post}
                            onClick={(item) => nav("detail", item, "blog")}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
