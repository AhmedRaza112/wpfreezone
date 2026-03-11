import { useState } from "react";
import { THEMES } from "../services/data";
import ThemeCard from "../components/cards/ThemeCard";
import PageHero from "../components/PageHero";
import Pagination from "../components/Pagination";

const ITEMS_PER_PAGE = 12;

export default function ThemesPage({ nav }) {
    const [currentPage, setCurrentPage] = useState(1);
    
    const totalPages = Math.ceil(THEMES.length / ITEMS_PER_PAGE);
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedThemes = THEMES.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    return (
        <div>
            <PageHero 
                title="All Themes" 
                subtitle={`Browse ${THEMES.length} free WordPress themes`}
            />
            <div className="container">
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                    gap: "24px",
                    marginBottom: "32px"
                }}>
                    {paginatedThemes.map(t => (
                        <ThemeCard
                            key={t.id}
                            theme={t}
                            onClick={(item) => nav("detail", item, "theme")}
                        />
                    ))}
                </div>
                <Pagination 
                    currentPage={currentPage} 
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
}
