export default function Footer({ theme }) {
  const { dark } = theme;

  return (
    <footer
      style={{
        background: dark ? "#0A0908" : "#2A2420",
        color: "#8A7E72",
        padding: "60px 40px",
        marginTop: 40,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 40,
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 28,
              fontWeight: 300,
              letterSpacing: 4,
              color: "#E8E0D4",
            }}
          >
            FORMA
          </span>
          <p style={{ marginTop: 16, fontSize: 13, lineHeight: 1.9, maxWidth: 260 }}>
            Furniture for lives lived slowly. All pieces are made to order in our partner workshops
            across Scandinavia and Japan.
          </p>
        </div>

        {[
          ["Company", "About", "Careers", "Press"],
          ["Support", "FAQ", "Returns", "Shipping"],
          ["Legal", "Privacy", "Terms", "Cookies"],
        ].map(([title, ...links]) => (
          <div key={title}>
            <p style={{ color: "#C4A882", fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>
              {title.toUpperCase()}
            </p>
            {links.map((l) => (
              <p key={l} style={{ fontSize: 13, marginBottom: 10, cursor: "pointer" }}>{l}</p>
            ))}
          </div>
        ))}
      </div>

      <div
        style={{
          borderTop: "1px solid #2E2B26",
          marginTop: 48,
          paddingTop: 24,
          textAlign: "center",
          fontSize: 12,
        }}
      >
        © 2025 FORMA. All rights reserved.
      </div>
    </footer>
  );
}
