import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import PluginsPage from "./pages/PluginsPage";
import ThemesPage from "./pages/ThemesPage";
import BlogPage from "./pages/BlogPage";
import DetailPage from "./pages/DetailPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import "./styles/index.css";

export default function App() {
    const [page, setPage] = useState("home");
    const [detailItem, setDetailItem] = useState(null);
    const [detailType, setDetailType] = useState("plugin");

    const nav = (p, item = null, type = null) => {
        if (item) {
            setDetailItem(item);
            setDetailType(type);
        }
        setPage(p);
        window.scrollTo(0, 0);
    };

    return (
        <div>
            <Header page={page} nav={nav} />

            {page === "home" && <HomePage nav={nav} />}
            {page === "plugins" && <PluginsPage nav={nav} />}
            {page === "themes" && <ThemesPage nav={nav} />}
            {page === "blog" && <BlogPage nav={nav} />}
            {page === "detail" && <DetailPage item={detailItem} type={detailType} />}
            {page === "about" && <AboutPage />}
            {page === "contact" && <ContactPage />}

            <Footer nav={nav} />
        </div>
    );
}
