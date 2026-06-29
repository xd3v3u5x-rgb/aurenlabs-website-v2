export const designTokens = {
  color: {
    navy: "#071933",
    navySoft: "#10284d",
    blue: "#1f6fff",
    blueSoft: "#eaf2ff",
    gold: "#c49a36",
    goldSoft: "#fff6dc",
    ink: "#13233d",
    muted: "#60708a",
    line: "#d9e3f2",
    surface: "#ffffff",
    wash: "#f6f9ff",
  },
  typography: {
    family:
      'Inter, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", Arial, sans-serif',
    hero: "clamp(3rem, 8vw, 6.8rem)",
    h1: "clamp(2.6rem, 6vw, 5.4rem)",
    h2: "clamp(2rem, 4vw, 3.6rem)",
    body: "1rem",
  },
  spacing: {
    section: "clamp(5rem, 9vw, 8rem)",
    container: "min(1180px, calc(100vw - 40px))",
  },
  radius: {
    card: "8px",
    panel: "18px",
    pill: "999px",
  },
  shadow: {
    card: "0 18px 45px rgba(16, 40, 77, 0.09)",
    panel: "0 26px 80px rgba(7, 25, 51, 0.15)",
  },
} as const;
