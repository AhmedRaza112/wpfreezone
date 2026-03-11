import { useState } from "react";
import { AppContext } from "./context";

export function AppContextProvider({ children }) {
    const [theme, setTheme] = useState("light");
    const [user, setUser] = useState(null);
    const [favorites, setFavorites] = useState([]);

    const toggleTheme = () => {
        setTheme(prev => prev === "light" ? "dark" : "light");
    };

    const addFavorite = (item) => {
        setFavorites(prev => {
            if (prev.find(fav => fav.id === item.id)) {
                return prev;
            }
            return [...prev, item];
        });
    };

    const removeFavorite = (itemId) => {
        setFavorites(prev => prev.filter(fav => fav.id !== itemId));
    };

    const value = {
        theme,
        toggleTheme,
        user,
        setUser,
        favorites,
        addFavorite,
        removeFavorite
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}
