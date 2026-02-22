export default function Hero({ theme }) {
  const { dark, border, txtMuted } = theme;

  return (
    <div
      style={{
        background: dark ? "#141210" : "#F0EAE0",
        padding: "80px 40px",
        textAlign: "center",
        borderBottom: `1px solid ${border}`,
      }}
    >
      <p
        className="hero-sub"
        style={{ color: txtMuted, fontSize: 12, letterSpacing: 4, marginBottom: 16 }}
      >
        SPRING / SUMMER 2025
      </p>

      <h1
        className="hero-text"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(48px, 8vw, 96px)",
          fontWeight: 300,
          lineHeight: 1,
          letterSpacing: -1,
          color: dark ? "#E8E0D4" : "#2A2420",
        }}
      >
        Objects of<br /><em>Quiet Desire</em>
      </h1>

      <p
        className="hero-sub"
        style={{
          color: txtMuted,
          marginTop: 24,
          fontSize: 15,
          lineHeight: 1.8,
          maxWidth: 480,
          margin: "24px auto 0",
        }}
      >
        Furniture that earns its place. Crafted from honest materials by makers who believe a room should feel like a breath.
      </p>
    </div>
  );
}
