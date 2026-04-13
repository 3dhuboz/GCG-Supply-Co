import { useState, useEffect, useCallback } from "react";

const LOGO_URL = "/icons/logo.png";

const PRODUCTS = [
  { id: 1, name: "Ya Listening Hoodie", subtitle: "Truck Graphic Pullover", price: 51.67, badge: "HOT", category: "hoodies", rating: 4.9, img: "https://i.etsystatic.com/64085023/r/il/ffebe5/7893115976/il_340x270.7893115976_qihd.jpg" },
  { id: 2, name: "Safety Feature Hoodie", subtitle: "Three-Panel Fleece", price: 57.73, badge: null, category: "hoodies", rating: 4.7, img: "https://i.etsystatic.com/64085023/r/il/db8a83/7936029709/il_340x270.7936029709_hzap.jpg" },
  { id: 3, name: "Driven a Truck? Hoodie", subtitle: "Semi Truck Graphic", price: 61.17, badge: null, category: "hoodies", rating: 4.8, img: "https://i.etsystatic.com/64085023/r/il/82f7bf/7877996301/il_340x270.7877996301_2uqi.jpg" },
  { id: 4, name: "Earned Not Given Tee", subtitle: "Motivational Gym Tee", price: 31.52, badge: "NEW", category: "tees", rating: 4.6, img: "https://i.etsystatic.com/64085023/r/il/bf1a86/7934019621/il_340x270.7934019621_ig4a.jpg" },
  { id: 5, name: "GCG Crest Logo Tee", subtitle: "Vintage Shield Graphic", price: 32.52, badge: null, category: "tees", rating: 4.5, img: "https://i.etsystatic.com/64085023/r/il/e10931/7694423334/il_340x270.7694423334_cm51.jpg" },
  { id: 6, name: "You Know What I Reckon Tee", subtitle: "GCG Logo T-Shirt", price: 45.83, badge: null, category: "tees", rating: 4.8, img: "https://i.etsystatic.com/64085023/r/il/f7df19/7694433196/il_340x270.7694433196_os5w.jpg" },
  { id: 7, name: "Frothy Bucket Hat", subtitle: "All-Over Print", price: 22.15, badge: "POPULAR", category: "accessories", rating: 4.9, img: "https://i.etsystatic.com/64085023/r/il/195542/7703798800/il_340x270.7703798800_43a7.jpg" },
  { id: 8, name: "Vintage Badge Trucker Cap", subtitle: "Distressed Logo Mesh", price: 19.20, badge: null, category: "accessories", rating: 4.7, img: "https://i.etsystatic.com/64085023/r/il/b2e329/7887586796/il_340x270.7887586796_m3r9.jpg" },
  { id: 9, name: "Pencil Pushing Cap", subtitle: "Distressed Baseball Hat", price: 23.19, badge: null, category: "accessories", rating: 4.5, img: "https://i.etsystatic.com/64085023/r/il/529ffa/7879413142/il_340x270.7879413142_fxly.jpg" },
  { id: 10, name: "GCG Logo Crewneck", subtitle: "Minimal Chest Print", price: 43.17, badge: null, category: "hoodies", rating: 4.6, img: "https://i.etsystatic.com/64085023/r/il/89592c/7927363905/il_340x270.7927363905_5tao.jpg" },
  { id: 11, name: "Shield Logo Swim Shorts", subtitle: "Mid-Length Beach Trunks", price: 40.22, badge: "NEW", category: "accessories", rating: 4.8, img: "https://i.etsystatic.com/64085023/r/il/bfc763/7935547739/il_340x270.7935547739_fxkj.jpg" },
  { id: 12, name: "Kiss-Cut Stickers", subtitle: "GCG Logo Sticker Pack", price: 4.42, badge: null, category: "accessories", rating: 5.0, img: "https://i.etsystatic.com/64085023/r/il/3fccb0/7656247828/il_340x270.7656247828_jj6x.jpg" },
  { id: 13, name: "Frothy Lads Tank Top", subtitle: "Beer Glasses Graphic", price: 37.28, badge: null, category: "tees", rating: 4.7, img: "https://i.etsystatic.com/64085023/r/il/fcf6af/7893304194/il_340x270.7893304194_b7qr.jpg" },
  { id: 14, name: "GCG Shield Teddy Bear", subtitle: "Logo Plush Bear", price: 35.33, badge: null, category: "accessories", rating: 5.0, img: "https://i.etsystatic.com/64085023/r/il/ae0511/7893297172/il_340x270.7893297172_as42.jpg" },
];

const CATEGORIES = ["all", "hoodies", "tees", "accessories"];
const SIZES = ["S", "M", "L", "XL", "XXL"];
const GST_RATE = 0.10;

/* Star rating component */
function StarRating({ rating, size = 14 }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<span key={i} style={{ color: "#d4571f", fontSize: size }}>&#9733;</span>);
    } else if (i - rating < 1 && i - rating > 0) {
      stars.push(<span key={i} style={{ color: "#d4571f", fontSize: size, opacity: 0.5 }}>&#9733;</span>);
    } else {
      stars.push(<span key={i} style={{ color: "#e8e3d6", fontSize: size }}>&#9733;</span>);
    }
  }
  return <span style={{ display: "inline-flex", gap: 1, alignItems: "center" }}>{stars}</span>;
}

/* Badge color helper */
const badgeStyle = (badge) => {
  if (badge === "POPULAR") return { background: "#2d3e50", color: "#ffffff" };
  return { background: "#d4571f", color: "#ffffff" };
};

/* ================================================================
   MAIN COMPONENT
   ================================================================ */
export default function GCGSupplyPWA() {
  const [activeTab, setActiveTab] = useState("home");
  const [category, setCategory] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState(null);

  // Product detail state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Cart state — load from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try { const saved = localStorage.getItem("gcg_cart"); return saved ? JSON.parse(saved) : []; } catch { return []; }
  });
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(() => {
    try { const saved = localStorage.getItem("gcg_promo"); return saved ? JSON.parse(saved) : null; } catch { return null; }
  });

  // Checkout state
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); } }, [toast]);

  // Persist cart to localStorage
  useEffect(() => { localStorage.setItem("gcg_cart", JSON.stringify(cartItems)); }, [cartItems]);
  useEffect(() => { localStorage.setItem("gcg_promo", JSON.stringify(promoApplied)); }, [promoApplied]);

  // Check URL params for Stripe redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("success") === "true") {
      setActiveTab("success");
      setCartItems([]);
      setPromoApplied(null);
      setPromoCode("");
      window.history.replaceState({}, "", "/");
    } else if (params.get("canceled") === "true") {
      setActiveTab("cart");
      setToast("Checkout canceled — your cart is still here");
      window.history.replaceState({}, "", "/");
    }
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = useCallback((product, size = "M") => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { product, size, qty: 1 }];
    });
    setToast(`${product.name} added`);
  }, []);

  const updateQty = useCallback((productId, size, delta) => {
    setCartItems((prev) => {
      return prev
        .map((i) =>
          i.product.id === productId && i.size === size
            ? { ...i, qty: i.qty + delta }
            : i
        )
        .filter((i) => i.qty > 0);
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setPromoApplied(null);
    setPromoCode("");
  }, []);

  const handleCheckout = useCallback(async () => {
    setCheckoutLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map((i) => ({
            name: i.product.name,
            price: i.product.price,
            qty: i.qty,
            size: i.size,
            image: i.product.img,
          })),
          promoCode: promoApplied?.code || null,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setToast(data.error || "Checkout failed");
        setCheckoutLoading(false);
      }
    } catch {
      setToast("Connection error — please try again");
      setCheckoutLoading(false);
    }
  }, [cartItems, promoApplied]);

  const applyPromo = useCallback(() => {
    const code = promoCode.trim().toUpperCase();
    if (code === "GCG10") {
      setPromoApplied({ code, discount: 0.10, label: "10% OFF" });
      setToast("Promo GCG10 applied!");
    } else if (code === "TRUCKIE") {
      setPromoApplied({ code, discount: 0.15, label: "15% OFF" });
      setToast("Promo TRUCKIE applied!");
    } else {
      setToast("Invalid promo code");
      setPromoApplied(null);
    }
  }, [promoCode]);

  const openProduct = useCallback((product) => {
    setSelectedProduct(product);
    setSelectedSize("M");
    setActiveImageIndex(0);
    setActiveTab("product");
    window.scrollTo(0, 0);
  }, []);

  const goBack = useCallback(() => {
    setActiveTab("shop");
    setSelectedProduct(null);
  }, []);

  const subtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const discountAmount = promoApplied ? subtotal * promoApplied.discount : 0;
  const afterDiscount = subtotal - discountAmount;
  const gst = afterDiscount * GST_RATE;
  const total = afterDiscount + gst;

  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  const featuredProduct = PRODUCTS[0];

  /* ================================================================
     RENDER
     ================================================================ */
  return (
    <div style={{
      width: "100%", minHeight: "100vh", margin: 0,
      fontFamily: "'Inter', sans-serif",
      background: "#f5f1e8", color: "#1a1510",
    }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f5f1e8; }
        ::-webkit-scrollbar-thumb { background: #d4571f; border-radius: 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        @keyframes toastIn { from { opacity: 0; transform: translateY(14px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.7; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes checkmark { from { stroke-dashoffset: 50; } to { stroke-dashoffset: 0; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
        input::placeholder { color: #6b5d4f; }
        html, body { background: #f5f1e8; margin: 0; scroll-behavior: smooth; }
        .product-card { transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease; }
        .product-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(26,21,16,0.1); border-color: #d4571f !important; }
        .btn-primary { transition: all 0.2s ease; }
        .btn-primary:active { transform: scale(0.97); }
        .img-skeleton { animation: pulse 1.5s ease-in-out infinite; background: #e8e3d6; }
      `}</style>

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)",
          background: "#d4571f", color: "#fff",
          padding: "10px 28px", fontFamily: "'Inter', sans-serif", fontSize: 13,
          fontWeight: 600, letterSpacing: 0.5, borderRadius: 0,
          zIndex: 200, animation: "toastIn 0.25s ease-out",
          boxShadow: "0 4px 16px rgba(212,87,31,0.3)", whiteSpace: "nowrap",
        }}>{toast}</div>
      )}

      {/* ============================================================
          TOP NAVIGATION
          ============================================================ */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(245,241,232,0.95)",
        backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(26,21,16,0.1)",
        padding: "0 24px",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 72,
        }}>
          {/* Mobile hamburger */}
          <button onClick={() => setMobileMenuOpen(true)} style={{
            background: "none", border: "none", cursor: "pointer", padding: 5,
            display: "none",
            flexDirection: "column", gap: 5,
          }} className="mobile-menu-btn">
            <span style={{ display: "block", width: 22, height: 2, background: "#1a1510" }} />
            <span style={{ display: "block", width: 16, height: 2, background: "#1a1510" }} />
            <span style={{ display: "block", width: 22, height: 2, background: "#1a1510" }} />
          </button>

          {/* Logo */}
          <div style={{ cursor: "pointer", flexShrink: 0 }} onClick={() => setActiveTab("home")}>
            <img src={LOGO_URL} alt="GCG Supply Co" style={{
              height: 56, objectFit: "contain",
              mixBlendMode: "multiply",
            }} />
          </div>

          {/* Desktop nav links */}
          <div style={{
            display: "flex", alignItems: "center", gap: 36,
          }} className="desktop-nav-links">
            {[
              { label: "Shop", tab: "shop" },
              { label: "About", tab: "about" },
              { label: "Contact", tab: "contact" },
            ].map((link) => (
              <button key={link.label} onClick={() => {
                if (link.tab === "shop") { setActiveTab("shop"); setCategory("all"); }
                else if (link.tab === "about") { setActiveTab("home"); }
                else { setActiveTab("home"); }
              }} style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500,
                color: "#1a1510", transition: "color 0.2s", letterSpacing: 0.5,
              }}
                onMouseEnter={(e) => e.target.style.color = "#d4571f"}
                onMouseLeave={(e) => e.target.style.color = "#1a1510"}
              >{link.label}</button>
            ))}
          </div>

          {/* Cart button */}
          <button onClick={() => setActiveTab("cart")} style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500,
            color: "#1a1510", display: "flex", alignItems: "center", gap: 6,
            transition: "color 0.2s",
          }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#d4571f"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#1a1510"}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            Cart{cartCount > 0 && ` (${cartCount})`}
          </button>
        </div>

        {/* Responsive styles injected */}
        <style>{`
          @media (max-width: 768px) {
            .mobile-menu-btn { display: flex !important; }
            .desktop-nav-links { display: none !important; }
          }
          @media (min-width: 769px) {
            .mobile-menu-btn { display: none !important; }
            .desktop-nav-links { display: flex !important; }
          }
        `}</style>
      </nav>

      {/* Mobile slide menu */}
      {mobileMenuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 150 }}>
          <div onClick={() => setMobileMenuOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(26,21,16,0.6)", backdropFilter: "blur(4px)" }} />
          <div style={{
            position: "relative", width: "80%", maxWidth: 320, height: "100%",
            animation: "slideIn 0.2s ease-out",
            background: "#f5f1e8",
            borderRight: "2px solid #d4571f",
            display: "flex", flexDirection: "column",
          }}>
            <button onClick={() => setMobileMenuOpen(false)} style={{
              position: "absolute", top: 16, right: 16, background: "none", border: "none",
              color: "#d4571f", fontSize: 24, cursor: "pointer", zIndex: 2,
            }}>&#10005;</button>

            <div style={{
              padding: "32px 24px 20px",
              borderBottom: "1px solid rgba(26,21,16,0.1)",
            }}>
              <img src={LOGO_URL} alt="GCG Supply Co" style={{
                width: 100, height: 100, objectFit: "contain",
                mixBlendMode: "multiply",
              }} />
            </div>

            <div style={{ flex: 1, padding: "8px 0" }}>
              {[
                { name: "Home", tab: "home" },
                { name: "Shop All", tab: "shop" },
                { name: "Hoodies & Crews", tab: "shop", cat: "hoodies" },
                { name: "Tees & Tanks", tab: "shop", cat: "tees" },
                { name: "Headwear & Gear", tab: "shop", cat: "accessories" },
                { name: "About", tab: "home" },
                { name: "Cart", tab: "cart" },
              ].map((item, i) => (
                <button key={i} onClick={() => {
                  setMobileMenuOpen(false);
                  setActiveTab(item.tab);
                  if (item.cat) setCategory(item.cat);
                  else if (item.tab === "shop") setCategory("all");
                }}
                  style={{
                    width: "100%", background: "none", border: "none",
                    borderBottom: "1px solid rgba(26,21,16,0.06)",
                    color: "#1a1510", fontFamily: "'Inter', sans-serif", fontSize: 13,
                    fontWeight: 500, letterSpacing: 2, textAlign: "left", padding: "16px 24px",
                    cursor: "pointer", textTransform: "uppercase",
                    transition: "color 0.15s, background 0.15s",
                  }}
                  onMouseEnter={(e) => { e.target.style.color = "#d4571f"; e.target.style.background = "rgba(212,87,31,0.04)"; }}
                  onMouseLeave={(e) => { e.target.style.color = "#1a1510"; e.target.style.background = "none"; }}
                >{item.name}</button>
              ))}
            </div>

            <div style={{ padding: "16px 24px 24px", borderTop: "1px solid rgba(26,21,16,0.1)" }}>
              <div style={{ fontSize: 10, color: "#6b5d4f", letterSpacing: 3, textAlign: "center", fontFamily: "'Inter', sans-serif", fontWeight: 500, textTransform: "uppercase" }}>
                Tasmania &middot; Est 2010
              </div>
            </div>
          </div>
        </div>
      )}


      {/* ============================================================
          HOME TAB
          ============================================================ */}
      {activeTab === "home" && (
        <>
          {/* HERO - Split Screen */}
          <section style={{
            minHeight: "100vh", display: "grid",
            gridTemplateColumns: "1fr 1fr",
            animation: loaded ? "fadeIn 0.6s ease-out" : "none",
          }} className="hero-section">
            {/* Left column - content */}
            <div style={{
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "80px 64px",
              background: "#f5f1e8",
            }} className="hero-left">
              {/* Label */}
              <div style={{
                display: "flex", alignItems: "center", gap: 10, marginBottom: 24,
              }}>
                <div style={{ width: 8, height: 8, borderRadius: 0, background: "#d4571f" }} />
                <span style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500,
                  letterSpacing: "0.3em", color: "#6b5d4f", textTransform: "uppercase",
                }}>Original Trucking Gear</span>
              </div>

              {/* Headline */}
              <h1 style={{
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 72, lineHeight: 0.9,
                letterSpacing: 1, marginBottom: 20, color: "#1a1510",
              }}>
                BUILT FOR<br />THE LONG <span style={{ color: "#d4571f" }}>HAUL</span>
              </h1>

              {/* Subtext */}
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 16, lineHeight: 1.7,
                color: "#6b5d4f", fontWeight: 400, maxWidth: 400, marginBottom: 36,
              }}>
                Premium trucking apparel for drivers who live life on the open road.
              </p>

              {/* Stats row */}
              <div style={{
                display: "flex", gap: 0, marginBottom: 40,
                borderTop: "1px solid rgba(26,21,16,0.1)",
              }}>
                {[
                  { top: "100%", bottom: "Australian Made" },
                  { top: "62", bottom: "Products" },
                  { top: "EST", bottom: "2010" },
                ].map((stat, i) => (
                  <div key={i} style={{
                    flex: 1, padding: "20px 0",
                    borderRight: i < 2 ? "1px solid rgba(26,21,16,0.1)" : "none",
                    textAlign: "center",
                  }}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: "#1a1510", lineHeight: 1 }}>{stat.top}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "#6b5d4f", fontWeight: 500, letterSpacing: 1, marginTop: 4 }}>{stat.bottom}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => setActiveTab("shop")} className="btn-primary" style={{
                  background: "#d4571f", color: "#fff", border: "none",
                  fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
                  padding: "16px 32px", cursor: "pointer", transition: "all 0.2s",
                  borderRadius: 0, letterSpacing: 0.5,
                }}
                  onMouseEnter={(e) => { e.target.style.background = "#b8471a"; }}
                  onMouseLeave={(e) => { e.target.style.background = "#d4571f"; }}
                >Shop Collection &rarr;</button>
                <button style={{
                  background: "transparent", color: "#1a1510",
                  border: "2px solid #1a1510",
                  fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
                  padding: "16px 32px", cursor: "pointer", transition: "all 0.2s",
                  borderRadius: 0, letterSpacing: 0.5,
                }}
                  onMouseEnter={(e) => { e.target.style.borderColor = "#d4571f"; e.target.style.color = "#d4571f"; }}
                  onMouseLeave={(e) => { e.target.style.borderColor = "#1a1510"; e.target.style.color = "#1a1510"; }}
                >Our Story</button>
              </div>
            </div>

            {/* Right column - image */}
            <div style={{
              position: "relative", overflow: "hidden",
              background: "#2d3e50",
              backgroundImage: "url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80')",
              backgroundSize: "cover", backgroundPosition: "center",
            }} className="hero-right">
              {/* Dark overlay at bottom */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 100%)",
              }} />

              {/* Logo watermark */}
              <div style={{
                position: "absolute", top: "50%", left: "50%",
                transform: "translate(-50%, -50%)",
              }}>
                <img src={LOGO_URL} alt="" style={{ width: 200, height: 200, objectFit: "contain", opacity: 0.3, filter: "brightness(2)" }} />
              </div>

              {/* Floating card bottom-right */}
              <div style={{
                position: "absolute", bottom: 32, right: 32,
                background: "#ffffff", border: "2px solid #d4571f",
                padding: "20px 24px", maxWidth: 260,
              }}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.2em", color: "#d4571f", marginBottom: 4, textTransform: "uppercase" }}>Since 2010</div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: "#1a1510", marginBottom: 6 }}>QUALITY GEAR</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#6b5d4f", lineHeight: 1.6 }}>Trusted by truckies Australia-wide.</div>
              </div>
            </div>

            {/* Hero responsive */}
            <style>{`
              @media (max-width: 768px) {
                .hero-section { grid-template-columns: 1fr !important; min-height: auto !important; }
                .hero-left { padding: 48px 24px !important; }
                .hero-left h1 { font-size: 52px !important; }
                .hero-right { min-height: 50vh; }
              }
            `}</style>
          </section>


          {/* FEATURED PRODUCT */}
          <section style={{
            background: "#f0ebe0", padding: "80px 24px",
          }}>
            <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }} className="featured-grid">
              {/* Image */}
              <div style={{
                border: "2px solid #d4571f", overflow: "hidden",
                aspectRatio: "1", position: "relative",
              }}>
                <img src={featuredProduct.img} alt={featuredProduct.name} style={{
                  width: "100%", height: "100%", objectFit: "cover",
                }} />
              </div>

              {/* Content */}
              <div>
                <div style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500,
                  letterSpacing: "0.3em", color: "#d4571f", marginBottom: 12, textTransform: "uppercase",
                }}>Featured Item</div>

                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, lineHeight: 1,
                  letterSpacing: 1, color: "#1a1510", marginBottom: 16,
                }}>{featuredProduct.name}</h2>

                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.7,
                  color: "#6b5d4f", fontWeight: 400, marginBottom: 24,
                }}>
                  Premium heavyweight fleece with a relaxed fit. Features front graphic print on soft-touch fabric. Pre-shrunk and garment-dyed for a vintage feel.
                </p>

                {/* Feature bullets */}
                {["Premium heavyweight fleece fabric", "Relaxed fit with ribbed cuffs", "Garment-dyed vintage finish"].map((feature, i) => (
                  <div key={i} style={{
                    borderLeft: "4px solid #d4571f", paddingLeft: 16,
                    marginBottom: 12, fontFamily: "'Inter', sans-serif", fontSize: 14,
                    color: "#1a1510", fontWeight: 500,
                  }}>{feature}</div>
                ))}

                <div style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 36, fontWeight: 700,
                  color: "#d4571f", margin: "24px 0",
                }}>${featuredProduct.price.toFixed(2)}</div>

                <button onClick={() => addToCart(featuredProduct)} className="btn-primary" style={{
                  width: "100%", background: "#d4571f", color: "#fff", border: "none",
                  fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
                  padding: "16px 32px", cursor: "pointer", borderRadius: 0,
                  letterSpacing: 1, transition: "background 0.2s",
                }}
                  onMouseEnter={(e) => { e.target.style.background = "#b8471a"; }}
                  onMouseLeave={(e) => { e.target.style.background = "#d4571f"; }}
                >ADD TO CART</button>
              </div>
            </div>

            <style>{`
              @media (max-width: 768px) {
                .featured-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
              }
            `}</style>
          </section>


          {/* PRODUCT GRID - "GEAR UP" */}
          <section style={{ background: "#f5f1e8", padding: "80px 24px" }}>
            <div style={{ maxWidth: 1280, margin: "0 auto" }}>
              {/* Section header */}
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <div style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500,
                  letterSpacing: "0.3em", color: "#d4571f", marginBottom: 8, textTransform: "uppercase",
                }}>Shop the Collection</div>
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 56, lineHeight: 1,
                  letterSpacing: 2, color: "#1a1510",
                }}>GEAR UP</h2>
              </div>

              {/* Product grid */}
              <div style={{
                display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20,
              }} className="product-grid">
                {PRODUCTS.slice(0, 6).map((p, i) => (
                  <div key={p.id} onClick={() => openProduct(p)} className="product-card" style={{
                    background: "#ffffff", border: "2px solid rgba(26,21,16,0.1)",
                    cursor: "pointer", position: "relative", overflow: "hidden",
                    animation: `fadeUp 0.4s ease-out ${i * 0.08}s both`,
                  }}
                  >
                    {/* Badge */}
                    {p.badge && (
                      <div style={{
                        position: "absolute", top: 12, left: 12, zIndex: 2,
                        ...badgeStyle(p.badge),
                        fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700,
                        letterSpacing: 1.5, padding: "4px 10px",
                        textTransform: "uppercase",
                      }}>{p.badge === "HOT" ? "BESTSELLER" : p.badge}</div>
                    )}

                    {/* Image */}
                    <div style={{ width: "100%", aspectRatio: "1", overflow: "hidden", background: "#e8e3d6" }}>
                      <img src={p.img} alt={p.name} style={{
                        width: "100%", height: "100%", objectFit: "cover",
                        transition: "transform 0.5s ease",
                      }}
                        onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
                        onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                      />
                    </div>

                    {/* Info */}
                    <div style={{ padding: "16px" }}>
                      <div style={{
                        fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500,
                        letterSpacing: "0.2em", color: "#6b5d4f", textTransform: "uppercase",
                        marginBottom: 4,
                      }}>{p.category}</div>

                      <div style={{
                        fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, lineHeight: 1.1,
                        color: "#1a1510", marginBottom: 6,
                      }}>{p.name}</div>

                      <div style={{ marginBottom: 8 }}>
                        <StarRating rating={p.rating} size={13} />
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{
                          fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, color: "#d4571f",
                        }}>${p.price.toFixed(2)}</span>
                        <button onClick={(e) => { e.stopPropagation(); addToCart(p); }} style={{
                          background: "#d4571f", border: "none",
                          color: "#fff", width: 36, height: 36, display: "flex", alignItems: "center",
                          justifyContent: "center", cursor: "pointer", fontSize: 18, fontWeight: 700,
                          borderRadius: 0, transition: "background 0.15s",
                        }}
                          onMouseEnter={(e) => { e.target.style.background = "#b8471a"; }}
                          onMouseLeave={(e) => { e.target.style.background = "#d4571f"; }}
                        >+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View All button */}
              <div style={{ textAlign: "center", marginTop: 48 }}>
                <button onClick={() => setActiveTab("shop")} style={{
                  background: "transparent", border: "2px solid #1a1510", color: "#1a1510",
                  fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
                  padding: "16px 40px", cursor: "pointer", borderRadius: 0,
                  letterSpacing: 1, transition: "all 0.2s",
                }}
                  onMouseEnter={(e) => { e.target.style.borderColor = "#d4571f"; e.target.style.color = "#d4571f"; }}
                  onMouseLeave={(e) => { e.target.style.borderColor = "#1a1510"; e.target.style.color = "#1a1510"; }}
                >View All Products</button>
              </div>
            </div>

            <style>{`
              @media (max-width: 768px) {
                .product-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
              }
            `}</style>
          </section>


          {/* ABOUT / VALUES */}
          <section style={{ background: "#f5f1e8", padding: "80px 24px" }}>
            <div style={{ maxWidth: 1280, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, lineHeight: 1,
                  letterSpacing: 2, color: "#1a1510",
                }}>AUTHENTIC TRUCKING CULTURE</h2>
              </div>

              {/* 3-column values */}
              <div style={{
                display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20,
              }} className="values-grid">
                {[
                  { icon: "\u2692", title: "BUILT FOR THE ROAD", desc: "Every piece is designed for life on the highway. Tough, comfortable, and built to last." },
                  { icon: "\u2605", title: "PREMIUM QUALITY", desc: "We only use quality materials. Screen-printed graphics, pre-shrunk fabrics, and garment-dyed finishes." },
                  { icon: "\u2764", title: "COMMUNITY DRIVEN", desc: "Born from a viral trucking moment in Tasmania. Every order supports a small Australian family business." },
                ].map((val, i) => (
                  <div key={i} style={{
                    background: "#ffffff", border: "2px solid rgba(26,21,16,0.1)",
                    padding: "32px 24px", transition: "border-color 0.3s",
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = "#d4571f"}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(26,21,16,0.1)"}
                  >
                    <div style={{ fontSize: 32, color: "#d4571f", marginBottom: 16 }}>{val.icon}</div>
                    <div style={{
                      fontFamily: "'Bebas Neue', sans-serif", fontSize: 22,
                      color: "#1a1510", marginBottom: 8, letterSpacing: 1,
                    }}>{val.title}</div>
                    <p style={{
                      fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.7,
                      color: "#6b5d4f", fontWeight: 400,
                    }}>{val.desc}</p>
                  </div>
                ))}
              </div>

              {/* Stats row */}
              <div style={{
                display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0,
                marginTop: 48, borderTop: "4px solid #d4571f",
              }} className="stats-grid">
                {[
                  { value: "62+", label: "Products" },
                  { value: "7", label: "Sales" },
                  { value: "4.8", label: "Rating" },
                  { value: "100%", label: "Aussie" },
                ].map((stat, i) => (
                  <div key={i} style={{
                    padding: "24px 16px", textAlign: "center",
                    borderRight: i < 3 ? "1px solid rgba(26,21,16,0.1)" : "none",
                  }}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, color: "#d4571f", lineHeight: 1 }}>{stat.value}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#6b5d4f", fontWeight: 500, letterSpacing: 1, marginTop: 4, textTransform: "uppercase" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <style>{`
              @media (max-width: 768px) {
                .values-grid { grid-template-columns: 1fr !important; }
                .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
              }
            `}</style>
          </section>


          {/* FOOTER */}
          <footer style={{
            background: "#2d3e50", color: "#ffffff",
            borderTop: "4px solid #d4571f",
          }}>
            <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 24px 32px" }}>
              <div style={{
                display: "grid", gridTemplateColumns: "2fr 1fr 1fr 2fr", gap: 48,
                marginBottom: 48,
              }} className="footer-grid">
                {/* Logo & Social */}
                <div>
                  <img src={LOGO_URL} alt="GCG Supply Co" style={{
                    height: 64, objectFit: "contain",
                    filter: "brightness(10)", opacity: 0.9, marginBottom: 16,
                  }} />
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>
                    Born on the road in Tassie. Gear for truckies and anyone who keeps it real.
                  </p>
                  <div style={{ display: "flex", gap: 12 }}>
                    {[
                      { label: "Instagram", icon: "\uD83D\uDCF7" },
                      { label: "Facebook", icon: "f" },
                      { label: "Email", icon: "\u2709" },
                    ].map((s) => (
                      <div key={s.label} style={{
                        width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
                        border: "1px solid rgba(255,255,255,0.2)", color: "#fff",
                        fontFamily: "'Inter', sans-serif", fontSize: 14, cursor: "pointer",
                        transition: "border-color 0.2s",
                      }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = "#d4571f"}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"}
                      >{s.icon}</div>
                    ))}
                  </div>
                </div>

                {/* SHOP links */}
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", color: "#ffffff", marginBottom: 16, textTransform: "uppercase" }}>Shop</div>
                  {["Hoodies", "Tees & Tanks", "Headwear", "Accessories"].map((link) => (
                    <div key={link} style={{
                      fontFamily: "'Inter', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)",
                      marginBottom: 10, cursor: "pointer", transition: "color 0.2s",
                    }}
                      onClick={() => { setActiveTab("shop"); setCategory(link.toLowerCase().includes("hood") ? "hoodies" : link.toLowerCase().includes("tee") ? "tees" : "accessories"); }}
                      onMouseEnter={(e) => e.target.style.color = "#d4571f"}
                      onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.6)"}
                    >{link}</div>
                  ))}
                </div>

                {/* INFO links */}
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", color: "#ffffff", marginBottom: 16, textTransform: "uppercase" }}>Info</div>
                  {["About", "Shipping", "Returns", "Contact"].map((link) => (
                    <div key={link} style={{
                      fontFamily: "'Inter', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)",
                      marginBottom: 10, cursor: "pointer", transition: "color 0.2s",
                    }}
                      onMouseEnter={(e) => e.target.style.color = "#d4571f"}
                      onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.6)"}
                    >{link}</div>
                  ))}
                </div>

                {/* Newsletter */}
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", color: "#ffffff", marginBottom: 16, textTransform: "uppercase" }}>Stay in the Loop</div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: 16 }}>
                    Get new drops, truckie yarns, and all the good gear.
                  </p>
                  <div style={{ display: "flex", gap: 0 }}>
                    <input id="newsletter-email" type="email" placeholder="Enter your email" style={{
                      flex: 1, padding: "12px 14px", border: "1px solid rgba(255,255,255,0.2)",
                      borderRight: "none", background: "rgba(255,255,255,0.05)", color: "#fff",
                      fontFamily: "'Inter', sans-serif", fontSize: 13, outline: "none",
                      borderRadius: 0,
                    }} />
                    <button onClick={() => {
                      const el = document.getElementById("newsletter-email");
                      if (el && el.value && el.value.includes("@")) {
                        setToast("You're on the list!");
                        el.value = "";
                      } else {
                        setToast("Enter a valid email");
                      }
                    }} className="btn-primary" style={{
                      background: "#d4571f", color: "#fff", border: "none",
                      fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                      padding: "12px 20px", cursor: "pointer", borderRadius: 0,
                      letterSpacing: 1,
                    }}>Subscribe</button>
                  </div>
                </div>
              </div>

              {/* Copyright */}
              <div style={{
                borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, textAlign: "center",
                fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)",
              }}>
                &copy; 2010&#8211;2026 GCG Supply Company. All rights reserved.
              </div>
            </div>

            <style>{`
              @media (max-width: 768px) {
                .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
              }
            `}</style>
          </footer>
        </>
      )}


      {/* ============================================================
          SHOP TAB
          ============================================================ */}
      {activeTab === "shop" && (
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px 80px" }}>
          <div style={{ marginBottom: 32, animation: "fadeUp 0.3s ease-out" }}>
            <div style={{
              fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500,
              letterSpacing: "0.3em", color: "#d4571f", marginBottom: 4, textTransform: "uppercase",
            }}>Browse</div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, letterSpacing: 2, color: "#1a1510" }}>THE SHOP</h2>
          </div>

          {/* Category filters */}
          <div style={{ display: "flex", gap: 8, marginBottom: 32, overflowX: "auto" }}>
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} style={{
                background: category === cat ? "#d4571f" : "transparent",
                border: category === cat ? "2px solid #d4571f" : "2px solid rgba(26,21,16,0.15)",
                color: category === cat ? "#fff" : "#1a1510",
                fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: 1,
                padding: "8px 20px", cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.15s",
                borderRadius: 0, textTransform: "uppercase",
              }}
                onMouseEnter={(e) => { if (category !== cat) { e.target.style.borderColor = "#d4571f"; e.target.style.color = "#d4571f"; } }}
                onMouseLeave={(e) => { if (category !== cat) { e.target.style.borderColor = "rgba(26,21,16,0.15)"; e.target.style.color = "#1a1510"; } }}
              >{cat}</button>
            ))}
          </div>

          {/* Product grid */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20,
          }} className="shop-product-grid">
            {filtered.map((p, i) => (
              <div key={p.id} onClick={() => openProduct(p)} className="product-card" style={{
                background: "#ffffff", border: "2px solid rgba(26,21,16,0.1)",
                animation: `fadeUp 0.3s ease-out ${i * 0.05}s both`,
                cursor: "pointer", position: "relative", overflow: "hidden",
              }}
              >
                {p.badge && (
                  <div style={{
                    position: "absolute", top: 12, left: 12, zIndex: 2,
                    ...badgeStyle(p.badge),
                    fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700,
                    letterSpacing: 1.5, padding: "4px 10px", textTransform: "uppercase",
                  }}>{p.badge === "HOT" ? "BESTSELLER" : p.badge}</div>
                )}
                <div style={{ width: "100%", aspectRatio: "1", overflow: "hidden", background: "#e8e3d6" }}>
                  <img src={p.img} alt={p.name} style={{
                    width: "100%", height: "100%", objectFit: "cover",
                    transition: "transform 0.4s",
                  }}
                    onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
                    onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                  />
                </div>
                <div style={{ padding: "16px" }}>
                  <div style={{
                    fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500,
                    letterSpacing: "0.2em", color: "#6b5d4f", textTransform: "uppercase", marginBottom: 4,
                  }}>{p.category}</div>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, lineHeight: 1.1,
                    color: "#1a1510", marginBottom: 6,
                  }}>{p.name}</div>
                  <div style={{ marginBottom: 8 }}>
                    <StarRating rating={p.rating} size={13} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, color: "#d4571f" }}>${p.price.toFixed(2)}</span>
                    <button onClick={(e) => { e.stopPropagation(); addToCart(p); }} style={{
                      background: "#d4571f", border: "none",
                      color: "#fff", width: 36, height: 36, display: "flex", alignItems: "center",
                      justifyContent: "center", cursor: "pointer", fontSize: 18, fontWeight: 700,
                      borderRadius: 0, transition: "background 0.15s",
                    }}
                      onMouseEnter={(e) => { e.target.style.background = "#b8471a"; }}
                      onMouseLeave={(e) => { e.target.style.background = "#d4571f"; }}
                    >+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", padding: "48px 0 8px" }}>
            <button onClick={() => setActiveTab("home")} style={{
              background: "transparent", border: "2px solid #1a1510", color: "#1a1510",
              fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
              padding: "14px 32px", cursor: "pointer", borderRadius: 0, letterSpacing: 1,
              transition: "all 0.2s",
            }}
              onMouseEnter={(e) => { e.target.style.borderColor = "#d4571f"; e.target.style.color = "#d4571f"; }}
              onMouseLeave={(e) => { e.target.style.borderColor = "#1a1510"; e.target.style.color = "#1a1510"; }}
            >&larr; Back Home</button>
          </div>

          <style>{`
            @media (max-width: 768px) {
              .shop-product-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
            }
          `}</style>
        </div>
      )}


      {/* ============================================================
          PRODUCT DETAIL TAB
          ============================================================ */}
      {activeTab === "product" && selectedProduct && (
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px 80px", animation: "fadeIn 0.3s ease-out" }}>
          {/* Breadcrumb */}
          <div style={{
            fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#6b5d4f",
            marginBottom: 32, display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ cursor: "pointer", transition: "color 0.2s" }}
              onClick={() => setActiveTab("shop")}
              onMouseEnter={(e) => e.target.style.color = "#d4571f"}
              onMouseLeave={(e) => e.target.style.color = "#6b5d4f"}
            >Shop</span>
            <span>&gt;</span>
            <span style={{ cursor: "pointer", transition: "color 0.2s" }}
              onClick={() => { setActiveTab("shop"); setCategory(selectedProduct.category); }}
              onMouseEnter={(e) => e.target.style.color = "#d4571f"}
              onMouseLeave={(e) => e.target.style.color = "#6b5d4f"}
            >{selectedProduct.category.charAt(0).toUpperCase() + selectedProduct.category.slice(1)}</span>
            <span>&gt;</span>
            <span style={{ color: "#1a1510", fontWeight: 500 }}>{selectedProduct.name}</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }} className="product-detail-grid">
            {/* Product Image */}
            <div style={{ position: "relative" }}>
              <div style={{
                width: "100%", aspectRatio: "1", overflow: "hidden",
                background: "#e8e3d6", position: "relative",
              }}>
                <img src={selectedProduct.img} alt={selectedProduct.name} style={{
                  width: "100%", height: "100%", objectFit: "cover",
                }} />
                {selectedProduct.badge && (
                  <div style={{
                    position: "absolute", top: 12, left: 12,
                    ...badgeStyle(selectedProduct.badge),
                    fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700,
                    letterSpacing: 1.5, padding: "4px 12px", textTransform: "uppercase",
                  }}>{selectedProduct.badge === "HOT" ? "BESTSELLER" : selectedProduct.badge}</div>
                )}
              </div>
              {/* Single image indicator */}
              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 16 }}>
                <div style={{ width: 24, height: 3, background: "#d4571f" }} />
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Category tag */}
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500,
                letterSpacing: "0.3em", color: "#d4571f", marginBottom: 8,
                textTransform: "uppercase",
              }}>{selectedProduct.category}</div>

              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 42, letterSpacing: 1,
                lineHeight: 1, marginBottom: 8, color: "#1a1510",
              }}>{selectedProduct.name}</h2>

              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#6b5d4f",
                fontWeight: 400, marginBottom: 16,
              }}>{selectedProduct.subtitle}</div>

              <div style={{ marginBottom: 16 }}>
                <StarRating rating={selectedProduct.rating} size={16} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#6b5d4f", marginLeft: 8 }}>{selectedProduct.rating}</span>
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                <span style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 32, fontWeight: 700, color: "#d4571f",
                }}>${selectedProduct.price.toFixed(2)}</span>
                <span style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: "#6b5d4f",
                  letterSpacing: 2,
                }}>AUD</span>
              </div>

              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#6b5d4f",
                fontWeight: 400, marginBottom: 28, display: "flex", alignItems: "center", gap: 6,
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b5d4f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
                Free delivery on orders over $50
              </div>

              {/* Size Selector */}
              <div style={{ marginBottom: 28 }}>
                <div style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.2em",
                  color: "#6b5d4f", marginBottom: 10, textTransform: "uppercase",
                }}>Select Size</div>
                <div style={{ display: "flex", gap: 8 }}>
                  {SIZES.map((size) => {
                    const isActive = selectedSize === size;
                    return (
                      <button key={size} onClick={() => setSelectedSize(size)} style={{
                        flex: 1, padding: "12px 0", borderRadius: 0,
                        background: isActive ? "#d4571f" : "transparent",
                        border: isActive ? "2px solid #d4571f" : "2px solid rgba(26,21,16,0.15)",
                        color: isActive ? "#fff" : "#1a1510",
                        fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                        cursor: "pointer", transition: "all 0.15s",
                      }}>{size}</button>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              <div style={{ marginBottom: 32, paddingBottom: 28, borderBottom: "1px solid rgba(26,21,16,0.1)" }}>
                <div style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.2em",
                  color: "#6b5d4f", marginBottom: 10, textTransform: "uppercase",
                }}>Description</div>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.7,
                  color: "#6b5d4f", fontWeight: 400,
                }}>
                  Premium quality {selectedProduct.category === "hoodies" ? "heavyweight fleece with a relaxed fit. Features front graphic print on soft-touch fabric. Pre-shrunk and garment-dyed for a vintage feel." :
                  selectedProduct.category === "tees" ? "cotton tee with a comfortable regular fit. Screen-printed graphic on premium ring-spun cotton. Pre-washed for softness." :
                  "gear built to last. Quality materials and bold GCG branding. Perfect for showing your truckie pride on and off the road."}
                </p>
              </div>

              {/* Add to Cart Button */}
              <button onClick={() => { addToCart(selectedProduct, selectedSize); }} className="btn-primary" style={{
                width: "100%", padding: "18px", borderRadius: 0,
                background: "#d4571f", border: "none", cursor: "pointer",
                fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
                color: "#fff", letterSpacing: 2,
                transition: "background 0.2s",
              }}
                onMouseEnter={(e) => { e.target.style.background = "#b8471a"; }}
                onMouseLeave={(e) => { e.target.style.background = "#d4571f"; }}
              >ADD TO CART &mdash; ${selectedProduct.price.toFixed(2)}</button>
            </div>
          </div>

          <style>{`
            @media (max-width: 768px) {
              .product-detail-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
            }
          `}</style>
        </div>
      )}


      {/* ============================================================
          CART TAB
          ============================================================ */}
      {activeTab === "cart" && (
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px 80px", animation: "fadeUp 0.3s ease-out" }}>
          {/* Cart Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
            <div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.3em", color: "#d4571f", marginBottom: 4, textTransform: "uppercase" }}>Review</div>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, letterSpacing: 2, color: "#1a1510" }}>
                YOUR CART <span style={{ fontSize: 20, color: "#6b5d4f" }}>({cartCount} {cartCount === 1 ? "ITEM" : "ITEMS"})</span>
              </h2>
            </div>
            {cartItems.length > 0 && (
              <button onClick={clearCart} style={{
                background: "none", border: "2px solid #d4571f",
                color: "#d4571f", fontFamily: "'Inter', sans-serif", fontSize: 12,
                fontWeight: 600, letterSpacing: 1, padding: "8px 20px", cursor: "pointer",
                transition: "all 0.15s", borderRadius: 0, textTransform: "uppercase",
              }}
                onMouseEnter={(e) => { e.target.style.background = "#d4571f"; e.target.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.target.style.background = "none"; e.target.style.color = "#d4571f"; }}
              >Clear</button>
            )}
          </div>

          {cartItems.length === 0 ? (
            /* Empty Cart */
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#c4b8a6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 20 }}>
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3, color: "#6b5d4f", marginBottom: 8 }}>YOUR CART IS EMPTY</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#6b5d4f", fontWeight: 400, marginBottom: 32 }}>
                Looks like you haven't added anything yet.
              </div>
              <button onClick={() => setActiveTab("shop")} style={{
                background: "#d4571f", color: "#fff", border: "none",
                fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
                padding: "16px 40px", cursor: "pointer", borderRadius: 0,
                letterSpacing: 1,
              }}>Start Shopping</button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 32, alignItems: "start" }} className="cart-layout">
              {/* Cart Items */}
              <div>
                {cartItems.map((item, i) => (
                  <div key={`${item.product.id}-${item.size}`} style={{
                    display: "flex", gap: 16, padding: "20px",
                    background: "#ffffff", border: "2px solid rgba(26,21,16,0.1)",
                    marginBottom: 12,
                    animation: `fadeUp 0.3s ease-out ${i * 0.05}s both`,
                  }}>
                    {/* Thumbnail */}
                    <div style={{
                      width: 80, height: 80, flexShrink: 0, overflow: "hidden",
                      background: "#e8e3d6",
                    }}>
                      <img src={item.product.img} alt={item.product.name} style={{
                        width: "100%", height: "100%", objectFit: "cover",
                      }} />
                    </div>

                    {/* Details */}
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div>
                        <div style={{
                          fontFamily: "'Bebas Neue', sans-serif", fontSize: 18,
                          lineHeight: 1.1, marginBottom: 2, color: "#1a1510",
                        }}>{item.product.name}</div>
                        <div style={{
                          fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#6b5d4f",
                          fontWeight: 400,
                        }}>Size {item.size}</div>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                        <span style={{
                          fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 700, color: "#d4571f",
                        }}>${(item.product.price * item.qty).toFixed(2)}</span>

                        {/* Qty Controls */}
                        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
                          <button onClick={() => updateQty(item.product.id, item.size, -1)} style={{
                            background: "transparent", border: "2px solid rgba(26,21,16,0.15)",
                            color: "#1a1510", width: 32, height: 32, display: "flex", alignItems: "center",
                            justifyContent: "center", cursor: "pointer",
                            fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600,
                            borderRadius: 0, borderRight: "none",
                          }}>&minus;</button>
                          <div style={{
                            width: 40, height: 32, display: "flex", alignItems: "center", justifyContent: "center",
                            background: "transparent", borderTop: "2px solid rgba(26,21,16,0.15)",
                            borderBottom: "2px solid rgba(26,21,16,0.15)",
                            fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: "#1a1510",
                          }}>{item.qty}</div>
                          <button onClick={() => updateQty(item.product.id, item.size, 1)} style={{
                            background: "transparent", border: "2px solid rgba(26,21,16,0.15)",
                            color: "#1a1510", width: 32, height: 32, display: "flex", alignItems: "center",
                            justifyContent: "center", cursor: "pointer",
                            fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600,
                            borderRadius: 0, borderLeft: "none",
                          }}>+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Promo Code */}
                <div style={{
                  padding: "20px", background: "#ffffff",
                  border: "2px solid rgba(26,21,16,0.1)",
                  marginTop: 4,
                }}>
                  <div style={{
                    fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.2em",
                    color: "#6b5d4f", marginBottom: 12, textTransform: "uppercase",
                  }}>Promo Code</div>
                  <div style={{ display: "flex", gap: 0 }}>
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") applyPromo(); }}
                      placeholder="Enter code"
                      style={{
                        flex: 1, padding: "12px 14px", borderRadius: 0,
                        background: "#f5f1e8", border: "2px solid rgba(26,21,16,0.15)",
                        borderRight: "none",
                        color: "#1a1510", fontFamily: "'Inter', sans-serif", fontSize: 13,
                        fontWeight: 400, outline: "none",
                      }}
                    />
                    <button onClick={applyPromo} style={{
                      background: "#d4571f", border: "2px solid #d4571f",
                      color: "#fff", fontFamily: "'Inter', sans-serif", fontSize: 12,
                      fontWeight: 600, letterSpacing: 1, padding: "12px 20px", cursor: "pointer",
                      borderRadius: 0,
                    }}>APPLY</button>
                  </div>
                  {promoApplied && (
                    <div style={{
                      marginTop: 10, fontFamily: "'Inter', sans-serif", fontSize: 13,
                      color: "#22C55E", fontWeight: 600, display: "flex", alignItems: "center", gap: 6,
                    }}>
                      <span style={{ fontSize: 14 }}>&#10003;</span> {promoApplied.code} &mdash; {promoApplied.label}
                    </div>
                  )}
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <div style={{
                  padding: "24px", background: "#ffffff",
                  border: "2px solid rgba(26,21,16,0.1)",
                }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, letterSpacing: 1,
                    color: "#1a1510", marginBottom: 20,
                  }}>Order Summary</div>

                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#6b5d4f", fontWeight: 400 }}>Subtotal</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: "#1a1510" }}>${subtotal.toFixed(2)}</span>
                  </div>

                  {promoApplied && (
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#22C55E", fontWeight: 400 }}>Discount ({promoApplied.label})</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: "#22C55E" }}>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#6b5d4f", fontWeight: 400 }}>Shipping</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 1, color: "#22C55E" }}>FREE</span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#6b5d4f", fontWeight: 400 }}>Tax (10% GST)</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: "#1a1510" }}>${gst.toFixed(2)}</span>
                  </div>

                  <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    paddingTop: 20, borderTop: "2px solid rgba(26,21,16,0.1)",
                  }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: "0.2em", color: "#6b5d4f", textTransform: "uppercase" }}>Total</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 700, color: "#d4571f" }}>${total.toFixed(2)} <span style={{ fontSize: 12, color: "#6b5d4f", letterSpacing: 2, fontWeight: 500 }}>AUD</span></span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  disabled={checkoutLoading}
                  className="btn-primary"
                  style={{
                    width: "100%", padding: "18px", borderRadius: 0,
                    background: checkoutLoading ? "#b8471a" : "#d4571f",
                    border: "none", cursor: checkoutLoading ? "wait" : "pointer",
                    fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
                    color: "#fff", letterSpacing: 2, marginTop: 16,
                    transition: "background 0.2s",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                    opacity: checkoutLoading ? 0.8 : 1,
                  }}
                  onMouseEnter={(e) => { if (!checkoutLoading) e.target.style.background = "#b8471a"; }}
                  onMouseLeave={(e) => { if (!checkoutLoading) e.target.style.background = "#d4571f"; }}
                >
                  {checkoutLoading && (
                    <span style={{
                      width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#fff", borderRadius: "50%", display: "inline-block",
                      animation: "spin 0.6s linear infinite",
                    }} />
                  )}
                  {checkoutLoading ? "REDIRECTING TO PAYMENT..." : "PROCEED TO CHECKOUT"}
                </button>

                <button onClick={() => setActiveTab("shop")} style={{
                  width: "100%", padding: "14px",
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500,
                  color: "#d4571f", transition: "opacity 0.15s", marginTop: 4,
                }}
                  onMouseEnter={(e) => { e.target.style.opacity = "0.7"; }}
                  onMouseLeave={(e) => { e.target.style.opacity = "1"; }}
                >&larr; Continue Shopping</button>
              </div>

              <style>{`
                @media (max-width: 768px) {
                  .cart-layout { grid-template-columns: 1fr !important; }
                }
              `}</style>
            </div>
          )}
        </div>
      )}


      {/* ============================================================
          ORDER SUCCESS VIEW
          ============================================================ */}
      {activeTab === "success" && (
        <div style={{
          maxWidth: 640, margin: "0 auto", padding: "80px 24px", textAlign: "center",
          animation: "scaleIn 0.5s ease-out",
        }}>
          {/* Checkmark */}
          <div style={{
            width: 80, height: 80, borderRadius: "50%", background: "#22C55E",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 24px", animation: "scaleIn 0.4s ease-out",
          }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" style={{ strokeDasharray: 50, animation: "checkmark 0.5s ease-out 0.3s both" }} />
            </svg>
          </div>

          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, letterSpacing: 2,
            color: "#1a1510", marginBottom: 12,
          }}>ORDER CONFIRMED</h2>

          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: 16, lineHeight: 1.7,
            color: "#6b5d4f", fontWeight: 400, marginBottom: 8,
          }}>
            Thanks for your order! You'll receive a confirmation email shortly.
          </p>

          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.6,
            color: "#6b5d4f", fontWeight: 400, marginBottom: 40,
          }}>
            Your gear is on its way from Tasmania.
          </p>

          <button onClick={() => setActiveTab("home")} className="btn-primary" style={{
            background: "#d4571f", color: "#fff", border: "none",
            fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600,
            padding: "16px 40px", cursor: "pointer", borderRadius: 0,
            letterSpacing: 1,
          }}
            onMouseEnter={(e) => { e.target.style.background = "#b8471a"; }}
            onMouseLeave={(e) => { e.target.style.background = "#d4571f"; }}
          >Back to Shop</button>
        </div>
      )}
    </div>
  );
}
