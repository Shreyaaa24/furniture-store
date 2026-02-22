export default function WishlistDrawer({ wishlist, onClose, onToggleWishlist, onAddToCart, theme }) {
  const { surface, border, txt, txtMuted, accent } = theme;

  return (
    <>
      <div
        className="overlay"
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100 }}
      />

      <div
        className="wish-drawer"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          width: 380,
          background: surface,
          zIndex: 101,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "28px 24px",
            borderBottom: `1px solid ${border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: txt }}>
            Wishlist ({wishlist.length})
          </span>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer", color: txt, fontSize: 20 }}
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {wishlist.length === 0 ? (
            <p style={{ color: txtMuted, textAlign: "center", marginTop: 60, fontSize: 14 }}>
              Your wishlist is empty
            </p>
          ) : (
            wishlist.map((p) => (
              <div
                key={p.id}
                style={{
                  display: "flex",
                  gap: 14,
                  padding: "16px 0",
                  borderBottom: `1px solid ${border}`,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    background: "#F0EAE0",
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 30,
                    flexShrink: 0,
                  }}
                >
                  {p.img}
                </div>

                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: txt }}>
                    {p.name}
                  </p>
                  <p style={{ color: txtMuted, fontSize: 13 }}>${p.price.toLocaleString()}</p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <button
                    onClick={() => { onAddToCart(p); }}
                    style={{
                      background: accent,
                      color: "#fff",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: 2,
                      cursor: "pointer",
                      fontSize: 11,
                    }}
                  >
                    Add
                  </button>
                  <button
                    onClick={() => onToggleWishlist(p)}
                    style={{
                      background: "none",
                      border: `1px solid ${border}`,
                      color: txtMuted,
                      padding: "4px 10px",
                      borderRadius: 2,
                      cursor: "pointer",
                      fontSize: 11,
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
