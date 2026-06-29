import { useState, useEffect, useRef } from "react";
import type { ReactNode, MouseEvent as ReactMouseEvent } from "react";

// ─── PROJECT LINKS ───────────────────────────────────────────────────────────
const REPOLENS_LIVE_URL = "https://repolens-two.vercel.app";
const REPOLENS_REPO_URL = "https://github.com/realvidhaan/repolens";
const ALGOFLOW_LIVE_URL = "https://algoflow-seven.vercel.app/";
const ALGOFLOW_REPO_URL = "https://github.com/realvidhaan/algoflow";
const HAPPYBELLY_LIVE_URL = "https://happybelly-ai.vercel.app/";
const HAPPYBELLY_REPO_URL = "https://github.com/realvidhaan/happybelly-ai";

// ─── DATA ────────────────────────────────────────────────────────────────────

const products = [
  {
    id: 1,
    name: "Intwined Sketch",
    price: 12,
    category: "Sketch",
    image: "/intwined.png",
    shortDesc: "Cool sketch of a women twirling her hair",
    fullDesc:
      "A hand-drawin drawing using premium sketching pencils. Each line captures the movement of hair. Sketched on 140 lb cold-press drawing paper.",
    tags: ["sketch", "hair", "hand"],
  },
  {
    id: 2,
    name: "Greek Hero",
    price: 20,
    category: "Sketch",
    image: "/greek-hero.png",
    shortDesc: "Hand-illustrated sketch of a Greek bust",
    fullDesc:
      "A hand-illustrated sketch with a fierce Greek figure enveloped in a blue glow. Sketched on recycled card stock.",
    tags: ["sketch", "Greek", "statue"],
  },
  {
    id: 3,
    name: "Modern Ram",
    price: 12,
    category: "Drawing",
    image: "/modern-ram.png",
    shortDesc: "Marker & paint ram portrait",
    fullDesc:
      "An intricate ram drawing made with high-quality colored markers and paints on smooth Bristol paper. Each piece takes 4+ hours.",
    tags: ["drawing", "animal", "modern"],
  },
  {
    id: 4,
    name: "Takeoff",
    price: 20,
    category: "Painting",
    image: "/takeoff.png",
    shortDesc: "Cold painting of a spaceship",
    fullDesc:
      "Acryllic painting of a spaceship taking off. Made on premium canvas.",
    tags: ["painting", "space", "spaceship"],
  },
  {
    id: 5,
    name: "Hummingbird",
    price: 18,
    category: "Misc",
    image: "/modern-ram-photo.png",
    shortDesc: "Whimsical forest bird illustration",
    fullDesc:
      "Gold illustration of a hummingbird. Made on blackout paper.",
    tags: ["misc", "bird", "nature"],
  },
  {
    id: 6,
    name: "Strawberry Cow Greeting Card",
    price: 7,
    category: "Greeting Card",
    image: "/strawberry-cow.png",
    shortDesc: "Adorable strawberry cow marker drawing",
    fullDesc:
      "A cheerful little cow with strawberry-red spots, hugging a juicy strawberry. Hand-drawn with bold ink outlines and rich alcohol markers on heavyweight card stock. The inside is completely blank, so you can write your own message for any occasion.",
    tags: ["greeting card", "animal", "cute"],
  },
  {
    id: 7,
    name: "Pizza Raccoon Greeting Card",
    price: 7,
    category: "Greeting Card",
    image: "/pizza-raccoon.png",
    shortDesc: "Chibi raccoon munching a pizza slice",
    fullDesc:
      "A rosy-cheeked raccoon happily clutching a pepperoni slice, drawn in punchy ink and marker on heavyweight card stock. Blank on the inside, leaving plenty of room for your own note, joke, or birthday wish.",
    tags: ["greeting card", "animal", "cute"],
  },
  {
    id: 8,
    name: "Penguin Greeting Card",
    price: 7,
    category: "Greeting Card",
    image: "/penguin.png",
    shortDesc: "Cozy penguin in a bear hat",
    fullDesc:
      "A bundled-up penguin peeking out from a fuzzy brown bear hat, hand-drawn with crisp outlines and warm markers on heavyweight card stock. Left fully blank inside so you can make it say exactly what you want.",
    tags: ["greeting card", "animal", "cute"],
  },
  {
    id: 9,
    name: "Water Lily Greeting Card",
    price: 7,
    category: "Greeting Card",
    image: "/water-lily.png",
    shortDesc: "Vivid pink water lilies on a pond",
    fullDesc:
      "Two blooming pink water lilies floating on lush green pads, rendered in bold ink and layered markers on heavyweight card stock. Completely blank inside, perfect for a personal message on any occasion.",
    tags: ["greeting card", "floral", "nature"],
  },
  {
    id: 10,
    name: "Grogu Greeting Card",
    price: 7,
    category: "Greeting Card",
    image: "/grogu.png",
    shortDesc: "Grogu in his floating pod",
    fullDesc:
      "The galaxy's most beloved little green friend, tucked into his hovering pod and hand-drawn with detailed ink linework and markers on heavyweight card stock. The inside is entirely blank, fully customizable for whatever message you'd like to send.",
    tags: ["greeting card", "Star Wars", "pop culture"],
  },
];

// ─── BLOG POSTS ──────────────────────────────────────────────────────────────

const blogPosts = [
  {
    id: 1,
    title: "Reflecting on the ACSL Finals",
    date: "Spring 2025",
    category: "Competition",
    preview:
      "I scored 39 out of 40 at the ACSL Finals this past spring — here's what I took away from it.",
    body: "The ACSL Finals happened this past spring and I decided to enter. It's a national CS competition. I scored 39 out of 40, which I am very proud of.\n\nThere are two sections. Programming problems first, and those weren't bad at all. Then 20 short-answer logic and theory questions, which were much harder. No half credit, either you know it or you don't. I got 19 right and missed one. That one wrong answer was more useful to think about than the 19 I got right, because I didn't check my work carefully enough on that problem.\n\nAfter the competition, I noticed I was actually checking my logic more carefully when I worked on my own coding projects. The habit just kind of showed up. Going back over a condition before assuming it's right, things like that. I'm sure I picked it up from sitting in that room watching my score and not wanting to drop another point.",
  },
];

// ─── TYPES ───────────────────────────────────────────────────────────────────

type Product = (typeof products)[0];
type BlogPost = (typeof blogPosts)[0];
type Page =
  | { name: "landing" }
  | { name: "shop" }
  | { name: "projects" }
  | { name: "blog" }
  | { name: "post"; post: BlogPost }
  | { name: "product"; product: Product };

// ─── ICONS ───────────────────────────────────────────────────────────────────

const svgBase = (size: number) => ({
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

const ArrowUpRight = ({ size = 16 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ArrowLeft = ({ size = 18 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const MenuIcon = ({ size = 22 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <line x1="3" y1="8" x2="21" y2="8" />
    <line x1="3" y1="16" x2="21" y2="16" />
  </svg>
);

const XIcon = ({ size = 22 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const ScanIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const BarsIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <line x1="6" y1="20" x2="6" y2="13" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="18" y1="20" x2="18" y2="9" />
  </svg>
);

const LeafIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <path d="M11 20A7 7 0 0 1 4 13C4 7 9 3 20 4c0 11-5 16-9 16Z" />
    <path d="M5 21c3-6 7-8 12-9" />
  </svg>
);

const CarIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <path d="M5 13l1.6-4.6A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13" />
    <path d="M3 13h18v4a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1H6.5v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
    <circle cx="7.5" cy="15.5" r="0.6" />
    <circle cx="16.5" cy="15.5" r="0.6" />
  </svg>
);

const MapPinIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...svgBase(size)}>
    <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z" />
    <circle cx="12" cy="11" r="2" />
  </svg>
);


// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useReveal<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -8;
    const ry = (px - 0.5) * 10;
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
  };
  return { ref, onMouseMove: onMove, onMouseLeave: onLeave };
}

// ─── REUSABLE PIECES ─────────────────────────────────────────────────────────

function Marquee({ items }: { items: string[] }) {
  const repeated = Array.from({ length: 4 }).flatMap(() => items);
  return (
    <div className="marquee">
      <div className="marquee-track">
        {repeated.map((it, i) => (
          <span key={i} className="marquee-item">
            {it}
            <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Reveal({ children, delay = 0, as: As = "div" }: { children: ReactNode; delay?: number; as?: React.ElementType }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <As ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </As>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function Nav({
  page,
  navigate,
  menuOpen,
  setMenuOpen,
}: {
  page: Page;
  navigate: (p: Page) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  const links: { label: string; page: Page }[] = [
    { label: "Index", page: { name: "landing" } },
    { label: "Shop", page: { name: "shop" } },
    { label: "Projects", page: { name: "projects" } },
    { label: "Blog", page: { name: "blog" } },
  ];

  return (
    <nav className="nav">
      <div className="nav-inner">
        <button
          onClick={() => { navigate({ name: "landing" }); setMenuOpen(false); }}
          className="nav-logo"
        >
          <img src="/logo.png" alt="Vidhaan’s Masterpieces logo" className="logo-mark" />
          <span className="logo-text">vidhaan's<em>masterpieces</em></span>
        </button>

        <div className="nav-links">
          {links.map((link, i) => (
            <button
              key={link.label}
              onClick={() => navigate(link.page)}
              className={`nav-link ${page.name === link.page.name ? "active" : ""}`}
            >
              <span className="nav-link-num">0{i + 1}</span>
              {link.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="nav-burger"
            aria-label="Menu"
          >
            {menuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="nav-mobile">
          {links.map((link, i) => (
            <button
              key={link.label}
              onClick={() => { navigate(link.page); setMenuOpen(false); }}
              className={`nav-mobile-link ${page.name === link.page.name ? "active" : ""}`}
            >
              <span className="nav-mobile-num">0{i + 1}</span>
              {link.label}
              <ArrowUpRight size={18} />
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── PRODUCT CARD ────────────────────────────────────────────────────────────

function ProductCard({
  product,
  onClick,
  index,
}: {
  product: Product;
  onClick: () => void;
  index: number;
}) {
  const tilt = useTilt();
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <div ref={revealRef} className="card-wrap reveal" onClick={onClick}>
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        className="card"
      >
        <div className="card-img-wrap">
          <img src={product.image} alt={product.name} className="card-img" loading="lazy" />
          <div className="card-shine" />
          <span className="card-cat">{product.category}</span>
          <span className="card-num">№ {String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="card-meta">
          <h3 className="card-name">{product.name}</h3>
          <div className="card-row">
            <span className="card-price">${product.price}.00</span>
            <span className="card-cta">
              View <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── BLOG CARD ───────────────────────────────────────────────────────────────

function BlogCard({
  post,
  onClick,
  index,
}: {
  post: BlogPost;
  onClick: () => void;
  index: number;
}) {
  const tilt = useTilt();
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <div ref={revealRef} className="card-wrap reveal" onClick={onClick}>
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        className="card"
      >
        <div className="card-img-wrap">
          <img src="/acsl-logo.png" alt={post.title} className="card-img blog-card-img" loading="lazy" />
          <div className="card-shine" />
          <span className="card-cat">{post.category}</span>
          <span className="card-num">№ {String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="card-meta">
          <h3 className="card-name">{post.title}</h3>
          <div className="card-row">
            <span className="card-price">{post.date}</span>
            <span className="card-cta">
              Read <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LANDING ─────────────────────────────────────────────────────────────────

function LandingPage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grain" />
        <div className="hero-meta">
          <span>EST. 2024</span>
          <span className="dot">/</span>
          <span>VIDHAAN.INFO</span>
          <span className="dot">/</span>
          <span>EDITION 002</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-line">vidhaan's</span>
          <span className="hero-line hero-line-2">
            master<em>pieces</em>
          </span>
        </h1>

        <div className="hero-bottom">
          <div className="hero-tag">
            <span className="hero-tag-num">/01</span>
            <p>
              Original drawings, watercolor paintings &amp; hand-illustrated greeting cards. Every piece made with care
              by an 11-year-old artist.
            </p>
          </div>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate({ name: "shop" })}>
              <span>Shop the collection</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee items={["HANDCRAFTED", "ORIGINAL ART", "WATERCOLOR", "DRAWING", "GREETING CARDS", "SINCE 2026"]} />

      {/* FEATURED EDITORIAL */}
      <section className="section">
        <div className="section-head">
          <div>
            <Eyebrow>/ 02 Featured</Eyebrow>
            <h2 className="section-title">Latest works,<br /><em>fresh from the studio.</em></h2>
          </div>
          <Reveal>
            <button className="btn-ghost" onClick={() => navigate({ name: "shop" })}>
              All works <ArrowRight size={14} />
            </button>
          </Reveal>
        </div>

        <div className="editorial">
          {products.slice(0, 3).map((p, i) => (
            <EditorialItem
              key={p.id}
              product={p}
              index={i}
              onClick={() => navigate({ name: "product", product: p })}
            />
          ))}
        </div>
      </section>

      {/* BLOG TEASER */}
      <section className="section">
        <div className="section-head">
          <div>
            <Eyebrow>/ 03 Writing</Eyebrow>
            <h2 className="section-title">From the<br /><em>journal.</em></h2>
          </div>
          <Reveal>
            <button className="btn-ghost" onClick={() => navigate({ name: "blog" })}>
              All posts <ArrowRight size={14} />
            </button>
          </Reveal>
        </div>

        <div className="journal-list">
          {blogPosts.map((post, i) => (
            <Reveal key={post.id}>
              <button
                className="journal-row"
                style={{ width: "100%", background: "none", textAlign: "left" }}
                onClick={() => navigate({ name: "post", post })}
              >
                <span className="journal-num">0{i + 1}</span>
                <div className="journal-content">
                  <h3 className="journal-title">{post.title}</h3>
                  <p className="journal-preview">{post.preview}</p>
                </div>
                <div className="journal-meta">
                  <span>{post.date}</span>
                  <span className="journal-arrow">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer navigate={navigate} />
    </>
  );
}

// ─── EDITORIAL ITEM (alternating magazine layout) ────────────────────────────

function EditorialItem({
  product,
  index,
  onClick,
}: {
  product: Product;
  index: number;
  onClick: () => void;
}) {
  const tilt = useTilt();
  const reverse = index % 2 === 1;
  return (
    <Reveal>
      <div className={`editorial-row ${reverse ? "reverse" : ""}`} onClick={onClick}>
        <div className="editorial-img-col">
          <div
            ref={tilt.ref}
            onMouseMove={tilt.onMouseMove}
            onMouseLeave={tilt.onMouseLeave}
            className="editorial-img-frame"
          >
            <img src={product.image} alt={product.name} loading="lazy" />
            <span className="editorial-num">№ {String(index + 1).padStart(2, "0")}</span>
          </div>
        </div>
        <div className="editorial-text-col">
          <Eyebrow>{product.category}</Eyebrow>
          <h3 className="editorial-title">{product.name}</h3>
          <p className="editorial-desc">{product.fullDesc}</p>
          <div className="editorial-row-bottom">
            <span className="editorial-price">${product.price}.00</span>
            <span className="editorial-cta">
              View piece <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ─── SHOP PAGE ───────────────────────────────────────────────────────────────

function ShopPage({ navigate }: { navigate: (p: Page) => void }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <section className="page-head">
        <div className="hero-grain" />
        <Eyebrow>/ Shop Vol. 01</Eyebrow>
        <h1 className="page-title">
          The <em>collection.</em>
        </h1>
        <p className="page-sub">
          Original works · No prints, no reprints · Each one one-of-a-kind.
        </p>

        <div className="filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`filter ${filter === cat ? "active" : ""}`}
            >
              {cat}
              {filter === cat && <span className="filter-mark"></span>}
            </button>
          ))}
        </div>
      </section>

      <section className="section section-grid">
        <div className="grid">
          {filtered.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i}
              onClick={() => navigate({ name: "product", product: p })}
            />
          ))}
        </div>
      </section>

      <Marquee items={["EVERY PIECE ORIGINAL", "HAND MADE", "ONE OF ONE", "NO REPRINTS"]} />

      <Footer navigate={navigate} />
    </>
  );
}

// ─── PROJECTS PAGE ───────────────────────────────────────────────────────────

const repolensStack = ["Next.js", "TypeScript", "Tailwind", "Free AI", "GitHub API"];
const algoflowStack = ["React", "Vite", "Tailwind", "Algorithms", "Vercel"];
const happybellyStack = ["Next.js", "TypeScript", "Tailwind", "Groq API", "Llama 3", "Vercel"];
const basisridesStack = ["React Native", "Expo", "TypeScript", "Supabase", "Maps"];

// Macro rows for the HappyBelly preview — mirrors the real app's protein/carb/fat colors.
const happybellyMacros = [
  { label: "Protein", val: "138 / 165 g", pct: 84, color: "#fb7185" },
  { label: "Carbs", val: "196 / 240 g", pct: 82, color: "#38bdf8" },
  { label: "Fats", val: "58 / 73 g", pct: 79, color: "#a78bfa" },
];

// A mid-sort snapshot for the AlgoFlow preview bars. `state` mirrors the real
// visualizer palette: comparing (bright accent), sorted (deep accent), idle.
const algoflowBars: { h: number; state?: "cmp" | "done" }[] = [
  { h: 34, state: "done" },
  { h: 48, state: "done" },
  { h: 62, state: "done" },
  { h: 90, state: "cmp" },
  { h: 44 },
  { h: 72, state: "cmp" },
  { h: 30 },
  { h: 84 },
  { h: 52 },
  { h: 66 },
  { h: 38 },
  { h: 58 },
];

function ProjectsPage({ navigate }: { navigate: (p: Page) => void }) {
  const tilt = useTilt();
  const tiltAlgo = useTilt();
  const tiltHappy = useTilt();
  const tiltBasis = useTilt();

  return (
    <>
      <section className="page-head">
        <div className="hero-grain" />
        <Eyebrow>/ Projects Vol. 01</Eyebrow>
        <h1 className="page-title">
          Things I've <em>built.</em>
        </h1>
        <a
          href="https://github.com/realvidhaan"
          target="_blank"
          rel="noopener noreferrer"
          className="page-github-link"
        >
          <GithubIcon size={14} /> github.com/realvidhaan
        </a>
      </section>

      <section className="section section-grid">
        <Reveal>
          <article className="project-feature">
            {/* ── Left: live demo mockup ── */}
            <div className="project-showcase">
              <div
                ref={tiltBasis.ref}
                onMouseMove={tiltBasis.onMouseMove}
                onMouseLeave={tiltBasis.onMouseLeave}
                className="browser-frame"
              >
                <div className="browser-bar">
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-url">
                    <CarIcon size={11} /> basisrides.app
                  </span>
                </div>
                <div className="browser-body">
                  <span className="rl-badge">
                    <CarIcon size={11} /> Schedules, swaps & live trips
                  </span>
                  <h3 className="rl-headline">
                    Share the school run
                    <br />
                    <span className="rl-gradient">one tap away</span>
                  </h3>
                  <div className="br-trip">
                    <div className="br-trip-head">
                      <span className="br-avatar">M</span>
                      <div className="br-trip-who">
                        <span className="br-trip-name">Maya's carpool</span>
                        <span className="br-trip-sub">4 riders · Tue AM</span>
                      </div>
                      <span className="br-eta">8 min</span>
                    </div>
                    <div className="br-route">
                      <span className="br-route-dot" />
                      <span className="br-route-line">
                        <span className="br-route-car">
                          <CarIcon size={11} />
                        </span>
                      </span>
                      <span className="br-route-pin">
                        <MapPinIcon size={13} />
                      </span>
                    </div>
                    <div className="br-route-labels">
                      <span>Oak St</span>
                      <span>BASIS</span>
                    </div>
                  </div>
                  <div className="br-swaps">
                    <span className="br-swap-pill">↺ Swap requested</span>
                    <span className="br-swap-pill br-swap-pill-accent">Accept</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Right: project detail ── */}
            <div className="project-detail">
              <Eyebrow>Mobile · Carpooling App</Eyebrow>
              <h2 className="project-title">
                Basis<em>Rides</em>
              </h2>
              <p className="project-desc">
                A carpooling app that takes the chaos out of the school run.
                Families set a weekly driving schedule, swap pickups when
                something comes up, and follow each trip live on the map so
                everyone knows when their kid is on the way. Coming to the App
                Store soon.
              </p>
              <div className="project-tags">
                {basisridesStack.map((t) => (
                  <span key={t} className="tag">/ {t}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  className="btn-primary"
                  href="https://basisrides.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Try the live demo</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  className="btn-ghost"
                  href="https://github.com/realvidhaan/basisrides"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon size={16} /> View source
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article className="project-feature">
            {/* ── Left: live demo mockup ── */}
            <div className="project-showcase">
              <div
                ref={tiltHappy.ref}
                onMouseMove={tiltHappy.onMouseMove}
                onMouseLeave={tiltHappy.onMouseLeave}
                className="browser-frame"
              >
                <div className="browser-bar">
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-url">
                    <LeafIcon size={11} /> happybelly.app
                  </span>
                </div>
                <div className="browser-body">
                  <span className="rl-badge">
                    <LeafIcon size={11} /> Log a meal in plain English or a photo
                  </span>
                  <h3 className="rl-headline">
                    Track macros,
                    <br />
                    <span className="rl-gradient">gamified</span>
                  </h3>
                  <div className="hb-stats">
                    <div className="hb-ring">
                      <div className="hb-ring-inner">
                        <span className="hb-ring-val">1,840</span>
                        <span className="hb-ring-target">/ 2,200 kcal</span>
                      </div>
                    </div>
                    <div className="hb-macros">
                      {happybellyMacros.map((m) => (
                        <div className="hb-macro" key={m.label}>
                          <div className="hb-macro-top">
                            <span>{m.label}</span>
                            <span>{m.val}</span>
                          </div>
                          <div className="hb-macro-track">
                            <span
                              className="hb-macro-fill"
                              style={{ width: `${m.pct}%`, background: m.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="hb-xp">
                    <span className="hb-xp-badge">★ LV 3</span>
                    <span className="hb-xp-track">
                      <span className="hb-xp-fill" />
                    </span>
                    <span className="hb-xp-num">142 XP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Right: project detail ── */}
            <div className="project-detail">
              <Eyebrow>Health · AI Tool</Eyebrow>
              <h2 className="project-title">
                HappyBelly <em>AI</em>
              </h2>
              <p className="project-desc">
                A gamified, AI-first calorie and macronutrient tracking web
                application. Ditch tedious database logging—HappyBelly parses
                meals from plain English phrases and computer vision photo
                uploads, utilizing Llama models running on ultra-fast Groq chips
                with a self-correcting feedback loop.
              </p>
              <div className="project-tags">
                {happybellyStack.map((t) => (
                  <span key={t} className="tag">/ {t}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  className="btn-primary"
                  href={HAPPYBELLY_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Try the live demo</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  className="btn-ghost"
                  href={HAPPYBELLY_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon size={16} /> View source
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article className="project-feature">
            {/* ── Left: live demo mockup ── */}
            <div className="project-showcase">
              <div
                ref={tiltAlgo.ref}
                onMouseMove={tiltAlgo.onMouseMove}
                onMouseLeave={tiltAlgo.onMouseLeave}
                className="browser-frame"
              >
                <div className="browser-bar">
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-url">
                    <BarsIcon size={11} /> algoflow.app
                  </span>
                </div>
                <div className="browser-body">
                  <span className="rl-badge">
                    <BarsIcon size={11} /> Watch any algorithm run, step by step
                  </span>
                  <h3 className="rl-headline">
                    Sorting, visualized
                    <br />
                    <span className="rl-gradient">one frame at a time</span>
                  </h3>
                  <div className="af-bars">
                    {algoflowBars.map((bar, i) => (
                      <span
                        key={i}
                        className={`af-bar${bar.state ? ` af-bar-${bar.state}` : ""}`}
                        style={{ height: `${bar.h}%` }}
                      />
                    ))}
                  </div>
                  <div className="af-controls">
                    <span className="af-play">▶</span>
                    <span className="af-track">
                      <span className="af-progress" />
                    </span>
                    <span className="af-step">Step 18 / 31</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Right: project detail ── */}
            <div className="project-detail">
              <Eyebrow>AI · Algorithm Visualizer</Eyebrow>
              <h2 className="project-title">
                Algo<em>Flow</em>
              </h2>
              <p className="project-desc">
                An interactive algorithm visualizer and builder. Create, test,
                and optimize algorithmic workflows with real-time visual
                debugging, data structure tracking, and AI-powered optimization
                insights.
              </p>
              <div className="project-tags">
                {algoflowStack.map((t) => (
                  <span key={t} className="tag">/ {t}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  className="btn-primary"
                  href={ALGOFLOW_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Try the live demo</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  className="btn-ghost"
                  href={ALGOFLOW_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon size={16} /> View source
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article className="project-feature">
            {/* ── Left: live demo mockup ── */}
            <div className="project-showcase">
              <div
                ref={tilt.ref}
                onMouseMove={tilt.onMouseMove}
                onMouseLeave={tilt.onMouseLeave}
                className="browser-frame"
              >
                <div className="browser-bar">
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-url">
                    <ScanIcon size={11} /> repolens.app
                  </span>
                </div>
                <div className="browser-body">
                  <span className="rl-badge">
                    <ScanIcon size={11} /> Understand any codebase in 60s
                  </span>
                  <h3 className="rl-headline">
                    See any GitHub repo
                    <br />
                    <span className="rl-gradient">through a clear lens</span>
                  </h3>
                  <div className="rl-search">
                    <ScanIcon size={13} />
                    <span className="rl-search-text">vercel/next.js</span>
                    <span className="rl-search-btn">Analyze</span>
                  </div>
                  <div className="rl-tiles">
                    <div className="rl-tile rl-tile-wide">
                      <span className="rl-tile-dot" />
                      <span className="rl-tile-dot" />
                      <span className="rl-tile-dot" />
                    </div>
                    <div className="rl-tile rl-tile-tall" />
                    <div className="rl-tile" />
                  </div>
                </div>
              </div>
            </div>

            {/* ── Right: project detail ── */}
            <div className="project-detail">
              <Eyebrow>AI · Developer Tool</Eyebrow>
              <h2 className="project-title">
                Repo<em>Lens</em>
              </h2>
              <p className="project-desc">
                A visual GitHub repository analyzer. Paste any public repo and
                get an instant architecture briefing, a live language
                breakdown, and a chat that actually knows the code. Powered by
                free AI with no API keys required.
              </p>
              <div className="project-tags">
                {repolensStack.map((t) => (
                  <span key={t} className="tag">/ {t}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  className="btn-primary"
                  href={REPOLENS_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Try the live demo</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  className="btn-ghost"
                  href={REPOLENS_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon size={16} /> View source
                </a>
              </div>
            </div>
          </article>
        </Reveal>

      </section>

      <Marquee items={["DESIGNED & BUILT", "AI POWERED", "SHIPPED WITH CARE", "MORE SOON"]} />

      <Footer navigate={navigate} />
    </>
  );
}

// ─── BLOG PAGE ───────────────────────────────────────────────────────────────

function BlogPage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <>
      <section className="page-head">
        <div className="hero-grain" />
        <Eyebrow>/ Blog Vol. 01</Eyebrow>
        <h1 className="page-title">
          Things I've <em>written.</em>
        </h1>
        <p className="page-sub">Competitions · Reflections · Projects</p>
      </section>

      <section className="section section-grid">
        <div className="grid">
          {blogPosts.map((post, i) => (
            <BlogCard
              key={post.id}
              post={post}
              index={i}
              onClick={() => navigate({ name: "post", post })}
            />
          ))}
        </div>
      </section>

      <Marquee items={["WRITTEN BY HAND", "COMPETITIONS", "PROJECTS", "REFLECTIONS", "THOUGHTS"]} />

      <Footer navigate={navigate} />
    </>
  );
}

// ─── BLOG POST PAGE ──────────────────────────────────────────────────────────

function renderPostBody(text: string) {
  const SCORE = "39 out of 40";
  const ACSL = "ACSL Finals";
  return text.split("\n\n").map((para, i) => {
    // Split on both special tokens
    const parts: React.ReactNode[] = [];
    let remaining = para;
    let key = 0;

    while (remaining.length > 0) {
      const scoreIdx = remaining.indexOf(SCORE);
      const acslIdx = remaining.indexOf(ACSL);

      // Find the earliest match
      const firstIdx =
        scoreIdx === -1 ? acslIdx :
        acslIdx === -1 ? scoreIdx :
        Math.min(scoreIdx, acslIdx);

      if (firstIdx === -1) {
        parts.push(remaining);
        break;
      }

      // Push text before match
      if (firstIdx > 0) parts.push(remaining.slice(0, firstIdx));

      if (firstIdx === scoreIdx) {
        parts.push(<span key={key++} className="score-badge">{SCORE}</span>);
        remaining = remaining.slice(firstIdx + SCORE.length);
      } else {
        parts.push(
          <a key={key++} href="https://www.acsl.org" target="_blank" rel="noopener noreferrer" className="post-link">
            {ACSL}
          </a>
        );
        remaining = remaining.slice(firstIdx + ACSL.length);
      }
    }

    return <p key={i}>{parts}</p>;
  });
}

function BlogPostPage({
  post,
  navigate,
}: {
  post: BlogPost;
  navigate: (p: Page) => void;
}) {
  return (
    <>
      <div className="post">
        <button className="back-link" onClick={() => navigate({ name: "blog" })}>
          <ArrowLeft size={16} /> Back to blog
        </button>
        <div className="post-meta">
          <span>{post.date}</span>
          <span className="dot">/</span>
          <span>{post.category}</span>
        </div>
        <h1 className="post-title">{post.title}</h1>
        <div className="post-divider" />
        <div className="post-body">{renderPostBody(post.body)}</div>
        <div className="post-cta">
          <p className="post-cta-text">Thanks for reading.</p>
          <button className="btn-ghost" onClick={() => navigate({ name: "blog" })}>
            <ArrowLeft size={16} /> All posts
          </button>
        </div>
      </div>
      <Footer navigate={navigate} />
    </>
  );
}

// ─── PRODUCT DETAIL ──────────────────────────────────────────────────────────

function ProductDetailPage({ product, navigate }: { product: Product; navigate: (p: Page) => void }) {
  const tilt = useTilt();

  return (
    <>
      <section className="product-detail">
        <button className="back-link" onClick={() => navigate({ name: "shop" })}>
          <ArrowLeft size={16} /> Back to collection
        </button>

        <div className="product-grid">
          <div
            ref={tilt.ref}
            onMouseMove={tilt.onMouseMove}
            onMouseLeave={tilt.onMouseLeave}
            className="product-img-frame"
          >
            <img src={product.image} alt={product.name} />
            <span className="product-img-num">№ {String(product.id).padStart(2, "0")}</span>
          </div>

          <div className="product-info">
            <Eyebrow>{product.category}</Eyebrow>
            <h1 className="product-title">{product.name}</h1>
            <div className="product-divider" />
            <p className="product-price">${product.price}.00</p>
            <p className="product-desc">{product.fullDesc}</p>

            <div className="product-tags">
              {product.tags.map((t) => (
                <span key={t} className="tag">/ {t}</span>
              ))}
            </div>



            <a
              href={`https://venmo.com/Minu-Agarwal?txn=pay&note=${encodeURIComponent(product.name)}&amount=${product.price}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                width: "100%",
                padding: "18px 32px",
                background: "#3D95CE",
                color: "#fff",
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                fontSize: "16px",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                textDecoration: "none",
                boxShadow: "0 4px 16px rgba(61,149,206,0.45)",
                transition: "all 0.2s ease",
                marginTop: "12px",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#2d7ab0";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 24px rgba(61,149,206,0.55)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#3D95CE";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 16px rgba(61,149,206,0.45)";
              }}
            >
              {/* Venmo logo mark */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="24" height="24" rx="4" fill="white" fillOpacity="0.2"/>
                <path d="M19.5 3C20.3 4.6 20.7 6.3 20.7 8.5C20.7 14.6 15.7 22.3 11.8 22.3C8.1 22.3 7.4 17.8 5.9 13C5.2 10.9 4.4 8.6 3 8.6L4.7 7.2C7 7.2 9 9.9 9.9 12.6C10.5 14.5 11 17.3 12.3 17.3C14.3 17.3 17.3 11.8 17.3 7.9C17.3 5.9 16.7 4.5 15.8 3.5L19.5 3Z" fill="white"/>
              </svg>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, color: "#fff", letterSpacing: "0.01em" }}>
                Pay ${product.price}.00 with Venmo
              </span>
            </a>

            <p className="product-note">Free shipping · Pay securely via Venmo · Made with care</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <Eyebrow>/ More works</Eyebrow>
            <h2 className="section-title">You might also like.</h2>
          </div>
        </div>
        <div className="grid">
          {products.filter((p) => p.id !== product.id).slice(0, 3).map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i}
              onClick={() => navigate({ name: "product", product: p })}
            />
          ))}
        </div>
      </section>

      <Footer navigate={navigate} />
    </>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2 className="footer-big">
          Made by <em>hand,</em><br />
          made with <em>love.</em>
        </h2>
        <button className="btn-primary" onClick={() => navigate({ name: "shop" })}>
          <span>Shop the collection</span>
          <ArrowUpRight size={16} />
        </button>
      </div>
      <div className="footer-bottom">
        <span>© 2026 vidhaan.info</span>
        <span>Edition 002</span>
        <span>All works original</span>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>({ name: "landing" });
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (p: Page) => {
    setPage(p);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Re-mount key to trigger page-enter animation
  const pageKey = `${page.name}-${
    page.name === "product" ? page.product.id : ""
  }`;

  return (
    <div className="app">
      <Nav page={page} navigate={navigate} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main key={pageKey} className="page-enter">
        {page.name === "landing" && <LandingPage navigate={navigate} />}
        {page.name === "shop" && <ShopPage navigate={navigate} />}
        {page.name === "projects" && <ProjectsPage navigate={navigate} />}
        {page.name === "blog" && <BlogPage navigate={navigate} />}
        {page.name === "post" && <BlogPostPage post={page.post} navigate={navigate} />}
        {page.name === "product" && <ProductDetailPage product={page.product} navigate={navigate} />}
      </main>
    </div>
  );
}
