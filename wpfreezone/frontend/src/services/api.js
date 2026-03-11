// API service layer for backend communication
// Currently set up for future API integration

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// Plugins API
export const pluginsAPI = {
    getAll: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/plugins`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching plugins:", error);
            return [];
        }
    },
    getById: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/plugins/${id}`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching plugin:", error);
            return null;
        }
    }
};

// Themes API
export const themesAPI = {
    getAll: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/themes`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching themes:", error);
            return [];
        }
    },
    getById: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/themes/${id}`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching theme:", error);
            return null;
        }
    }
};

// Blog API
export const blogAPI = {
    getAll: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/blog`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching blog posts:", error);
            return [];
        }
    },
    getById: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/blog/${id}`);
            return await response.json();
        } catch (error) {
            console.error("Error fetching blog post:", error);
            return null;
        }
    }
};

// Contact API
export const contactAPI = {
    submitMessage: async (data) => {
        try {
            const response = await fetch(`${API_BASE_URL}/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            console.error("Error submitting contact form:", error);
            return { error: true };
        }
    }
};
