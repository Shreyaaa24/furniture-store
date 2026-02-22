import { useState, useMemo } from "react";
import { PRODUCTS } from "./data/products";
import { useTheme } from "./hooks/useTheme";
import { useCart } from "./hooks/useCart";
import { useWishlist } from "./hooks/useWishlist";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Filters from "./components/Filters";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./components/ProductDetail";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import "./styles/globals.css";

export default function App() {
  const { theme, toggle: toggleTheme } = useTheme();
  const { cart, addToCart, removeFromCart, updateQty, cartTotal, cartCount } = useCart();
  const { wishlist, toggleWishlist, isWishlisted } = useWishlist();

  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("");
  const [priceMax, setPriceMax] = useState(4000);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);

  const [toast, setToast] = useState(null);
  const [page, setPage] = useState("shop"); // "shop" | "product"
  const [selectedProduct, setSelectedProduct] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to cart`);
  };

  const handleToggleWishlist = (product) => {
    const wasWishlisted = isWishlisted(product.id);
    toggleWishlist(product);
    showToast(wasWishlisted ? "Removed from wishlist" : "Added to wishlist ♡");
  };

  const handleViewDetail = (product) => {
    setSelectedProduct(product);
    setPage("product");
  };

  const filtered = useMemo(() => {
    let arr = PRODUCTS;
    if (category !== "All") arr = arr.filter((p) => p.category === category);
    if (search) arr = arr.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    );
    arr = arr.filter((p) => p.price <= priceMax);

    switch (sort) {
      case "price-asc":  return [...arr].sort((a, b) => a.price - b.price);
      case "price-desc": return [...arr].sort((a, b) => b.price - a.price);
      case "rating":     return [...arr].sort((a, b) => b.rating - a.rating);
      case "reviews":    return [...arr].sort((a, b) => b.reviews - a.reviews);
      default:           return arr;
    }
  }, [category, sort, search, priceMax]);

  const { bg, surface, surfaceAlt, border, txt, txtMuted } = theme;

  if (page === "product" && selectedProduct) {
    return (
      <>
        <ProductDetail
          product={selectedProduct}
          theme={theme}
          onBack={() => setPage("shop")}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          inCart={cart.find((i) => i.id === selectedProduct.id)}
          inWish={isWishlisted(selectedProduct.id)}
          onCartOpen={() => setCartOpen(true)}
          cartCount={cartCount}
          onToggleTheme={toggleTheme}
          wishlistCount={wishlist.length}
          onWishOpen={() => setWishOpen(true)}
        />
        <Toast message={toast} />
        {cartOpen && (
          <CartDrawer
            cart={cart}
            onClose={() => setCartOpen(false)}
            onRemove={removeFromCart}
            onQty={updateQty}
            total={cartTotal}
            theme={theme}
          />
        )}
        {wishOpen && (
          <WishlistDrawer
            wishlist={wishlist}
            onClose={() => setWishOpen(false)}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            theme={theme}
          />
        )}
      </>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: bg, color: txt }}>
      {/* Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartOpen={() => setCartOpen(true)}
        onWishOpen={() => setWishOpen(true)}
      />

      {/* Hero */}
      <Hero theme={theme} />

      {/* Filters */}
      <Filters
        theme={theme}
        category={category}
        onCategory={setCategory}
        sort={sort}
        onSort={setSort}
        search={search}
        onSearch={setSearch}
        priceMax={priceMax}
        onPriceMax={setPriceMax}
        resultCount={filtered.length}
      />

      {/* Product Grid */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "48px 40px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: txtMuted }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>∅</div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, color: txt }}>
              No pieces found
            </p>
            <p style={{ fontSize: 13, marginTop: 8 }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 28,
            }}
          >
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                theme={theme}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onViewDetail={handleViewDetail}
                inCart={cart.find((i) => i.id === product.id)}
                inWish={isWishlisted(product.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer theme={theme} />

      {/* Toast */}
      <Toast message={toast} />

      {/* Drawers */}
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onQty={updateQty}
          total={cartTotal}
          theme={theme}
        />
      )}
      {wishOpen && (
        <WishlistDrawer
          wishlist={wishlist}
          onClose={() => setWishOpen(false)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          theme={theme}
        />
      )}
    </div>
  );
}
