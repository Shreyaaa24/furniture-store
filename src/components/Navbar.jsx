export default function Navbar({ theme, onToggleTheme, cartCount, wishlistCount, onCartOpen, onWishOpen }) {
  const { surface, border, txt, txtMuted, accent, dark } = theme;

  return (
    <nav
      style={{
        background: surface,
        borderBottom: `1px solid ${border}`,
        padding: "0 40px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <span
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 24,
          fontWeight: 300,
          letterSpacing: 4,
          color: txt,
        }}
      >
        FORMA
      </span>

      <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
        <span className="nav-link" style={{ fontSize: 13, cursor: "pointer", color: txtMuted, letterSpacing: 1 }}>Collections</span>
        <span className="nav-link" style={{ fontSize: 13, cursor: "pointer", color: txtMuted, letterSpacing: 1 }}>About</span>

        {/* Dark / Light toggle */}
        <div onClick={onToggleTheme} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 12, color: txtMuted }}>{dark ? "Light" : "Dark"}</span>
          <div
            className="toggle-track"
            style={{
              width: 40,
              height: 22,
              borderRadius: 11,
              background: dark ? accent : border,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 3,
                left: dark ? 21 : 3,
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: dark ? "#fff" : surface,
                transition: "left 0.3s",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
              }}
            />
          </div>
        </div>

        {/* Wishlist */}
        <button
          onClick={onWishOpen}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 18,
            color: wishlistCount ? accent : txtMuted,
            position: "relative",
          }}
        >
          {wishlistCount > 0 ? "♥" : "♡"}
          {wishlistCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: -6,
                right: -6,
                background: accent,
                color: "#fff",
                borderRadius: "50%",
                width: 16,
                height: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
              }}
            >
              {wishlistCount}
            </span>
          )}
        </button>

        {/* Cart */}
        <button
          className="btn-primary"
          onClick={onCartOpen}
          style={{
            background: accent,
            color: "#fff",
            border: "none",
            padding: "9px 20px",
            borderRadius: 2,
            cursor: "pointer",
            fontSize: 13,
            letterSpacing: 1,
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Bag
          {cartCount > 0 && (
            <span
              style={{
                background: "rgba(255,255,255,0.3)",
                borderRadius: "50%",
                width: 18,
                height: 18,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
              }}
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
