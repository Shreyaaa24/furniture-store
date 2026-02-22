import Navbar from "./Navbar";

export default function ProductDetail({
  product,
  theme,
  onBack,
  onAddToCart,
  onToggleWishlist,
  inCart,
  inWish,
  onCartOpen,
  cartCount,
  onToggleTheme,
  wishlistCount,
  onWishOpen,
}) {
  const { bg, surface, surfaceAlt, border, txt, txtMuted, accent } = theme;

  return (
    <div style={{ minHeight: "100vh", background: bg, color: txt }}>
      <Navbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        onCartOpen={onCartOpen}
        onWishOpen={onWishOpen}
      />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "60px 40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
        }}
      >
        {/* Product image */}
        <div
          style={{
            background: surfaceAlt,
            borderRadius: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 180,
            aspectRatio: "1",
            userSelect: "none",
          }}
        >
          {product.img}
        </div>

        {/* Product info */}
        <div style={{ paddingTop: 20 }}>
          <button
            onClick={onBack}
            style={{
              background: "none",
              border: "none",
              color: txtMuted,
              cursor: "pointer",
              fontSize: 13,
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            ← Back to Shop
          </button>

          {product.tag && (
            <span
              style={{
                background: accent,
                color: "#fff",
                fontSize: 11,
                letterSpacing: 2,
                padding: "3px 10px",
                borderRadius: 1,
                fontWeight: 500,
              }}
            >
              {product.tag.toUpperCase()}
            </span>
          )}

          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 48,
              fontWeight: 300,
              lineHeight: 1.1,
              marginTop: 16,
              color: txt,
            }}
          >
            {product.name}
          </h1>

          <p style={{ color: txtMuted, fontSize: 13, letterSpacing: 1, marginTop: 8 }}>
            {product.category.toUpperCase()}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
            {[...Array(5)].map((_, i) => (
              <span key={i} className="star">
                {i < Math.floor(product.rating) ? "★" : "☆"}
              </span>
            ))}
            <span style={{ color: txtMuted, fontSize: 13 }}>
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <p style={{ marginTop: 24, color: txtMuted, lineHeight: 1.8, fontSize: 15 }}>
            {product.desc}
          </p>

          <div style={{ margin: "32px 0", height: 1, background: border }} />

          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, color: txt }}>
            ${product.price.toLocaleString()}
          </div>
          <p style={{ color: txtMuted, fontSize: 12, marginTop: 4 }}>
            Free shipping on orders over $500
          </p>

          <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
            <button
              className="btn-primary"
              onClick={() => onAddToCart(product)}
              style={{
                flex: 1,
                background: accent,
                color: "#fff",
                border: "none",
                padding: "16px 0",
                fontSize: 13,
                letterSpacing: 2,
                cursor: "pointer",
                borderRadius: 2,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {inCart ? "ADD AGAIN" : "ADD TO CART"}
            </button>

            <button
              className="wish-btn"
              onClick={() => onToggleWishlist(product)}
              style={{
                border: `1px solid ${border}`,
                background: inWish ? accent : "none",
                color: inWish ? "#fff" : txt,
                width: 52,
                cursor: "pointer",
                borderRadius: 2,
                fontSize: 18,
              }}
            >
              {inWish ? "♥" : "♡"}
            </button>
          </div>

          <div
            style={{
              marginTop: 32,
              background: surfaceAlt,
              borderRadius: 4,
              padding: 20,
            }}
          >
            <p style={{ fontSize: 13, color: txtMuted, lineHeight: 2 }}>
              ✓ In stock — ships in 2–4 weeks<br />
              ✓ 30-day returns<br />
              ✓ 5-year craftsmanship guarantee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
