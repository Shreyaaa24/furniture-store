import { CATEGORIES, SORT_OPTIONS } from "../data/products";

export default function Filters({
  theme,
  category,
  onCategory,
  sort,
  onSort,
  search,
  onSearch,
  priceMax,
  onPriceMax,
  resultCount,
}) {
  const { surface, border, surfaceAlt, txt, txtMuted, accent } = theme;

  return (
    <>
      {/* Category + Search + Sort bar */}
      <div
        style={{
          padding: "28px 40px",
          borderBottom: `1px solid ${border}`,
          display: "flex",
          gap: 16,
          alignItems: "center",
          flexWrap: "wrap",
          background: surface,
        }}
      >
        {/* Search */}
        <div style={{ position: "relative", flexGrow: 1, maxWidth: 280 }}>
          <span
            style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
              color: txtMuted,
              fontSize: 14,
            }}
          >
            ⌕
          </span>
          <input
            className="search-input"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search furniture..."
            style={{
              width: "100%",
              padding: "9px 12px 9px 32px",
              border: `1px solid ${border}`,
              borderRadius: 2,
              background: surfaceAlt,
              color: txt,
              fontSize: 13,
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
        </div>

        {/* Category pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className="cat-pill"
              onClick={() => onCategory(c)}
              style={{
                padding: "7px 16px",
                borderRadius: 1,
                border: `1px solid ${category === c ? accent : border}`,
                background: category === c ? accent : "transparent",
                color: category === c ? "#fff" : txtMuted,
                fontSize: 12,
                letterSpacing: 1,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {c.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => onSort(e.target.value)}
          style={{
            marginLeft: "auto",
            padding: "9px 14px",
            border: `1px solid ${border}`,
            borderRadius: 2,
            background: surfaceAlt,
            color: txt,
            fontSize: 13,
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Price range bar */}
      <div
        style={{
          padding: "16px 40px",
          borderBottom: `1px solid ${border}`,
          background: surface,
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <span style={{ fontSize: 12, color: txtMuted, letterSpacing: 1 }}>MAX PRICE</span>
        <input
          type="range"
          min={200}
          max={4000}
          step={50}
          value={priceMax}
          onChange={(e) => onPriceMax(Number(e.target.value))}
          style={{ flex: 1, maxWidth: 300, background: border }}
        />
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: txt, minWidth: 80 }}>
          ${priceMax.toLocaleString()}
        </span>
        <span style={{ fontSize: 12, color: txtMuted }}>{resultCount} items</span>
      </div>
    </>
  );
}
