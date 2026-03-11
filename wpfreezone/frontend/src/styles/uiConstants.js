// Comprehensive UI Styles extracted from WPFreeHub
// Color Palettes & Gradients

export const COLORS = {
  primary: "#2563eb",
  primaryDark: "#1d4ed8",
  secondary: "#7c3aed",
  text: {
    dark: "#0f172a",
    light: "#475569",
    muted: "#94a3b8",
  },
  border: "#e2e8f0",
  bg: {
    light: "#f8fafc",
    lighter: "#fafbfc",
    white: "#fff",
  },
  success: "#22c55e",
  warning: "#f59e0b",
  error: "#dc2626",
};

export const GRADIENTS = {
  primary: "linear-gradient(135deg,#2563eb,#7c3aed)",
  primaryText: "linear-gradient(135deg,#60a5fa,#c084fc)",
  hero: "linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#312e81 100%)",
  theme: [
    "linear-gradient(135deg,#2563eb,#06b6d4)",
    "linear-gradient(135deg,#7c3aed,#ec4899)",
    "linear-gradient(135deg,#0891b2,#2563eb)",
    "linear-gradient(135deg,#ea580c,#dc2626)",
    "linear-gradient(135deg,#16a34a,#059669)",
    "linear-gradient(135deg,#6d28d9,#7c3aed)",
    "linear-gradient(135deg,#db2777,#f43f5e)",
    "linear-gradient(135deg,#475569,#64748b)",
  ],
  blog: [
    "linear-gradient(135deg,#1d4ed8,#4338ca)",
    "linear-gradient(135deg,#6d28d9,#be185d)",
    "linear-gradient(135deg,#047857,#0f766e)",
    "linear-gradient(135deg,#c2410c,#b91c1c)",
    "linear-gradient(135deg,#0369a1,#1d4ed8)",
    "linear-gradient(135deg,#5b21b6,#6d28d9)",
  ],
};

export const SHADOWS = {
  sm: "0 1px 4px rgba(0,0,0,.06)",
  md: "0 4px 12px rgba(37,99,235,.18)",
  lg: "0 8px 28px rgba(37,99,235,.18)",
  xl: "0 8px 32px rgba(0,0,0,.3)",
  button: "0 4px 12px rgba(124,58,237,.3)",
  buttonHover: "0 6px 20px rgba(124,58,237,.35)",
};

// Button Styles

export const BUTTONS = {
  primary: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "9px 20px",
    borderRadius: 50,
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: 600,
    fontSize: 14,
    background: "linear-gradient(135deg,#2563eb,#7c3aed)",
    color: "#fff",
    boxShadow: "0 4px 12px rgba(124,58,237,.3)",
    transition: "all .2s",
  },
  primarySmall: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "7px 14px",
    borderRadius: 50,
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: 600,
    fontSize: 13,
    background: "linear-gradient(135deg,#2563eb,#7c3aed)",
    color: "#fff",
    boxShadow: "0 4px 12px rgba(124,58,237,.3)",
    transition: "all .2s",
  },
  primaryLarge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "12px 28px",
    borderRadius: 50,
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: 600,
    fontSize: 16,
    background: "linear-gradient(135deg,#2563eb,#7c3aed)",
    color: "#fff",
    boxShadow: "0 4px 12px rgba(124,58,237,.3)",
    transition: "all .2s",
  },
  outline: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "8px 18px",
    borderRadius: 50,
    border: "2px solid #2563eb",
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: 600,
    fontSize: 14,
    background: "transparent",
    color: "#2563eb",
    transition: "all .2s",
  },
  outlineSmall: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "5px 14px",
    borderRadius: 50,
    border: "2px solid #2563eb",
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: 600,
    fontSize: 13,
    background: "transparent",
    color: "#2563eb",
    transition: "all .2s",
  },
};

// Card Styles

export const CARDS = {
  base: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 14,
    overflow: "hidden",
    transition: "all .25s",
    boxShadow: "0 1px 4px rgba(0,0,0,.06)",
  },
  hover: {
    border: "1px solid #3b82f6",
    transform: "translateY(-4px)",
    boxShadow: "0 8px 28px rgba(37,99,235,.18)",
  },
};

// Input Styles

export const INPUTS = {
  default: {
    width: "100%",
    padding: "10px 14px",
    border: "1px solid #e2e8f0",
    borderRadius: 8,
    fontFamily: "inherit",
    fontSize: 14,
    color: "#0f172a",
    outline: "none",
    background: "#fff",
    boxSizing: "border-box",
    transition: "border-color .2s",
  },
  small: {
    padding: "8px 12px",
    fontSize: 13,
  },
  search: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: 50,
    padding: "8px 16px",
  },
};

// Tag & Badge Styles

export const TAGS = {
  category: {
    display: "inline-block",
    background: "#eff6ff",
    color: "#2563eb",
    fontSize: 11,
    fontWeight: 600,
    borderRadius: 50,
    padding: "3px 10px",
  },
  badge: {
    display: "inline-block",
    background: "#f1f5f9",
    borderRadius: 50,
    padding: "1px 8px",
    fontSize: 11,
    color: "#475569",
  },
  versionBadge: {
    background: "linear-gradient(135deg,#2563eb,#7c3aed)",
    color: "#fff",
    borderRadius: 50,
    padding: "2px 10px",
    fontSize: 11,
    display: "inline-block",
  },
};

// Layout & Container Styles

export const LAYOUTS = {
  container: {
    maxWidth: 1280,
    margin: "0 auto",
    padding: "0 20px",
  },
  containerTight: {
    maxWidth: 780,
    margin: "0 auto",
    padding: "0 20px",
    textAlign: "center",
  },
  section: {
    padding: "40px 0",
  },
  sectionLarge: {
    padding: "60px 0 40px",
  },
};

// Typography Styles

export const TYPOGRAPHY = {
  h1: {
    fontFamily: "'Nunito',sans-serif",
    fontSize: 30,
    fontWeight: 800,
    color: "#0f172a",
    margin: "0 0 12px",
  },
  h2: {
    fontFamily: "'Nunito',sans-serif",
    fontSize: 22,
    fontWeight: 700,
    color: "#0f172a",
    marginBottom: 16,
  },
  h3: {
    fontFamily: "'Nunito',sans-serif",
    fontSize: 18,
    fontWeight: 700,
    color: "#0f172a",
    marginBottom: 12,
  },
  h4: {
    fontFamily: "'Nunito',sans-serif",
    fontSize: 16,
    fontWeight: 700,
    color: "#0f172a",
  },
  title: {
    fontSize: 15,
    fontWeight: 700,
    color: "#0f172a",
  },
  body: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 1.7,
  },
  small: {
    fontSize: 13,
    color: "#94a3b8",
  },
  caption: {
    fontSize: 12,
    color: "#94a3b8",
  },
};

// Hero Section Styles

export const HERO = {
  container: {
    background: "linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#312e81 100%)",
    padding: "80px 0 60px",
    position: "relative",
    overflow: "hidden",
  },
  title: {
    fontFamily: "'Nunito',sans-serif",
    fontSize: "clamp(26px,5vw,50px)",
    fontWeight: 800,
    color: "#fff",
    lineHeight: 1.15,
    margin: "0 0 18px",
  },
  subtitle: {
    fontSize: 17,
    color: "#94a3b8",
    marginBottom: 32,
    lineHeight: 1.65,
  },
};

// Grid Utilities

export const GRIDS = {
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))",
    gap: 18,
  },
  cardsLarge: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
    gap: 18,
  },
  categories: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))",
    gap: 14,
  },
  twoColumn: {
    display: "grid",
    gridTemplateColumns: "1fr 280px",
    gap: 28,
    alignItems: "start",
  },
};

// Ad Box Styles

export const ADBOX = {
  default: {
    margin: "16px 0",
    background: "#f1f5f9",
    border: "1px dashed #cbd5e1",
    borderRadius: 8,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    color: "#94a3b8",
    fontSize: 13,
  },
};

// Header & Navigation Styles

export const HEADER = {
  sticky: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(255,255,255,.96)",
    backdropFilter: "blur(14px)",
    borderBottom: "1px solid #e2e8f0",
    transition: "box-shadow .3s",
  },
  height: 64,
  searchWidth: 180,
};

// Footer Styles

export const FOOTER = {
  background: "#0f172a",
  textColor: "#94a3b8",
  padding: "48px 20px 32px",
};

// State & Interactive Styles

export const INTERACTIVE = {
  cardHover: {
    cursor: "pointer",
    transition: "all .25s",
  },
  buttonHover: {
    opacity: 0.9,
    transform: "translateY(-2px)",
  },
  linkHover: {
    color: "#fff",
    transition: "color .15s",
  },
};

// Blur Effects (for hero background)

export const BLUR_EFFECTS = {
  blur100: {
    filter: "blur(100px)",
    opacity: 0.15,
    pointerEvents: "none",
  },
};

// Common Composed Styles

export const COMPOSED = {
  productCard: {
    background: "#fff",
    borderRadius: 14,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    cursor: "pointer",
    transition: "all .25s",
    boxShadow: "0 1px 4px rgba(0,0,0,.06)",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 24,
    gap: 12,
    flexWrap: "wrap",
  },
  breadcrumb: {
    fontSize: 13,
    color: "rgba(255,255,255,.7)",
    marginBottom: 8,
  },
  disclaimer: {
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
    background: "#fefce8",
    border: "1px solid #fde68a",
    borderRadius: 10,
    padding: "14px 20px",
    fontSize: 14,
    color: "#92400e",
  },
};

// Responsive Breakpoints (as reference)

export const BREAKPOINTS = {
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
};
