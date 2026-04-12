import { useState, useEffect, useRef } from "react";

const LOGO_URL = "/icons/logo.jpg";

const PRODUCTS = [
  { id: 1, name: "Ya Listening Hoodie", subtitle: "Truck Graphic Pullover", price: 51.67, badge: "HOT", category: "hoodies", img: "https://i.etsystatic.com/64085023/r/il/ffebe5/7893115976/il_340x270.7893115976_qihd.jpg" },
  { id: 2, name: "Safety Feature Hoodie", subtitle: "Three-Panel Fleece", price: 57.73, badge: null, category: "hoodies", img: "https://i.etsystatic.com/64085023/r/il/db8a83/7936029709/il_340x270.7936029709_hzap.jpg" },
  { id: 3, name: "Driven a Truck? Hoodie", subtitle: "Semi Truck Graphic", price: 61.17, badge: null, category: "hoodies", img: "https://i.etsystatic.com/64085023/r/il/82f7bf/7877996301/il_340x270.7877996301_2uqi.jpg" },
  { id: 4, name: "Earned Not Given Tee", subtitle: "Motivational Gym Tee", price: 31.52, badge: "NEW", category: "tees", img: "https://i.etsystatic.com/64085023/r/il/bf1a86/7934019621/il_340x270.7934019621_ig4a.jpg" },
  { id: 5, name: "GCG Crest Logo Tee", subtitle: "Vintage Shield Graphic", price: 32.52, badge: null, category: "tees", img: "https://i.etsystatic.com/64085023/r/il/e10931/7694423334/il_340x270.7694423334_cm51.jpg" },
  { id: 6, name: "You Know What I Reckon Tee", subtitle: "GCG Logo T-Shirt", price: 45.83, badge: null, category: "tees", img: "https://i.etsystatic.com/64085023/r/il/f7df19/7694433196/il_340x270.7694433196_os5w.jpg" },
  { id: 7, name: "Frothy Bucket Hat", subtitle: "All-Over Print", price: 22.15, badge: "POPULAR", category: "accessories", img: "https://i.etsystatic.com/64085023/r/il/195542/7703798800/il_340x270.7703798800_43a7.jpg" },
  { id: 8, name: "Vintage Badge Trucker Cap", subtitle: "Distressed Logo Mesh", price: 19.20, badge: null, category: "accessories", img: "https://i.etsystatic.com/64085023/r/il/b2e329/7887586796/il_340x270.7887586796_m3r9.jpg" },
  { id: 9, name: "Pencil Pushing Cap", subtitle: "Distressed Baseball Hat", price: 23.19, badge: null, category: "accessories", img: "https://i.etsystatic.com/64085023/r/il/529ffa/7879413142/il_340x270.7879413142_fxly.jpg" },
  { id: 10, name: "GCG Logo Crewneck", subtitle: "Minimal Chest Print", price: 43.17, badge: null, category: "hoodies", img: "https://i.etsystatic.com/64085023/r/il/89592c/7927363905/il_340x270.7927363905_5tao.jpg" },
  { id: 11, name: "Shield Logo Swim Shorts", subtitle: "Mid-Length Beach Trunks", price: 40.22, badge: "NEW", category: "accessories", img: "https://i.etsystatic.com/64085023/r/il/bfc763/7935547739/il_340x270.7935547739_fxkj.jpg" },
  { id: 12, name: "Kiss-Cut Stickers", subtitle: "GCG Logo Sticker Pack", price: 4.42, badge: null, category: "accessories", img: "https://i.etsystatic.com/64085023/r/il/3fccb0/7656247828/il_340x270.7656247828_jj6x.jpg" },
  { id: 13, name: "Frothy Lads Tank Top", subtitle: "Beer Glasses Graphic", price: 37.28, badge: null, category: "tees", img: "https://i.etsystatic.com/64085023/r/il/fcf6af/7893304194/il_340x270.7893304194_b7qr.jpg" },
  { id: 14, name: "GCG Shield Teddy Bear", subtitle: "Logo Plush Bear", price: 35.33, badge: null, category: "accessories", img: "https://i.etsystatic.com/64085023/r/il/ae0511/7893297172/il_340x270.7893297172_as42.jpg" },
];

const CATEGORIES = ["all", "hoodies", "tees", "accessories"];

export default function GCGSupplyPWA() {
  const [activeTab, setActiveTab] = useState("home");
  const [category, setCategory] = useState("all");
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); } }, [toast]);

  const addToCart = (name) => { setCartCount((c) => c + 1); setToast(`${name} added`); };
  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  const Rivet = ({ style: s }) => (
    <div style={{
      position: "absolute", width: 7, height: 7, borderRadius: "50%",
      background: "radial-gradient(circle at 35% 35%, #9a8a64, #5a4e35)",
      boxShadow: "inset 0 1px 1px rgba(255,255,255,0.2), 0 1px 3px rgba(0,0,0,0.5)",
      ...s,
    }} />
  );

  return (
    <div style={{
      width: "100%", maxWidth: 430, height: "100vh", margin: "0 auto",
      overflow: "hidden", position: "relative",
      fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
      background: "#0b0b0a", color: "#e8e4dc",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500;600;700;800;900&family=Bebas+Neue&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes toastIn { from { opacity: 0; transform: translateY(14px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes logoGlow { 0%,100% { filter: drop-shadow(0 6px 24px rgba(196,163,90,0.12)); } 50% { filter: drop-shadow(0 8px 32px rgba(196,163,90,0.22)); } }
      `}</style>

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 86, left: "50%", transform: "translateX(-50%)",
          background: "linear-gradient(135deg, #c4a35a, #a8893e)", color: "#0b0b0a",
          padding: "9px 26px", fontFamily: "'Bebas Neue', sans-serif", fontSize: 14,
          letterSpacing: 2, zIndex: 200, animation: "toastIn 0.25s ease-out",
          boxShadow: "0 6px 24px rgba(196,163,90,0.2)", whiteSpace: "nowrap",
        }}>{toast}</div>
      )}

      {/* Slide Menu */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 150 }}>
          <div onClick={() => setMenuOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.82)", backdropFilter: "blur(8px)" }} />
          <div style={{
            position: "relative", width: "78%", maxWidth: 310, height: "100%",
            animation: "slideIn 0.2s ease-out",
            background: "linear-gradient(180deg, #14130f 0%, #0e0d0b 100%)",
            borderRight: "2px solid rgba(196,163,90,0.12)",
            display: "flex", flexDirection: "column",
          }}>
            <button onClick={() => setMenuOpen(false)} style={{
              position: "absolute", top: 14, right: 14, background: "none", border: "none",
              color: "#c4a35a", fontSize: 22, cursor: "pointer", zIndex: 2,
            }}>✕</button>

            <div style={{
              padding: "36px 20px 20px", textAlign: "center",
              borderBottom: "1px solid rgba(196,163,90,0.08)",
            }}>
              <img src={LOGO_URL} alt="GCG Supply Co" style={{
                width: 110, height: 110, objectFit: "contain",
                filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
              }} />
            </div>

            <div style={{ flex: 1, padding: "6px 0" }}>
              {[
                { name: "Home", tab: "home" },
                { name: "Shop All", tab: "shop" },
                { name: "Hoodies & Crews", tab: "shop", cat: "hoodies" },
                { name: "Tees & Tanks", tab: "shop", cat: "tees" },
                { name: "Headwear & Gear", tab: "shop", cat: "accessories" },
                { name: "Our Story", tab: "home" },
              ].map((item, i) => (
                <button key={i} onClick={() => { setMenuOpen(false); setActiveTab(item.tab); if (item.cat) setCategory(item.cat); else if (item.tab === "shop") setCategory("all"); }}
                  style={{
                    width: "100%", background: "none", border: "none",
                    borderBottom: "1px solid rgba(255,255,255,0.02)",
                    color: "#e8e4dc", fontFamily: "'Bebas Neue', sans-serif", fontSize: 17,
                    letterSpacing: 3, textAlign: "left", padding: "15px 26px",
                    cursor: "pointer", animation: `fadeUp 0.3s ease-out ${i * 0.04}s both`,
                    transition: "color 0.15s, padding-left 0.15s",
                  }}
                  onMouseEnter={(e) => { e.target.style.color = "#c4a35a"; e.target.style.paddingLeft = "34px"; }}
                  onMouseLeave={(e) => { e.target.style.color = "#e8e4dc"; e.target.style.paddingLeft = "26px"; }}
                >{item.name}</button>
              ))}
            </div>

            <div style={{ padding: "16px 26px 24px", borderTop: "1px solid rgba(196,163,90,0.08)" }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                {["FACEBOOK", "ETSY"].map((s) => (
                  <div key={s} style={{
                    flex: 1, padding: "9px", textAlign: "center",
                    border: "1px solid rgba(196,163,90,0.15)",
                    fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 2,
                    color: "#c4a35a", cursor: "pointer",
                  }}>{s}</div>
                ))}
              </div>
              <div style={{ fontSize: 9, color: "#3a3a3a", letterSpacing: 3, textAlign: "center", fontFamily: "'Bebas Neue', sans-serif" }}>
                TASMANIA · EST 2010
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scrollable content */}
      <div style={{ height: "100%", overflowY: "auto", paddingBottom: 68 }} onScroll={(e) => setScrollY(e.target.scrollTop)}>

        {/* Header */}
        <div style={{
          position: "sticky", top: 0, zIndex: 50,
          background: scrollY > 30 ? "rgba(11,11,10,0.97)" : "transparent",
          backdropFilter: scrollY > 30 ? "blur(16px)" : "none",
          transition: "all 0.3s", padding: "10px 16px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          borderBottom: scrollY > 30 ? "1px solid rgba(196,163,90,0.1)" : "1px solid transparent",
        }}>
          <button onClick={() => setMenuOpen(true)} style={{
            background: "none", border: "none", cursor: "pointer", padding: 5,
            display: "flex", flexDirection: "column", gap: 4,
          }}>
            <span style={{ display: "block", width: 21, height: 1.5, background: "#c4a35a" }} />
            <span style={{ display: "block", width: 14, height: 1.5, background: "#c4a35a" }} />
            <span style={{ display: "block", width: 21, height: 1.5, background: "#c4a35a" }} />
          </button>

          <div style={{ display: "flex", alignItems: "center" }}>
            {scrollY > 30 ? (
              <img src={LOGO_URL} alt="GCG" style={{
                width: 36, height: 36, objectFit: "contain",
                filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.4))",
                animation: "fadeIn 0.3s ease-out",
              }} />
            ) : (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 6, color: "#c4a35a", lineHeight: 1 }}>GCG</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 7, letterSpacing: 4, color: "#555", fontWeight: 500 }}>SUPPLY CO.</div>
              </div>
            )}
          </div>

          <button onClick={() => setActiveTab("shop")} style={{
            background: "none", border: "none", cursor: "pointer", position: "relative", padding: 5,
          }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#e8e4dc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: -1, right: -1, background: "#c4a35a", color: "#0b0b0a",
                width: 14, height: 14, borderRadius: "50%", fontSize: 8, fontWeight: 800,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Bebas Neue', sans-serif",
              }}>{cartCount}</span>
            )}
          </button>
        </div>

        {/* HOME TAB */}
        {activeTab === "home" && (
          <>
            {/* Hero */}
            <div style={{
              position: "relative", padding: "16px 20px 36px", overflow: "hidden",
              animation: loaded ? "fadeUp 0.6s ease-out" : "none",
              background: "radial-gradient(ellipse at 50% 20%, rgba(196,163,90,0.04) 0%, transparent 60%)",
            }}>
              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <img src={LOGO_URL} alt="GCG Supply Co — Quality Gear · Built Not Bought" style={{
                  width: 190, height: 190, objectFit: "contain",
                  animation: "logoGlow 4s ease-in-out infinite, fadeIn 0.8s ease-out 0.15s both",
                }} />
              </div>

              <div style={{ textAlign: "center", marginBottom: 8 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 10, animation: "fadeUp 0.5s ease-out 0.3s both" }}>
                  <span style={{ width: 28, height: 1, background: "rgba(196,163,90,0.35)" }} />
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 5, color: "#c4a35a" }}>EST 2010 · TASMANIA</span>
                  <span style={{ width: 28, height: 1, background: "rgba(196,163,90,0.35)" }} />
                </div>
              </div>

              <h1 style={{
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 44, textAlign: "center",
                lineHeight: 0.95, letterSpacing: 2, marginBottom: 14,
                animation: "fadeUp 0.5s ease-out 0.4s both",
              }}>
                <span style={{ color: "#e8e4dc" }}>QUALITY GEAR.</span><br />
                <span style={{ color: "#c4a35a", fontSize: 50 }}>BUILT NOT BOUGHT.</span>
              </h1>

              <p style={{
                fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14.5, lineHeight: 1.7,
                color: "#777", textAlign: "center", maxWidth: 300, margin: "0 auto 24px",
                fontWeight: 300, animation: "fadeUp 0.5s ease-out 0.5s both",
              }}>
                Born on the road in Tassie. Gear for truckies and anyone who
                keeps it real.
              </p>

              <div style={{ display: "flex", gap: 10, justifyContent: "center", animation: "fadeUp 0.5s ease-out 0.6s both" }}>
                <button onClick={() => setActiveTab("shop")} style={{
                  background: "linear-gradient(135deg, #c4a35a, #a8893e)", color: "#0b0b0a", border: "none",
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 4,
                  padding: "13px 30px", cursor: "pointer", transition: "all 0.2s",
                  boxShadow: "0 4px 16px rgba(196,163,90,0.18)",
                }}
                  onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 24px rgba(196,163,90,0.28)"; }}
                  onMouseLeave={(e) => { e.target.style.transform = ""; e.target.style.boxShadow = "0 4px 16px rgba(196,163,90,0.18)"; }}
                >SHOP NOW</button>
                <button style={{
                  background: "transparent", color: "#e8e4dc", border: "1px solid rgba(232,228,220,0.12)",
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 4,
                  padding: "13px 30px", cursor: "pointer", transition: "border-color 0.2s",
                }}
                  onMouseEnter={(e) => e.target.style.borderColor = "rgba(196,163,90,0.4)"}
                  onMouseLeave={(e) => e.target.style.borderColor = "rgba(232,228,220,0.12)"}
                >OUR STORY</button>
              </div>
            </div>

            {/* Marquee */}
            <div style={{
              overflow: "hidden", padding: "10px 0",
              background: "linear-gradient(90deg, #c4a35a, #a8893e, #c4a35a)",
              position: "relative",
            }}>
              <Rivet style={{ top: 3, left: 8 }} />
              <Rivet style={{ top: 3, right: 8 }} />
              <Rivet style={{ bottom: 3, left: 8 }} />
              <Rivet style={{ bottom: 3, right: 8 }} />
              <div style={{
                display: "flex", whiteSpace: "nowrap",
                animation: "marquee 18s linear infinite",
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 4, color: "#0b0b0a",
              }}>
                {Array(3).fill(null).map((_, i) => (
                  <span key={i} style={{ paddingRight: 32 }}>
                    ★ QUALITY GEAR &nbsp;&nbsp; ★ BUILT NOT BOUGHT &nbsp;&nbsp; ★ EST 2010 &nbsp;&nbsp; ★ TASMANIA &nbsp;&nbsp; ★ KEEPING IT REAL &nbsp;&nbsp; ★ TRUCKIE TESTED &nbsp;&nbsp;
                  </span>
                ))}
              </div>
            </div>

            {/* Featured Products */}
            <div style={{ padding: "32px 16px 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16, padding: "0 2px" }}>
                <div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 10, letterSpacing: 5, color: "#c4a35a", marginBottom: 1 }}>LATEST</div>
                  <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 2 }}>NEW DROPS</h2>
                </div>
                <button onClick={() => setActiveTab("shop")} style={{
                  background: "none", border: "none", color: "#c4a35a",
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 3, cursor: "pointer",
                }}>VIEW ALL →</button>
              </div>

              <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 6, scrollSnapType: "x mandatory" }}>
                {PRODUCTS.slice(0, 5).map((p, i) => (
                  <div key={p.id} style={{
                    minWidth: 175, flexShrink: 0, scrollSnapAlign: "start",
                    background: "#141312", position: "relative",
                    border: "1px solid rgba(255,255,255,0.035)",
                    animation: `fadeUp 0.4s ease-out ${i * 0.07}s both`,
                    transition: "border-color 0.3s", cursor: "pointer",
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(196,163,90,0.2)"}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.035)"}
                  >
                    {p.badge && (
                      <div style={{
                        position: "absolute", top: 7, left: 7, zIndex: 2,
                        background: p.badge === "HOT" ? "#8b2020" : p.badge === "NEW" ? "#c4a35a" : "#2a6b35",
                        color: p.badge === "NEW" ? "#0b0b0a" : "#e8e4dc",
                        fontFamily: "'Bebas Neue', sans-serif", fontSize: 9, letterSpacing: 2, padding: "2px 9px",
                      }}>{p.badge}</div>
                    )}
                    <div style={{ width: "100%", height: 200, overflow: "hidden", background: "#191817" }}>
                      <img src={p.img} alt={p.name} style={{
                        width: "100%", height: "100%", objectFit: "cover",
                        transition: "transform 0.5s ease", filter: "brightness(0.88) contrast(1.05)",
                      }}
                        onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
                        onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                      />
                    </div>
                    <div style={{ padding: "10px 11px 12px" }}>
                      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 0.5, marginBottom: 1 }}>{p.name}</div>
                      <div style={{ fontSize: 9.5, color: "#505050", fontFamily: "'Barlow Condensed', sans-serif", marginBottom: 8 }}>{p.subtitle}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 17, color: "#c4a35a", letterSpacing: 1 }}>${p.price.toFixed(2)}</span>
                        <button onClick={(e) => { e.stopPropagation(); addToCart(p.name); }} style={{
                          background: "rgba(196,163,90,0.08)", border: "1px solid rgba(196,163,90,0.2)",
                          color: "#c4a35a", width: 26, height: 26, display: "flex", alignItems: "center",
                          justifyContent: "center", cursor: "pointer", fontSize: 14, fontWeight: 700,
                          transition: "all 0.15s",
                        }}
                          onMouseEnter={(e) => { e.target.style.background = "#c4a35a"; e.target.style.color = "#0b0b0a"; }}
                          onMouseLeave={(e) => { e.target.style.background = "rgba(196,163,90,0.08)"; e.target.style.color = "#c4a35a"; }}
                        >+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Story */}
            <div style={{
              margin: "8px 16px 24px", padding: "24px 20px",
              border: "1px solid rgba(196,163,90,0.1)",
              background: "linear-gradient(170deg, rgba(196,163,90,0.025) 0%, transparent 50%)",
              position: "relative",
            }}>
              <div style={{ position: "absolute", top: -1, left: 16, right: 16, height: 1, background: "linear-gradient(90deg, transparent, rgba(196,163,90,0.35), transparent)" }} />
              <Rivet style={{ top: 7, left: 7 }} />
              <Rivet style={{ top: 7, right: 7 }} />
              <Rivet style={{ bottom: 7, left: 7 }} />
              <Rivet style={{ bottom: 7, right: 7 }} />

              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 10, letterSpacing: 5, color: "#c4a35a", marginBottom: 10 }}>THE ORIGIN</div>

              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, lineHeight: 1.05, marginBottom: 12, letterSpacing: 1 }}>
                BORN FROM A VIRAL<br />MOMENT <span style={{ color: "#c4a35a" }}>ON THE ROAD</span>
              </h3>

              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13.5, lineHeight: 1.7, color: "#888", fontWeight: 300, marginBottom: 12 }}>
                Grant was driving his truck through Tasmania when he got caught up in a radio
                prank call that went viral. That raw, unfiltered moment of truckie life became
                the spark for GCG Supply Co.
              </p>
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13.5, lineHeight: 1.7, color: "#888", fontWeight: 300, marginBottom: 18 }}>
                Every design is inspired by real moments. We're building this from home,
                one piece at a time — and every order means the world.
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.035)" }}>
                <div style={{
                  width: 38, height: 38, borderRadius: "50%",
                  background: "linear-gradient(135deg, rgba(196,163,90,0.12), rgba(196,163,90,0.04))",
                  border: "1px solid rgba(196,163,90,0.18)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, color: "#c4a35a",
                }}>CG</div>
                <div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 2 }}>CASSIE & GRANT</div>
                  <div style={{ fontSize: 10, color: "#505050", fontFamily: "'Barlow Condensed', sans-serif" }}>Founders · Tasmania, Australia</div>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div style={{ padding: "12px 16px 24px" }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 10, letterSpacing: 5, color: "#c4a35a", marginBottom: 1 }}>EXPLORE</div>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 2, marginBottom: 14 }}>CATEGORIES</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { name: "Hoodies", count: 4, cat: "hoodies" },
                  { name: "Tees & Tanks", count: 6, cat: "tees" },
                  { name: "Headwear", count: 4, cat: "accessories" },
                  { name: "Accessories", count: 8, cat: "accessories" },
                ].map((c, i) => (
                  <button key={c.name} onClick={() => { setActiveTab("shop"); setCategory(c.cat); }}
                    style={{
                      background: "#141312", border: "1px solid rgba(255,255,255,0.035)",
                      padding: "22px 14px", cursor: "pointer", textAlign: "left",
                      transition: "border-color 0.3s", animation: `fadeUp 0.4s ease-out ${i * 0.06}s both`,
                      position: "relative",
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(196,163,90,0.25)"}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.035)"}
                  >
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 2, color: "#e8e4dc" }}>{c.name}</div>
                    <div style={{ fontSize: 10.5, color: "#4a4a4a", fontFamily: "'Barlow Condensed', sans-serif", marginTop: 2 }}>{c.count} Items</div>
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, rgba(196,163,90,0.12), transparent)" }} />
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Banner */}
            <div style={{
              margin: "0 16px 24px", padding: "24px 20px", position: "relative",
              background: "linear-gradient(135deg, #c4a35a 0%, #a8893e 100%)",
            }}>
              <Rivet style={{ top: 8, left: 8 }} />
              <Rivet style={{ top: 8, right: 8 }} />
              <Rivet style={{ bottom: 8, left: 8 }} />
              <Rivet style={{ bottom: 8, right: 8 }} />

              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: "#0b0b0a", lineHeight: 1, letterSpacing: 1, marginBottom: 6 }}>
                GET A FROTHY<br />UP YA LADS
              </div>
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12.5, color: "rgba(0,0,0,0.5)", fontWeight: 400, marginBottom: 16 }}>
                Follow us for new drops, truckie yarns, and all the good gear.
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                {["FACEBOOK", "ETSY"].map((s) => (
                  <button key={s} style={{
                    background: "rgba(0,0,0,0.1)", border: "1px solid rgba(0,0,0,0.12)",
                    color: "#0b0b0a", fontFamily: "'Bebas Neue', sans-serif", fontSize: 12,
                    letterSpacing: 3, padding: "9px 18px", cursor: "pointer", transition: "background 0.15s",
                  }}
                    onMouseEnter={(e) => e.target.style.background = "rgba(0,0,0,0.2)"}
                    onMouseLeave={(e) => e.target.style.background = "rgba(0,0,0,0.1)"}
                  >{s}</button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div style={{ padding: "24px 16px 12px", borderTop: "1px solid rgba(255,255,255,0.03)", textAlign: "center" }}>
              <img src={LOGO_URL} alt="GCG" style={{ width: 50, height: 50, objectFit: "contain", opacity: 0.35, marginBottom: 8 }} />
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 9, letterSpacing: 4, color: "#3a3a3a", marginBottom: 3 }}>QUALITY GEAR · BUILT NOT BOUGHT</div>
              <div style={{ fontSize: 9, color: "#252525", fontFamily: "'Barlow Condensed', sans-serif" }}>© 2010–2026 GCG Supply Co. All rights reserved.</div>
            </div>
          </>
        )}

        {/* SHOP TAB */}
        {activeTab === "shop" && (
          <div style={{ padding: "16px" }}>
            <div style={{ marginBottom: 16, animation: "fadeUp 0.3s ease-out" }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 10, letterSpacing: 5, color: "#c4a35a", marginBottom: 1 }}>BROWSE</div>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: 2 }}>THE SHOP</h2>
            </div>

            <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto" }}>
              {CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => setCategory(cat)} style={{
                  background: category === cat ? "linear-gradient(135deg, #c4a35a, #a8893e)" : "rgba(255,255,255,0.025)",
                  border: category === cat ? "none" : "1px solid rgba(255,255,255,0.05)",
                  color: category === cat ? "#0b0b0a" : "#5a5a5a",
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 3,
                  padding: "7px 16px", cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.15s",
                }}>{cat}</button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {filtered.map((p, i) => (
                <div key={p.id} style={{
                  background: "#141312", border: "1px solid rgba(255,255,255,0.035)",
                  animation: `fadeUp 0.3s ease-out ${i * 0.03}s both`,
                  transition: "border-color 0.3s", cursor: "pointer", position: "relative",
                }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(196,163,90,0.2)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.035)"}
                >
                  {p.badge && (
                    <div style={{
                      position: "absolute", top: 6, left: 6, zIndex: 2,
                      background: p.badge === "HOT" ? "#8b2020" : p.badge === "NEW" ? "#c4a35a" : "#2a6b35",
                      color: p.badge === "NEW" ? "#0b0b0a" : "#e8e4dc",
                      fontFamily: "'Bebas Neue', sans-serif", fontSize: 8, letterSpacing: 2, padding: "2px 7px",
                    }}>{p.badge}</div>
                  )}
                  <div style={{ width: "100%", height: 165, overflow: "hidden", background: "#191817" }}>
                    <img src={p.img} alt={p.name} style={{
                      width: "100%", height: "100%", objectFit: "cover",
                      filter: "brightness(0.88) contrast(1.05)", transition: "transform 0.4s",
                    }}
                      onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
                      onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                    />
                  </div>
                  <div style={{ padding: "9px 10px 11px" }}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 0.5, lineHeight: 1.2, marginBottom: 1 }}>{p.name}</div>
                    <div style={{ fontSize: 9, color: "#454545", fontFamily: "'Barlow Condensed', sans-serif", marginBottom: 7 }}>{p.subtitle}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: "#c4a35a", letterSpacing: 1 }}>${p.price.toFixed(2)}</span>
                      <button onClick={(e) => { e.stopPropagation(); addToCart(p.name); }} style={{
                        background: "#c4a35a", border: "none", color: "#0b0b0a",
                        width: 22, height: 22, display: "flex", alignItems: "center",
                        justifyContent: "center", cursor: "pointer", fontSize: 13, fontWeight: 700,
                      }}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", padding: "24px 0 8px" }}>
              <button onClick={() => setActiveTab("home")} style={{
                background: "none", border: "1px solid rgba(196,163,90,0.12)", color: "#c4a35a",
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 3,
                padding: "9px 24px", cursor: "pointer",
              }}>← BACK HOME</button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 56,
        background: "rgba(11,11,10,0.97)", backdropFilter: "blur(16px)",
        borderTop: "1px solid rgba(196,163,90,0.07)",
        display: "flex", justifyContent: "space-around", alignItems: "center", zIndex: 60,
      }}>
        {[
          { id: "home", label: "Home", paths: ["M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z", "M9 22V12h6v10"] },
          { id: "shop", label: "Shop", paths: ["M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z", "M3 6h18", "M16 10a4 4 0 01-8 0"] },
          { id: "search", label: "Search", paths: ["M11 19a8 8 0 100-16 8 8 0 000 16z", "M21 21l-4.35-4.35"] },
          { id: "profile", label: "Profile", paths: ["M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2", "M12 11a4 4 0 100-8 4 4 0 000 8z"] },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => { if (tab.id === "home" || tab.id === "shop") setActiveTab(tab.id); }}
              style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke={active ? "#c4a35a" : "#3a3a3a"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {tab.paths.map((d, i) => <path key={i} d={d} />)}
              </svg>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 8, letterSpacing: 2, color: active ? "#c4a35a" : "#3a3a3a" }}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
