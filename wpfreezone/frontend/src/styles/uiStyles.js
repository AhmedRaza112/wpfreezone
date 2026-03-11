// UI Style utilities for consistent styling

export const buttonStyles = {
    primary: {
        padding: "12px 24px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "600",
        transition: "all 0.3s ease"
    },
    secondary: {
        padding: "12px 24px",
        background: "white",
        color: "#2563eb",
        border: "2px solid #2563eb",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "600",
        transition: "all 0.3s ease"
    },
    small: {
        padding: "8px 16px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px",
        transition: "all 0.3s ease"
    }
};

export const cardStyles = {
    base: {
        padding: "20px",
        background: "white",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        transition: "all 0.3s ease"
    },
    elevated: {
        padding: "20px",
        background: "white",
        border: "none",
        borderRadius: "10px",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
        transition: "all 0.3s ease"
    }
};

export const containerStyles = {
    tight: {
        maxWidth: "800px",
        margin: "0 auto",
        padding: "0 20px"
    },
    wide: {
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "0 20px"
    }
};

export const textStyles = {
    caption: {
        fontSize: "12px",
        color: "#64748b"
    },
    body: {
        fontSize: "16px",
        color: "#0f172a",
        lineHeight: "1.6"
    },
    subtitle: {
        fontSize: "14px",
        color: "#64748b"
    }
};
