"use client";

import { createContext, useContext, useState, useEffect } from "react";

const ContentContext = createContext();

export const useContent = () => useContext(ContentContext);

const DEFAULT_PORTFOLIO = [
    { id: 1, category: "Wedding", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80", title: "Heritage Wedding" },
    { id: 2, category: "Pre-Wedding", image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80", title: "Lakeside Love" },
    { id: 3, category: "Events", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80", title: "Grand Gala" },
    { id: 4, category: "Wedding", image: "https://images.unsplash.com/photo-1519225495810-7512332662c0?auto=format&fit=crop&q=80", title: "Royal Union" },
    { id: 5, category: "Pre-Wedding", image: "https://images.unsplash.com/photo-1460364155223-3a948398174c?auto=format&fit=crop&q=80", title: "Urban Explorer" },
    { id: 6, category: "Events", image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80", title: "Night of Shine" },
];

export const ContentProvider = ({ children }) => {
    const [heroContent, setHeroContent] = useState({
        title: "Classic Photographer",
        subtitle: "Kukatpally, Hyderabad",
        tagline: "CINEMATIC WEDDINGS & LUXURY PORTRAITS",
        bgImage: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80"
    });

    const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Persistence logic for Demo
    useEffect(() => {
        const savedHero = localStorage.getItem("heroContent");
        const savedPortfolio = localStorage.getItem("portfolio");
        const savedAuth = localStorage.getItem("isLoggedIn");

        if (savedHero) setHeroContent(JSON.parse(savedHero));
        if (savedPortfolio) setPortfolio(JSON.parse(savedPortfolio));
        if (savedAuth === "true") setIsLoggedIn(true);
    }, []);

    const updateHero = (newHero) => {
        setHeroContent(newHero);
        localStorage.setItem("heroContent", JSON.stringify(newHero));
    };

    const addPortfolioItem = (item) => {
        const newPortfolio = [...portfolio, { ...item, id: Date.now() }];
        setPortfolio(newPortfolio);
        localStorage.setItem("portfolio", JSON.stringify(newPortfolio));
    };

    const removePortfolioItem = (id) => {
        const newPortfolio = portfolio.filter(item => item.id !== id);
        setPortfolio(newPortfolio);
        localStorage.setItem("portfolio", JSON.stringify(newPortfolio));
    };

    const login = (email, password) => {
        // Mock credentials
        if (email === "admin@classic.com" && password === "classic2026") {
            setIsLoggedIn(true);
            localStorage.setItem("isLoggedIn", "true");
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem("isLoggedIn");
    };

    return (
        <ContentContext.Provider value={{
            heroContent,
            updateHero,
            portfolio,
            addPortfolioItem,
            removePortfolioItem,
            isLoggedIn,
            login,
            logout
        }}>
            {children}
        </ContentContext.Provider>
    );
};
