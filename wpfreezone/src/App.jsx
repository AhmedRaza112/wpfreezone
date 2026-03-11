import { useState } from "react";
import "./index.css";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import HomePage from "./Pages/Home";
import PluginsPage from "./Pages/Plugins";
import ThemesPage from "./Pages/Themes";
import BlogPage from "./Pages/Blog";
import DetailPage from "./Pages/Detail";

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
  }

  return (
    <div>

      <Header page={page} nav={nav} />

      {page === "home" && <HomePage nav={nav} />}
      {page === "plugins" && <PluginsPage nav={nav} />}
      {page === "themes" && <ThemesPage nav={nav} />}
      {page === "blog" && <BlogPage />}
      {page === "detail" && <DetailPage item={detailItem} type={detailType} />}

      <Footer nav={nav} />

    </div>
  );
}