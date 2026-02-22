export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      className="toast"
      style={{
        position: "fixed",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        background: "#C4A882",
        color: "#fff",
        padding: "12px 28px",
        borderRadius: 2,
        fontSize: 14,
        zIndex: 999,
        whiteSpace: "nowrap",
        letterSpacing: 0.5,
      }}
    >
      {message}
    </div>
  );
}
