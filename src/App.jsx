import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Link,
  NavLink,
  Routes,
  Route,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  BadgeCheck,
  Backpack,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock,
  Compass,
  CreditCard,
  Filter,
  Footprints,
  Heart,
  Instagram,
  LayoutGrid,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Minus,
  Mountain,
  MountainSnow,
  Package,
  PackageCheck,
  Play,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tent,
  Trash2,
  Truck,
  UserRound,
  Wind,
  X,
  Zap,
  MoveUpLeft,
  ShoppingCart,
  RotateCcw,
  CheckCheck,
  Headphones,
  AlignRight,
  Sun,
  Activity,
  Globe2,
  Ruler,
  Flame,
  ArrowDownLeft,
} from "lucide-react";
import {
  categories,
  products,
  formatPrice,
  formatNumber,
} from "./data/products.js";

const StoreContext = createContext(null);
const useStore = () => useContext(StoreContext);
const storageRead = (key, fallback) => {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch {
    return fallback;
  }
};
function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => storageRead("gipfel_cart_de_v1", []));
  const [wishlist, setWishlist] = useState(() =>
    storageRead("gipfel_wishlist_de_v1", []),
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [coupon, setCoupon] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem("gipfel_cart_de_v1", JSON.stringify(cart));
    } catch (error) {
      console.warn("Warenkorb konnte nicht lokal gespeichert werden:", error);
    }
  }, [cart]);
  useEffect(() => {
    try {
      localStorage.setItem("gipfel_wishlist_de_v1", JSON.stringify(wishlist));
    } catch (error) {
      console.warn("Merkliste konnte nicht lokal gespeichert werden:", error);
    }
  }, [wishlist]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(id);
  }, [toast]);
  const addToCart = (
    product,
    size = product.sizes[0],
    color = product.colors[0],
    count = 1,
  ) => {
    const key = `${product.id}_${size}_${color}`;
    setCart((prev) => {
      const found = prev.find((item) => item.key === key);
      return found
        ? prev.map((item) =>
            item.key === key
              ? { ...item, qty: Math.min(99, item.qty + count) }
              : item,
          )
        : [...prev, { key, productId: product.id, size, color, qty: count }];
    });
    setToast("Zum Warenkorb hinzugefügt");
  };
  const updateQty = (key, delta) =>
    setCart((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, qty: Math.max(1, Math.min(99, item.qty + delta)) }
          : item,
      ),
    );
  const removeItem = (key) =>
    setCart((prev) => prev.filter((item) => item.key !== key));
  const toggleWish = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
    setToast(
      wishlist.includes(id)
        ? "Aus der Merkliste entfernt"
        : "Zur Merkliste hinzugefügt",
    );
  };
  const count = cart.reduce((s, item) => s + item.qty, 0);
  const subtotal = cart.reduce(
    (s, item) =>
      s +
      (products.find((p) => p.id === item.productId)?.price || 0) * item.qty,
    0,
  );
  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        updateQty,
        removeItem,
        toggleWish,
        count,
        subtotal,
        setCart,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        menuOpen,
        setMenuOpen,
        toast,
        setToast,
        coupon,
        setCoupon,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
function Price({ value, old, large = false }) {
  return (
    <div className={`price ${large ? "price-large" : ""}`}>
      <strong>{formatPrice(value)}</strong>
      {old && <del>{formatPrice(old)}</del>}
    </div>
  );
}
function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label="Gipfel – Startseite"
    >
      <span className="brand-mark">
        <Mountain size={25} strokeWidth={2.5} />
      </span>
      <span className="brand-name">
        GIPFEL<span className="brand-dot">.</span>
        <small>GIPFEL OUTDOOR</small>
      </span>
    </Link>
  );
}
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}
const iconMap = {
  all: LayoutGrid,
  backpack: Backpack,
  footwear: Footprints,
  camping: Tent,
  equipment: Compass,
  accessories: MountainSnow,
};
function Header() {
  const { count, wishlist, setCartOpen, setSearchOpen, menuOpen, setMenuOpen } =
    useStore();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 35);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);
  return (
    <>
      <div className="announcement">
        <span>Kostenloser Versand ab 150 €</span>
        <span className="announcement-split">/</span>
        <span>Echte Ausrüstung für echte Abenteuer</span>
        <ArrowUpLeft size={13} />
      </div>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner container">
          <Logo />
          <nav className="desktop-nav" aria-label="Hauptnavigation">
            <NavLink to="/" end>
              Startseite
            </NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/collections">Kollektionen</NavLink>
            <NavLink to="/story">Unsere Geschichte</NavLink>
          </nav>
          <div className="header-actions">
            <button
              aria-label="Suche"
              className="header-action"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={21} />
            </button>
            <Link
              aria-label="Merkliste"
              className="header-action"
              to="/wishlist"
            >
              <Heart size={21} />
              {wishlist.length > 0 && (
                <span className="count-chip">
                  {formatNumber(wishlist.length)}
                </span>
              )}
            </Link>
            <button
              aria-label="Warenkorb"
              className="header-action cart-button"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={21} />
              {count > 0 && (
                <span className="count-chip">{formatNumber(count)}</span>
              )}
            </button>
            <div className="header-divider" />
            <Link to="/shop" className="header-shop-link">
              Jetzt shoppen <ArrowUpRight size={17} />
            </Link>
            <button
              className="header-action mobile-toggle"
              aria-label="Mobiles Menü"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="mobile-menu">
          <NavLink to="/">Startseite</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/collections">Kollektionen</NavLink>
          <NavLink to="/wishlist">Merkliste</NavLink>
          <NavLink to="/story">Unsere Geschichte</NavLink>
        </div>
      )}
    </>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p>
              Jeder Weg erzählt eine neue Geschichte. Wir helfen dir, bestens
              vorbereitet aufzubrechen.
            </p>
            <div className="socials">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a href="mailto:kontakt@gipfel.example" aria-label="E-Mail">
                <Mail size={18} />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <strong>Schnellzugriff</strong>
            <Link to="/shop">Alle Produkte</Link>
            <Link to="/collections">Kollektionen</Link>
            <Link to="/wishlist">Merkliste</Link>
            <Link to="/cart">Warenkorb</Link>
          </div>
          <div className="footer-links">
            <strong>Über Gipfel</strong>
            <Link to="/story">Unsere Story</Link>
            <Link to="/story#values">Unsere Werte</Link>
            <Link to="/story#contact">Kontakt</Link>
            <a href="mailto:kontakt@gipfel.example">Kundenservice</a>
          </div>
          <div className="footer-newsletter">
            <strong>Immer einen Schritt voraus.</strong>
            <p>
              Neue Kollektionen und Outdoor-Inspiration direkt in dein Postfach.
            </p>
            <NewsletterForm />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 GIPFEL OUTDOOR — CONCEPT STORE</span>
          <span>
            Für alle, die draußen zu Hause sind <span className="lime">✳</span>
          </span>
          <span>React-Demoprojekt · Keine echten Zahlungen</span>
        </div>
      </div>
    </footer>
  );
}
function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <form
      className="newsletter-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes("@")) setSent(true);
      }}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Deine E-Mail-Adresse"
        required
      />
      <button aria-label="Anmelden" type="submit">
        {sent ? <Check size={19} /> : <ArrowRight size={19} />}
      </button>
      {sent && <span className="form-note">Angemeldet! (Demo)</span>}
    </form>
  );
}
function SectionHeading({ eyebrow, title, desc, action, href = "/shop" }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">
          <span className="eyebrow-line" />
          {eyebrow}
        </div>
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {action && (
        <Link className="text-link" to={href}>
          {action}
          <ArrowUpRight size={18} />
        </Link>
      )}
    </div>
  );
}
function ProductCard({ product, index = 0 }) {
  const { wishlist, toggleWish, addToCart, setCartOpen } = useStore();
  const liked = wishlist.includes(product.id);
  return (
    <article
      className="product-card"
      style={{ "--delay": `${Math.min(index, 7) * 60}ms` }}
    >
      <div className="product-visual">
        <Link to={`/product/${product.id}`} className="product-img-wrap">
          <img src={product.image} loading="lazy" alt={product.name} />
        </Link>
        {product.badge && (
          <span
            className={`product-badge ${product.oldPrice || product.badge.includes("%") ? "badge-sale" : ""}`}
          >
            {product.badge}
          </span>
        )}
        <button
          className={`wishlist-btn ${liked ? "is-liked" : ""}`}
          onClick={() => toggleWish(product.id)}
          aria-label={
            liked ? "Aus Merkliste entfernen" : "Zur Merkliste hinzufügen"
          }
        >
          <Heart size={19} fill={liked ? "currentColor" : "none"} />
        </button>
        <button
          className="quick-add"
          onClick={() => {
            addToCart(product);
            setCartOpen(true);
          }}
          aria-label={`${product.name} zum Warenkorb hinzufügen`}
        >
          <Plus size={19} />
          <span>Zum Warenkorb hinzufügen</span>
        </button>
      </div>
      <div className="product-body">
        <div className="product-category">
          {categories.find((c) => c.id === product.category)?.label}
          <span className="rating">
            <Star size={13} fill="currentColor" />
            {formatNumber(product.rating)}
          </span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <div className="product-bottom">
          <Price value={product.price} old={product.oldPrice} />
          <div className="color-indicators">
            {product.colors.slice(0, 3).map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="hero-img" />
      <div className="hero-shade" />
      <div className="hero-topline container">
        <span>UNTERWEGS / 01</span>
        <span>KOLLEKTION 2026 — OUTDOOR-AUSRÜSTUNG</span>
      </div>
      <div className="hero-content container">
        <div className="hero-kicker">
          <span className="lime-disk" /> Für deine größten Abenteuer
        </div>
        <h1>
          Das Abenteuer
          <br />
          <em>hinter dem Horizont</em> beginnt hier
          <span className="hero-period">.</span>
        </h1>
        <p>
          Ob Wanderung, Gipfeltour oder unvergesslicher Moment: Entdecke
          Ausrüstung für dein nächstes Abenteuer.
        </p>
        <div className="hero-cta">
          <Link to="/shop" className="btn btn-lime">
            Ausrüstung entdecken <ArrowUpRight size={19} />
          </Link>
          <Link to="/story" className="hero-story">
            <span className="story-play">
              <Play size={15} fill="currentColor" />
            </span>{" "}
            Unsere Geschichte
          </Link>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>
          <span className="hero-index">01</span> / 03
        </span>
        <span className="hero-bottom-center">
          <span className="pulse-dot" /> MEHR ERLEBEN. WEITER GEHEN.
        </span>
        <a href="#categories" className="scroll-down">
          Scrollen <span>↓</span>
        </a>
      </div>
      <div className="hero-side-label">47° 16' N — ALPENREGION</div>
    </section>
  );
}
function BenefitsStrip() {
  return (
    <section className="benefits-strip">
      <div className="container benefits-inner">
        <div>
          <Truck />
          <span>Versand in Deutschland (Demo)</span>
        </div>
        <div>
          <ShieldCheck />
          <span>Geprüfte Ausrüstung</span>
        </div>
        <div>
          <PackageCheck />
          <span>Sorgfältig verpackt</span>
        </div>
        <div>
          <Headphones />
          <span>Support bei Fragen</span>
        </div>
      </div>
    </section>
  );
}
function Home() {
  const navigate = useNavigate();
  const featured = products.slice(0, 8);
  return (
    <>
      <Hero />
      <BenefitsStrip />
      <section className="section categories-section container" id="categories">
        <SectionHeading
          eyebrow="KATEGORIEN ENTDECKEN / 01"
          title={
            <>
              Für jeden Weg die{" "}
              <span className="serif-word">richtige Ausrüstung.</span>
            </>
          }
          desc="Vom ersten Spaziergang bis zur anspruchsvollen Bergtour."
          action="Alle Produkte ansehen"
        />
        <div className="category-grid">
          <Link
            to="/shop?cat=backpack"
            className="category-tile category-tile-large cat-backpack"
          >
            <div className="category-tile-illustration">
              <img src="/images/gear-backpack.svg" alt="Rucksack" />
            </div>
            <div className="category-tile-info">
              <span>01 / ALLES DABEI</span>
              <h3>Rucksäcke</h3>
              <div>
                Für lange Touren{" "}
                <span>
                  <ArrowUpRight size={21} />
                </span>
              </div>
            </div>
          </Link>
          <Link to="/shop?cat=footwear" className="category-tile cat-footwear">
            <img src="/images/gear-boots.svg" alt="Wanderschuhe" />
            <div className="category-tile-info">
              <span>02 / SICHERER HALT</span>
              <h3>Schuhe & Bekleidung</h3>
              <div>
                Sicher bei jedem Schritt{" "}
                <span>
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>
          </Link>
          <Link to="/shop?cat=camping" className="category-tile cat-camping">
            <img src="/images/gear-tent.svg" alt="Campingzelt" />
            <div className="category-tile-info">
              <span>03 / DRAUSSEN SEIN</span>
              <h3>Camping</h3>
              <div>
                Dein Zuhause unter Sternen{" "}
                <span>
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>
          </Link>
          <Link
            to="/shop?cat=equipment"
            className="category-tile cat-equipment"
          >
            <img src="/images/gear-headlamp.svg" alt="Technische Ausrüstung" />
            <div className="category-tile-info">
              <span>04 / WEITER HINAUS</span>
              <h3>Technische Ausrüstung</h3>
              <div>
                Ausrüstung für jedes Abenteuer{" "}
                <span>
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>
      <section className="section featured-section">
        <div className="container">
          <SectionHeading
            eyebrow="UNSERE FAVORITEN / 02"
            title={
              <>
                Favoriten für <span className="serif-word">Abenteurer</span>
              </>
            }
            desc="Unsere Favoriten für Touren, die in Erinnerung bleiben."
            action="Zum Shop"
          />
          <div className="products-grid">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
          <div className="center-action">
            <Link to="/shop" className="btn btn-dark">
              Ausrüstung entdecken <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="editorial-section container">
        <div className="editorial-visual">
          <div className="editorial-visual-art" />
          <div className="editorial-photo-caption">
            <MountainSnow size={18} /> DIE BERGE IM KOPF
          </div>
        </div>
        <div className="editorial-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> IMMER IN BEWEGUNG / 03
          </div>
          <span className="editorial-mini">
            FÜR ALLE, DIE IHREN EIGENEN WEG GEHEN
          </span>
          <h2>
            Der Gipfel ist <br />
            <em>nicht das Ziel.</em>
          </h2>
          <p>
            Die schönsten Momente passieren oft unterwegs. Wenn der Alltag weit
            weg ist und nur noch dein nächster Schritt zählt. Dafür findest du
            bei uns die passende Ausrüstung.
          </p>
          <Link to="/story" className="btn btn-light">
            Mehr über uns <ArrowUpRight size={19} />
          </Link>
          <div className="editorial-numbers">
            <div>
              <strong>+12</strong>
              <span>Produktkategorien</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Abenteuerlust</span>
            </div>
            <div>
              <strong>100 %</strong>
              <span>Draußen zu Hause</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section container journey-section">
        <SectionHeading
          eyebrow="DEIN NÄCHSTER WEG / 04"
          title="Wohin geht dein nächstes Abenteuer?"
          desc="Wähle dein Abenteuer – wir zeigen dir die passende Ausrüstung."
        />
        <div className="journey-grid">
          <button
            onClick={() => navigate("/shop?cat=footwear")}
            className="journey-card"
          >
            <span className="journey-num">01</span>
            <Footprints size={33} />
            <h3>Tagestour</h3>
            <p>Weniger Gepäck. Mehr entdecken.</p>
            <ArrowUpRight className="journey-arrow" />
          </button>
          <button
            onClick={() => navigate("/shop?cat=camping")}
            className="journey-card"
          >
            <span className="journey-num">02</span>
            <Tent size={33} />
            <h3>Wochenend-Camping</h3>
            <p>Noch eine Nacht unter Sternen.</p>
            <ArrowUpRight className="journey-arrow" />
          </button>
          <button
            onClick={() => navigate("/shop?cat=equipment")}
            className="journey-card"
          >
            <span className="journey-num">03</span>
            <MountainSnow size={33} />
            <h3>Gipfeltour</h3>
            <p>Bereit für neue Höhen.</p>
            <ArrowUpRight className="journey-arrow" />
          </button>
        </div>
      </section>
      <section className="quote-banner">
        <div className="container quote-inner">
          <Sparkles size={29} />
          <p>
            DIE BERGE RUFEN, <span>UND ICH MUSS LOS.</span>
          </p>
          <span>— FREI NACH JOHN MUIR</span>
        </div>
      </section>
      <section className="section journal-section container">
        <SectionHeading
          eyebrow="OUTDOOR-JOURNAL / 05"
          title="Inspiration für unterwegs"
          desc="Kleine Tipps für große Touren."
        />
        <div className="journal-grid">
          <Link to="/shop?cat=backpack" className="journal-card">
            <div className="journal-img journal-1" />
            <div className="journal-body">
              <span>AUSRÜSTUNGS-GUIDE · 5 MIN.</span>
              <h3>Rucksack packen für mehrere Tage – so geht’s.</h3>
              <span className="journal-link">
                Ausrüstung ansehen <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>
          <Link to="/shop?cat=footwear" className="journal-card">
            <div className="journal-img journal-2" />
            <div className="journal-body">
              <span>KAUFBERATUNG · 4 MIN.</span>
              <h3>Wanderschuhe kaufen? Darauf kommt es an.</h3>
              <span className="journal-link">
                Schuhe entdecken <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>
          <Link to="/shop?cat=camping" className="journal-card">
            <div className="journal-img journal-3" />
            <div className="journal-body">
              <span>CAMPING · 3 MIN.</span>
              <h3>Die Checkliste für deine erste Nacht draußen.</h3>
              <span className="journal-link">
                Camping-Ausrüstung <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
function Catalog() {
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "all";
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState(params.get("q") || "");
  const [maxPrice, setMaxPrice] = useState(250);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [showCount, setShowCount] = useState(9);
  useEffect(() => {
    setSearch(params.get("q") || "");
  }, [params]);
  const list = useMemo(() => {
    let result = products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        p.price <= maxPrice &&
        (p.name
          .toLocaleLowerCase("de-DE")
          .includes(search.toLocaleLowerCase("de-DE")) ||
          p.en
            .toLocaleLowerCase("de-DE")
            .includes(search.toLocaleLowerCase("de-DE"))),
    );
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "top") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [cat, sort, search, maxPrice]);
  const selected = categories.find((c) => c.id === cat) || categories[0];
  const setCat = (id) => {
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      if (id === "all") p.delete("cat");
      else p.set("cat", id);
      return p;
    });
    setMobileFilters(false);
    setShowCount(9);
  };
  return (
    <>
      <div className="catalog-banner">
        <div className="container">
          <span className="overline">SHOP / ALLE PRODUKTE</span>
          <div className="catalog-hero-content">
            <div>
              <h1>
                {cat === "all"
                  ? "Bereit für dein nächstes Abenteuer?"
                  : selected.label}
              </h1>
              <p>
                Ausgewählte Ausrüstung für alles, was draußen auf dich wartet.
              </p>
            </div>
            <span className="catalog-deco">Q.</span>
          </div>
        </div>
      </div>
      <div className="container catalog-layout">
        <aside
          className={`filter-sidebar ${mobileFilters ? "show-mobile-filters" : ""}`}
        >
          <div className="sidebar-heading">
            <strong>Produkte filtern</strong>
            <button onClick={() => setMobileFilters(false)}>
              <X size={19} />
            </button>
          </div>
          <div className="filter-section">
            <h4>Kategorien</h4>
            {categories.map((c) => {
              let Icon = iconMap[c.id];
              return (
                <button
                  key={c.id}
                  className={`filter-category ${cat === c.id ? "selected" : ""}`}
                  onClick={() => setCat(c.id)}
                >
                  <span>
                    <Icon size={18} />
                    {c.label}
                  </span>
                  <span>
                    {formatNumber(
                      c.id === "all"
                        ? products.length
                        : products.filter((p) => p.category === c.id).length,
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="filter-section">
            <h4>Preisbereich</h4>
            <input
              type="range"
              min="20"
              max="250"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Maximalpreis"
            />
            <div className="range-price">
              <span>Bis {formatPrice(maxPrice)}</span>
              <span>250 €</span>
            </div>
          </div>
          <div className="filter-promo">
            <MountainSnow size={34} />
            <h4>Mach dich bereit.</h4>
            <p>Alles für deinen nächsten Trip findest du hier.</p>
            <span>GIPFEL / OUTDOOR-AUSRÜSTUNG</span>
          </div>
        </aside>
        <div className="catalog-main">
          <div className="catalog-toolbar">
            <div>
              <div className="crumb">
                <Link to="/">Startseite</Link>
                <ChevronRight size={14} />
                <span>Shop</span>
              </div>
              <h2>
                {selected.label} <span>({formatNumber(list.length)})</span>
              </h2>
            </div>
            <div className="toolbar-controls">
              <button
                className="filter-mobile-btn"
                onClick={() => setMobileFilters(true)}
              >
                <Filter size={18} /> Filter
              </button>
              <label>
                <SlidersHorizontal size={17} />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Sortieren"
                >
                  <option value="featured">Empfohlen</option>
                  <option value="top">Beliebteste</option>
                  <option value="low">Preis: aufsteigend</option>
                  <option value="high">Preis: absteigend</option>
                </select>
              </label>
            </div>
          </div>
          <div className="catalog-chips">
            {categories.map((c) => (
              <button
                key={c.id}
                className={cat === c.id ? "active" : ""}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          {list.length ? (
            <>
              <div className="products-grid catalog-product-grid">
                {list.slice(0, showCount).map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
              {showCount < list.length && (
                <div className="center-action">
                  <button
                    className="btn btn-outline"
                    onClick={() => setShowCount((n) => n + 9)}
                  >
                    Mehr Produkte anzeigen <Plus size={17} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <Search size={46} />
              <h3>Leider keine Treffer.</h3>
              <p>Probiere eine andere Kategorie oder einen anderen Preis.</p>
              <button
                className="btn btn-dark"
                onClick={() => {
                  setCat("all");
                  setMaxPrice(250);
                  setSearch("");
                }}
              >
                Alle Produkte anzeigen
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { wishlist, toggleWish, addToCart, setCartOpen } = useStore();
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("desc");
  const [gallery, setGallery] = useState(0);
  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      setQty(1);
      setGallery(0);
    }
  }, [id]);
  if (!product) return <NotFound />;
  const other = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const liked = wishlist.includes(product.id);
  return (
    <>
      <div className="container detail-page">
        <div className="breadcrumbs">
          <Link to="/">Startseite</Link>
          <ChevronRight size={14} />
          <Link to="/shop">Shop</Link>
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </div>
        <div className="detail-layout">
          <div className="detail-gallery">
            <div className={`detail-main-photo variant-${gallery}`}>
              <img src={product.image} alt={product.name} />
              <div className="gallery-caption">
                GIPFEL GEAR / PRODUKTANSICHT {gallery + 1}
              </div>
            </div>
            <div className="gallery-thumbs">
              {[0, 1, 2].map((n) => (
                <button
                  key={n}
                  className={`gallery-thumb variant-${n} ${gallery === n ? "selected" : ""}`}
                  onClick={() => setGallery(n)}
                >
                  <img
                    src={product.image}
                    alt={`${product.name}, Ansicht ${n + 1}`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="detail-info">
            <span className="overline">GIPFEL / {product.en}</span>
            <div className="detail-rating">
              <span>
                <Star size={15} fill="currentColor" />{" "}
                {formatNumber(product.rating)}
              </span>
              <span>({formatNumber(product.reviews)} Bewertungen)</span>
              <span className="stock-dot" />
              Auf Lager
            </div>
            <h1>{product.name}</h1>
            <p className="detail-desc">{product.desc}</p>
            <Price value={product.price} old={product.oldPrice} large />
            <div className="detail-divider" />
            <div className="detail-option">
              <div className="option-label">
                Gewählte Farbe{" "}
                <span>
                  {product.colors.indexOf(selectedColor) + 1} /{" "}
                  {product.colors.length}
                </span>
              </div>
              <div className="color-options">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    className={selectedColor === c ? "active" : ""}
                    onClick={() => setSelectedColor(c)}
                    aria-label={`Farbe ${c}`}
                  >
                    <span style={{ background: c }} />
                  </button>
                ))}
              </div>
            </div>
            <div className="detail-option">
              <div className="option-label">Größe / Variante wählen</div>
              <div className="size-options">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={selectedSize === s ? "active" : ""}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="detail-purchase">
              <div className="qty-selector">
                <button
                  onClick={() => setQty((n) => Math.max(1, n - 1))}
                  aria-label="Menge verringern"
                >
                  <Minus size={16} />
                </button>
                <span>{formatNumber(qty)}</span>
                <button
                  onClick={() => setQty((n) => Math.min(20, n + 1))}
                  aria-label="Menge erhöhen"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                className="btn btn-lime add-main"
                onClick={() => {
                  addToCart(product, selectedSize, selectedColor, qty);
                  setCartOpen(true);
                }}
              >
                In den Warenkorb <ShoppingBag size={20} />
              </button>
              <button
                className={`detail-heart ${liked ? "is-liked" : ""}`}
                onClick={() => toggleWish(product.id)}
                aria-label="Merkliste"
              >
                <Heart size={23} fill={liked ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="detail-perks">
              <div>
                <Truck size={20} />
                <span>Schneller, sicherer Versand</span>
              </div>
              <div>
                <BadgeCheck size={20} />
                <span>Qualitätsversprechen</span>
              </div>
              <div>
                <RotateCcw size={20} />
                <span>7 Tage Rückgabe (Demo)</span>
              </div>
            </div>
          </div>
        </div>
        <div className="product-tabs">
          <div className="tabs-nav">
            <button
              className={tab === "desc" ? "active" : ""}
              onClick={() => setTab("desc")}
            >
              Produktbeschreibung
            </button>
            <button
              className={tab === "spec" ? "active" : ""}
              onClick={() => setTab("spec")}
            >
              Details
            </button>
            <button
              className={tab === "reviews" ? "active" : ""}
              onClick={() => setTab("reviews")}
            >
              Bewertungen ({formatNumber(product.reviews)})
            </button>
          </div>
          <div className="tabs-content">
            {tab === "desc" ? (
              <p>
                {product.desc} Dieses Produkt gehört zu unserer ausgewählten
                Outdoor-Kollektion. Alle Angaben sind Beispieldaten für diese
                Demo.
              </p>
            ) : tab === "spec" ? (
              <ul>
                {product.features.map((f) => (
                  <li key={f}>
                    <CheckCircle2 size={17} />
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="reviews-demo">
                <Star size={23} fill="currentColor" />
                <strong>{formatNumber(product.rating)} / 5</strong>
                <span>Beispielbewertung aus den Demodaten</span>
              </div>
            )}
          </div>
        </div>
      </div>
      {other.length > 0 && (
        <section className="section related-section container">
          <SectionHeading
            eyebrow="DAS PASST DAZU"
            title="Das könnte dir auch gefallen"
            action="Produkte ansehen"
            href={`/shop?cat=${product.category}`}
          />
          <div className="products-grid">
            {other.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
function Wishlist() {
  const { wishlist } = useStore();
  const list = products.filter((p) => wishlist.includes(p.id));
  return (
    <div className="container simple-page">
      <div className="simple-header">
        <span className="overline">DEINE MERKLISTE</span>
        <h1>
          Deine Merkliste <Heart size={31} />
        </h1>
        <p>Deine Favoriten für das nächste Abenteuer.</p>
      </div>
      {list.length ? (
        <div className="products-grid">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={48} />
          <h3>Noch keine Favoriten gespeichert.</h3>
          <p>Tippe bei einem Produkt auf das Herz, um es hier zu speichern.</p>
          <Link className="btn btn-dark" to="/shop">
            Zum Shop <ArrowUpRight size={18} />
          </Link>
        </div>
      )}
    </div>
  );
}
function CartItem({ item }) {
  const p = products.find((p) => p.id === item.productId);
  const { updateQty, removeItem } = useStore();
  if (!p) return null;
  return (
    <div className="cart-item">
      <Link to={`/product/${p.id}`} className="cart-item-img">
        <img src={p.image} alt={p.name} />
      </Link>
      <div className="cart-item-copy">
        <Link to={`/product/${p.id}`}>
          <strong>{p.name}</strong>
        </Link>
        <small>
          {item.size} ·{" "}
          <span className="cart-color" style={{ background: item.color }} />{" "}
          Gewählte Farbe
        </small>
        <Price value={p.price * item.qty} />
        <div className="cart-item-actions">
          <div className="qty-selector">
            <button
              aria-label="Weniger"
              onClick={() => updateQty(item.key, -1)}
            >
              <Minus size={15} />
            </button>
            <span>{formatNumber(item.qty)}</span>
            <button aria-label="Mehr" onClick={() => updateQty(item.key, 1)}>
              <Plus size={15} />
            </button>
          </div>
          <button className="remove-cart" onClick={() => removeItem(item.key)}>
            <Trash2 size={17} /> Entfernen
          </button>
        </div>
      </div>
    </div>
  );
}
function OrderSummary({ checkout = false }) {
  const { subtotal, coupon, setCoupon } = useStore();
  const [draft, setDraft] = useState(coupon);
  const discount =
    coupon === "PEAK10" ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const shipping = subtotal >= 150 ? 0 : 5.9;
  return (
    <div className="order-summary">
      <h3>Bestellübersicht</h3>
      <div className="summary-line">
        <span>Zwischensumme</span>
        <strong>{formatPrice(subtotal)}</strong>
      </div>
      <div className="summary-line">
        <span>Versand</span>
        <strong>
          {shipping === 0 ? "Kostenlos" : formatPrice(shipping) + ""}
        </strong>
      </div>
      {discount > 0 && (
        <div className="summary-line green">
          <span>Rabattcode PEAK10</span>
          <strong>− {formatPrice(discount)}</strong>
        </div>
      )}
      <div className="summary-divider" />
      <div className="summary-total">
        <span>Gesamtbetrag</span>
        <strong>
          {formatPrice(Math.max(0, subtotal + shipping - discount))}
          <small></small>
        </strong>
      </div>
      <form
        className="coupon-form"
        onSubmit={(e) => {
          e.preventDefault();
          setCoupon(draft.trim().toUpperCase());
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Gutscheincode (PEAK10)"
        />
        <button type="submit">Einlösen</button>
      </form>
      {coupon && coupon !== "PEAK10" && (
        <span className="coupon-error">
          Ungültiger Code. Demo-Gutscheincode: PEAK10
        </span>
      )}
      {!checkout && (
        <Link to="/checkout" className="btn btn-lime full-width">
          Weiter zur Kasse <ArrowRight size={18} />
        </Link>
      )}
      <div className="summary-footer">
        <ShieldCheck size={18} /> Dies ist ein Demoprojekt. Es werden keine
        echten Zahlungen verarbeitet.
      </div>
    </div>
  );
}
function CartPage() {
  const { cart } = useStore();
  return (
    <div className="container simple-page">
      <div className="simple-header">
        <span className="overline">WARENKORB / KASSE</span>
        <h1>
          Warenkorb <ShoppingBag size={32} />
        </h1>
        <p>Deine Ausrüstung für das nächste Abenteuer.</p>
      </div>
      {cart.length ? (
        <div className="cart-page-layout">
          <div className="cart-items">
            <div className="cart-items-head">
              Artikel im Warenkorb{" "}
              <span>{formatNumber(cart.length)} Artikel</span>
            </div>
            {cart.map((item) => (
              <CartItem key={item.key} item={item} />
            ))}
          </div>
          <OrderSummary />
        </div>
      ) : (
        <div className="empty-state">
          <ShoppingBag size={47} />
          <h3>Dein Warenkorb ist noch leer.</h3>
          <p>Entdecke die Ausrüstung für deinen nächsten Weg.</p>
          <Link to="/shop" className="btn btn-dark">
            Ausrüstung entdecken <ArrowUpRight size={18} />
          </Link>
        </div>
      )}
    </div>
  );
}
function Checkout() {
  const navigate = useNavigate();
  const { cart, setCart, setCartOpen } = useStore();
  const [done, setDone] = useState(false);
  const [payment, setPayment] = useState("online");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
  });
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const submit = (e) => {
    e.preventDefault();
    if (!cart.length) return;
    setDone(true);
    setCart([]);
    setCartOpen(false);
    window.scrollTo(0, 0);
  };
  if (done)
    return (
      <div className="checkout-success container">
        <div className="success-icon">
          <CheckCheck size={50} />
        </div>
        <span className="overline">BESTELLUNG / DEMO</span>
        <h1>Demobestellung erfolgreich!</h1>
        <p>
          Dies ist eine reine Frontend-Demo. Es wurden keine Daten an einen
          Server oder Zahlungsanbieter gesendet.
        </p>
        <Link to="/shop" className="btn btn-dark">
          Zurück zum Shop <ArrowUpRight size={19} />
        </Link>
      </div>
    );
  return (
    <div className="container simple-page">
      <div className="simple-header">
        <span className="overline">KASSE / DEMO</span>
        <h1>Kasse</h1>
        <p>Nur noch wenige Schritte bis zu deinem nächsten Abenteuer.</p>
      </div>
      {!cart.length ? (
        <div className="empty-state">
          <ShoppingBag size={42} />
          <h3>Dein Warenkorb ist leer.</h3>
          <Link to="/shop" className="btn btn-dark">
            Zum Shop
          </Link>
        </div>
      ) : (
        <form className="checkout-layout" onSubmit={submit}>
          <div className="checkout-form">
            <h3>
              <span>01</span> Lieferadresse
            </h3>
            <div className="form-grid">
              <label>
                Vor- und Nachname
                <input
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="z. B. Max Mustermann"
                />
              </label>
              <label>
                Telefonnummer
                <input
                  required
                  dir="ltr"
                  type="tel"
                  pattern="[0-9+\s-]{8,18}"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="+49 170 1234567"
                />
              </label>
              <label>
                Stadt
                <input
                  required
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="Stadt"
                />
              </label>
              <label className="full-col">
                Vollständige Anschrift
                <textarea
                  required
                  rows="3"
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  placeholder="Straße und Hausnummer, ggf. Adresszusatz"
                />
              </label>
            </div>
            <h3>
              <span>02</span> Zahlungsart (Demo)
            </h3>
            <div className="payment-options">
              <label className={payment === "online" ? "active" : ""}>
                <input
                  type="radio"
                  value="online"
                  checked={payment === "online"}
                  onChange={(e) => setPayment(e.target.value)}
                />
                <CreditCard size={20} />
                Online bezahlen <small>Nur Simulation</small>
              </label>
              <label className={payment === "cash" ? "active" : ""}>
                <input
                  type="radio"
                  value="cash"
                  checked={payment === "cash"}
                  onChange={(e) => setPayment(e.target.value)}
                />
                <Package size={20} />
                Zahlung bei Lieferung <small>Nur Simulation</small>
              </label>
            </div>
            <button
              type="submit"
              className="btn btn-lime full-width checkout-submit"
            >
              Demobestellung abschicken <Check size={20} />
            </button>
          </div>
          <OrderSummary checkout />
        </form>
      )}
    </div>
  );
}
function Collections() {
  return (
    <div className="container simple-page">
      <div className="simple-header">
        <span className="overline">FÜR DRAUSSEN AUSGEWÄHLT</span>
        <h1>Gipfel-Kollektionen</h1>
        <p>Jedes Abenteuer braucht seine eigene Ausrüstung.</p>
      </div>
      <div className="collections-page-grid">
        {categories
          .filter((c) => c.id !== "all")
          .map((cat, i) => {
            const image = [
              "/images/gear-backpack.svg",
              "/images/gear-boots.svg",
              "/images/gear-tent.svg",
              "/images/gear-headlamp.svg",
              "/images/gear-bottle.svg",
            ][i];
            return (
              <Link
                to={`/shop?cat=${cat.id}`}
                className={`collection-large collection-${i}`}
                key={cat.id}
              >
                <span className="collection-counter">
                  0{i + 1} / KOLLEKTION
                </span>
                <img src={image} alt={cat.label} />
                <div>
                  <span>{cat.en}</span>
                  <h2>{cat.label}</h2>
                  <p>
                    Kollektion entdecken <ArrowUpRight size={19} />
                  </p>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
}
function Story() {
  return (
    <>
      <section className="story-hero">
        <div className="container">
          <span className="overline">ÜBER GIPFEL / UNSERE GESCHICHTE</span>
          <h1>
            Jeder Gipfel beginnt mit <em>einem Schritt.</em>
          </h1>
          <p>
            Gipfel ist ein Concept Store für alle, die gern draußen sind, neue
            Wege gehen und Abenteuer lieben.
          </p>
        </div>
      </section>
      <section className="container story-content">
        <div className="story-illustration">
          <img src="/images/trail-landscape.svg" alt="Berglandschaft" />
        </div>
        <div className="story-text" id="values">
          <div className="eyebrow">
            <span className="eyebrow-line" /> UNSER ANSPRUCH
          </div>
          <h2>
            Weniger Ausrüstung. <br />
            Mehr Erlebnisse.
          </h2>
          <p>
            Gute Ausrüstung soll funktional, zuverlässig und unkompliziert sein.
            Deshalb haben wir diesen Demo-Shop mit klaren Produktinformationen,
            einfacher Auswahl und einem Design inspiriert von den Bergen
            gestaltet.
          </p>
          <div className="story-values">
            <div>
              <Leaf size={23} />
              <strong>Durchdacht & praktisch</strong>
              <span>Das Wesentliche im Blick</span>
            </div>
            <div>
              <Mountain size={23} />
              <strong>Bereit fürs Abenteuer</strong>
              <span>Für echte Touren</span>
            </div>
            <div>
              <ShieldCheck size={23} />
              <strong>Einfach & zuverlässig</strong>
              <span>Übersichtlich gestaltet</span>
            </div>
          </div>
        </div>
      </section>
      <section className="story-cta" id="contact">
        <div className="container">
          <h2>Dein nächstes Abenteuer wartet.</h2>
          <Link to="/shop" className="btn btn-lime">
            Shop entdecken <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
function NotFound() {
  return (
    <div className="container not-found">
      <span>404</span>
      <h1>Hier geht’s leider nicht weiter!</h1>
      <p>Am besten startest du noch mal auf der Startseite.</p>
      <Link className="btn btn-dark" to="/">
        Zur Startseite <ArrowUpRight size={18} />
      </Link>
    </div>
  );
}
function CartDrawer() {
  const { cart, cartOpen, setCartOpen, subtotal, count } = useStore();
  const navigate = useNavigate();
  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [cartOpen]);
  return (
    <>
      {cartOpen && (
        <div className="drawer-overlay" onClick={() => setCartOpen(false)} />
      )}
      <aside
        className={`cart-drawer ${cartOpen ? "is-open" : ""}`}
        aria-hidden={!cartOpen}
      >
        <div className="drawer-head">
          <div>
            <span>DEIN WARENKORB</span>
            <h3>
              Warenkorb <small>({formatNumber(count)})</small>
            </h3>
          </div>
          <button onClick={() => setCartOpen(false)} aria-label="Schließen">
            <X size={23} />
          </button>
        </div>
        <div className="drawer-items">
          {cart.length ? (
            cart.map((item) => <CartItem key={item.key} item={item} />)
          ) : (
            <div className="drawer-empty">
              <ShoppingBag size={44} />
              <strong>Dein Warenkorb ist leer</strong>
              <p>Du hast noch keine Ausrüstung ausgewählt.</p>
              <button
                className="btn btn-dark"
                onClick={() => {
                  setCartOpen(false);
                  navigate("/shop");
                }}
              >
                Produkte entdecken
              </button>
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-bottom">
            <div>
              <span>Zwischensumme</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <button
              className="btn btn-lime full-width"
              onClick={() => {
                setCartOpen(false);
                navigate("/cart");
              }}
            >
              Zum Warenkorb <ArrowRight size={18} />
            </button>
            <span>Kostenloser Versand ab 150 €</span>
          </div>
        )}
      </aside>
    </>
  );
}
function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const nav = useNavigate();
  const ref = useRef(null);
  useEffect(() => {
    if (searchOpen) {
      const id = setTimeout(() => ref.current?.focus(), 80);
      return () => clearTimeout(id);
    }
  }, [searchOpen]);
  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const results = products
    .filter(
      (p) =>
        p.name
          .toLocaleLowerCase("de-DE")
          .includes(query.toLocaleLowerCase("de-DE")) ||
        p.en
          .toLocaleLowerCase("de-DE")
          .includes(query.toLocaleLowerCase("de-DE")),
    )
    .slice(0, 5);
  return (
    searchOpen && (
      <div
        className="search-overlay"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) setSearchOpen(false);
        }}
      >
        <div className="search-modal">
          <div className="search-title">
            <span>Wonach suchst du?</span>
            <button onClick={() => setSearchOpen(false)}>
              <X size={23} />
            </button>
          </div>
          <div className="search-field">
            <Search size={25} />
            <input
              ref={ref}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setSearchOpen(false);
                  nav(`/shop?q=${encodeURIComponent(query)}`);
                }
              }}
              placeholder="Produktnamen eingeben ..."
            />
          </div>
          <div className="search-quick">
            <span>Beliebte Suchen:</span>
            {["Rucksack", "Zelt", "Wanderschuhe"].map((x) => (
              <button key={x} onClick={() => setQuery(x)}>
                {x}
              </button>
            ))}
          </div>
          <div className="search-results">
            {results.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSearchOpen(false);
                  setQuery("");
                  nav(`/product/${p.id}`);
                }}
              >
                <img src={p.image} alt="" />
                <span>
                  {p.name}
                  <small>{formatPrice(p.price)}</small>
                </span>
                <ArrowUpRight size={17} />
              </button>
            ))}
          </div>
          {!results.length && (
            <div className="no-results">
              Keine Treffer. Versuch einen anderen Suchbegriff.
            </div>
          )}
        </div>
      </div>
    )
  );
}
function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
function AppShell() {
  const { toast, setToast } = useStore();
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/story" element={<Story />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
      {toast && (
        <div className="toast">
          <CheckCircle2 size={19} />
          {toast}
          <button onClick={() => setToast("")} aria-label="Schließen">
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
}
export default App;
