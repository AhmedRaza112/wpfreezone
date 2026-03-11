import { useState } from "react";
import { PLUGINS } from "../services/data";
import PluginCard from "../components/cards/PluginCard";
import PageHero from "../components/PageHero";
import Pagination from "../components/Pagination";

const ITEMS_PER_PAGE = 12;

export default function PluginsPage({ nav }) {
    const [currentPage, setCurrentPage] = useState(1);
    
    const totalPages = Math.ceil(PLUGINS.length / ITEMS_PER_PAGE);
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedPlugins = PLUGINS.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    return (
        <div>
            <PageHero 
                title="All Plugins" 
                subtitle={`Browse ${PLUGINS.length} free WordPress plugins`}
            />
            <div className="container">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 250px", gap: "32px" }}>
                    <div>
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                            gap: "24px",
                            marginBottom: "32px"
                        }}>
                            {paginatedPlugins.map(p => (
                                <PluginCard
                                    key={p.id}
                                    plugin={p}
                                    onClick={(item) => nav("detail", item, "plugin")}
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
            </div>
        </div>
    );
}
