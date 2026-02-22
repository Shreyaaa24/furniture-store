import { useState } from "react";

export default function CartDrawer({ cart, onClose, onRemove, onQty, total, theme }) {
  const [checkout, setCheckout] = useState(false);
  const { surface, border, txt, txtMuted, accent } = theme;

  const shipping = total > 500 ? 0 : 49;

  return (
    <>
      <div
        className="overlay"
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100 }}
      />

      <div
        className="drawer"
        style={{
          position: "fixed",
          right: 0,
          top: 0,
          bottom: 0,
          width: 420,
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
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 300, color: txt }}>
            Your Bag ({cart.reduce((s, i) => s + i.qty, 0)})
          </span>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer", color: txt, fontSize: 24, lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: 80 }}>
              <p style={{ fontSize: 48, marginBottom: 16 }}>∅</p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: txt }}>Your bag is empty</p>
              <p style={{ color: txtMuted, fontSize: 13, marginTop: 8 }}>Add something beautiful</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "20px 0",
                  borderBottom: `1px solid ${border}`,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    background: "#F0EAE0",
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 38,
                    flexShrink: 0,
                  }}
                >
                  {item.img}
                </div>

                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: txt, marginBottom: 4 }}>
                    {item.name}
                  </p>
                  <p style={{ color: txtMuted, fontSize: 12, letterSpacing: 1, marginBottom: 12 }}>
                    {item.category.toUpperCase()}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <button
                      className="qty-btn"
                      onClick={() => onQty(item.id, item.qty - 1)}
                      style={{
                        width: 26, height: 26, borderRadius: "50%",
                        border: `1px solid ${border}`, background: "none",
                        cursor: "pointer", color: txt, fontSize: 16,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >−</button>
                    <span style={{ color: txt, fontSize: 14, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                    <button
                      className="qty-btn"
                      onClick={() => onQty(item.id, item.qty + 1)}
                      style={{
                        width: 26, height: 26, borderRadius: "50%",
                        border: `1px solid ${border}`, background: "none",
                        cursor: "pointer", color: txt, fontSize: 16,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >+</button>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: txt }}>
                    ${(item.price * item.qty).toLocaleString()}
                  </p>
                  <button
                    onClick={() => onRemove(item.id)}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      color: txtMuted, fontSize: 11, letterSpacing: 1, marginTop: 8,
                    }}
                  >
                    REMOVE
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: `1px solid ${border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ color: txtMuted, fontSize: 13 }}>Subtotal</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: txt }}>
                ${total.toLocaleString()}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <span style={{ color: txtMuted, fontSize: 13 }}>Shipping</span>
              <span style={{ color: txtMuted, fontSize: 13 }}>{shipping === 0 ? "Free" : `$${shipping}`}</span>
            </div>

            <div style={{ height: 1, background: border, marginBottom: 20 }} />

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
              <span style={{ fontSize: 15, color: txt, letterSpacing: 1 }}>TOTAL</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, color: txt }}>
                ${(total + shipping).toLocaleString()}
              </span>
            </div>

            {!checkout ? (
              <button
                onClick={() => setCheckout(true)}
                style={{
                  width: "100%",
                  background: accent,
                  color: "#fff",
                  border: "none",
                  padding: "16px",
                  fontSize: 13,
                  letterSpacing: 2,
                  cursor: "pointer",
                  borderRadius: 2,
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                PROCEED TO CHECKOUT
              </button>
            ) : (
              <div style={{ textAlign: "center", padding: "16px", background: "#F0EAE0", borderRadius: 2 }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: "#2A2420" }}>
                  Thank you! ✓
                </p>
                <p style={{ fontSize: 13, color: "#8A7E72", marginTop: 4 }}>
                  Your order is being prepared with care.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
