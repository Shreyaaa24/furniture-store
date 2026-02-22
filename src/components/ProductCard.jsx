export default function ProductCard({ product, theme, onAddToCart, onToggleWishlist, inCart, inWish, onViewDetail }) {
  const { surface, surfaceAlt, border, txt, txtMuted, accent, dark } = theme;

  return (
    <div className="card">
      <div
        className="card-inner"
        style={{
          background: surface,
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: dark
            ? "0 4px 24px rgba(0,0,0,0.3)"
            : "0 4px 24px rgba(0,0,0,0.06)",
        }}
      >
        {/* Image area */}
        <div
          onClick={() => onViewDetail(product)}
          style={{
            background: surfaceAlt,
            aspectRatio: "4/3",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: 80, userSelect: "none" }}>{product.img}</span>

          {product.tag && (
            <span
              style={{
                position: "absolute",
                top: 12,
                left: 12,
                background: product.tag === "Sale" ? "#8B6A4F" : accent,
                color: "#fff",
                fontSize: 10,
                letterSpacing: 2,
                padding: "3px 8px",
                borderRadius: 1,
              }}
            >
              {product.tag.toUpperCase()}
            </span>
          )}

          <button
            className="wish-btn"
            onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
            style={{
              position: "absolute",
              top: 10,
              right: 12,
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 22,
              color: inWish ? accent : txtMuted,
            }}
          >
            {inWish ? "♥" : "♡"}
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: "20px" }}>
          <p style={{ fontSize: 11, color: txtMuted, letterSpacing: 2, marginBottom: 6 }}>
            {product.category.toUpperCase()}
          </p>
          <h3
            onClick={() => onViewDetail(product)}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 22,
              fontWeight: 400,
              cursor: "pointer",
              lineHeight: 1.2,
              color: txt,
            }}
          >
            {product.name}
          </h3>

          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
            <span className="star">{"★".repeat(Math.floor(product.rating))}</span>
            <span style={{ fontSize: 12, color: txtMuted }}>
              {product.rating} ({product.reviews})
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 300, color: txt }}>
              ${product.price.toLocaleString()}
            </span>
            <button
              className="btn-primary"
              onClick={() => onAddToCart(product)}
              style={{
                background: inCart ? surfaceAlt : accent,
                color: inCart ? accent : "#fff",
                border: `1px solid ${accent}`,
                padding: "9px 16px",
                borderRadius: 2,
                cursor: "pointer",
                fontSize: 12,
                letterSpacing: 1,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {inCart ? `IN BAG (${inCart.qty})` : "ADD"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
