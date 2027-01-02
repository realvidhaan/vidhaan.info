import { useEffect, useRef, useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

type Product = {
  id: number;
  name: string;
  price: number | null; // null shows "Price coming soon" and hides the Venmo button
  category: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  tags: string[];
};

// Newest first: the first five that aren't greeting cards appear in "Latest works".
const products: Product[] = [
  {
    id: 12,
    name: "Halloween Bobcat",
    price: 20,
    category: "Drawing",
    image: "/halloween-bobcat.jpg",
    shortDesc: "A grinning bobcat with jack-o'-lanterns and a haunted house",
    fullDesc:
      "A bobcat in a paw-print shirt shows off a dripping BASIS sign on Halloween, with jack-o'-lanterns at its feet, bats in the air, and a witch flying past the moon.",
    tags: ["Halloween", "animal", "color"],
  },
  {
    id: 11,
    name: "The Shelf",
    price: 15,
    category: "Drawing",
    image: "/shelf.jpg",
    shortDesc: "Black and white drawing of a shelf full of collectibles",
    fullDesc:
      "A black and white drawing of a crowded shelf: Mario on a question block, a row of Pac-Man ghosts, a toy car, a mug, a tiny skeleton, and a big eight ball poster behind it all.",
    tags: ["still life", "video games", "black and white"],
  },
  {
    id: 15,
    name: "Hanging Fruit",
    price: 25,
    category: "Drawing",
    image: "/hanging-fruit.jpg",
    shortDesc: "Black and white drawing of fruit in a hanging tray",
    fullDesc:
      "Fruit piled in a hanging tray, with a cloth spilling over the side. Drawn in black and white, with deep shadows behind the bright fruit and folds.",
    tags: ["still life", "fruit", "black and white"],
  },
  {
    id: 14,
    name: "Face Studies",
    price: 12,
    category: "Sketch",
    image: "/face-studies.jpg",
    shortDesc: "Studies of an eye, a nose, an ear, and a mouth",
    fullDesc:
      "Four studies on one page: an eye, a nose, an ear, and a mouth, each drawn as if carved from a block of stone.",
    tags: ["study", "portrait", "black and white"],
  },
  {
    id: 13,
    name: "Pear on a Pillow",
    price: 20,
    category: "Sketch",
    image: "/pear-on-a-pillow.jpg",
    shortDesc: "Sketch of a pear on a pillow above draped cloth",
    fullDesc:
      "A pear resting on a pillow, on top of a stool covered in draped cloth, with soft shading in the folds.",
    tags: ["still life", "fabric", "black and white"],
  },
  {
    id: 1,
    name: "Intwined Sketch",
    price: 12,
    category: "Sketch",
    image: "/intwined.png",
    shortDesc: "Cool sketch of a woman twirling her hair",
    fullDesc:
      "A hand-drawn drawing using premium sketching pencils. Each line captures the movement of hair. Sketched on 140 lb cold-press drawing paper.",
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
      "Acrylic painting of a spaceship taking off. Made on premium canvas.",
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
    date: "Spring 2026",
    category: "Competition",
    preview:
      "I scored 39 out of 40 at the ACSL Finals this past spring — here's what I took away from it.",
    body: "The ACSL Finals happened this past spring and I decided to enter. It's a national CS competition. I scored 39 out of 40, which I am very proud of.\n\nThere are two sections. Programming problems first, and those weren't bad at all. Then 20 short-answer logic and theory questions, which were much harder. No half credit, either you know it or you don't. I got 19 right and missed one. That one wrong answer was more useful to think about than the 19 I got right, because I didn't check my work carefully enough on that problem.\n\nAfter the competition, I noticed I was actually checking my logic more carefully when I worked on my own coding projects. The habit just kind of showed up. Going back over a condition before assuming it's right, things like that. I'm sure I picked it up from sitting in that room watching my score and not wanting to drop another point.",
  },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────

const GITHUB_URL = "https://github.com/realvidhaan";
const CLAUDE_URL = "https://claude.ai/u/vtj";

type Project = {
  name: string;
  kind: string;
  summary: string; // one line under the title
  desc: string;
  stack: string[];
  image: string; // 1920x1200: real UI, cropped to one moment, on a painting
  alt: string;
  live?: string;
  video?: string; // Vimeo id; plays on the project page in place of the live demo link
  repo: string;
};

// The paintings behind the screenshots are public domain (CC0) from the Met Museum.
// Ridr: Sisley, Sahurs Meadows in Morning Sun (437683). HappyBelly: Kensett, A Foggy
// Sky (11308). AlgoFlow: Gifford, Isola Bella in Lago Maggiore (10945). RepoLens:
// Bierstadt, Sunrise on the Matterhorn (10158).
const projects: Project[] = [
  {
    name: "Ridr",
    kind: "Mobile carpooling app",
    summary: "A carpooling app for school families.",
    desc: "Ridr verifies every parent and student inside their own school's community, so rides only happen with people you already trust. Parents set the days they can drive, get matched with families on the same schedule, and follow each trip live. Fewer cars at pickup also means less gas burned. Coming to the App Store soon.",
    stack: ["React Native", "Expo", "TypeScript", "NativeWind", "Supabase"],
    image: "/projects/ridr.webp",
    alt: "Ridr on a phone: a month of matched carpools, and a live map of the car on its way",
    video: "1239374730",
    repo: "https://github.com/realvidhaan/ridr",
  },
  {
    name: "HappyBelly AI",
    kind: "AI health tool",
    summary: "A gamified, AI-first calorie and macronutrient tracking web application.",
    desc: "Ditch tedious database logging: HappyBelly parses meals from plain English phrases and computer vision photo uploads, utilizing Llama models running on ultra-fast Groq chips with a self-correcting feedback loop.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Groq API", "Llama 3", "Vercel"],
    image: "/projects/happybelly.webp",
    alt: "HappyBelly showing calories and macros for the day above a list of logged meals",
    live: "https://happybelly-ai.vercel.app/",
    repo: "https://github.com/realvidhaan/happybelly-ai",
  },
  {
    name: "AlgoFlow",
    kind: "AI algorithm visualizer",
    summary: "An interactive algorithm visualizer and builder.",
    desc: "Create, test, and optimize algorithmic workflows with real-time visual debugging, data structure tracking, and AI-powered optimization insights.",
    stack: ["React", "Vite", "Tailwind", "Algorithms", "Vercel"],
    image: "/projects/algoflow.webp",
    alt: "AlgoFlow partway through a quick sort, comparing 77 with the pivot 91",
    live: "https://algoflow-seven.vercel.app/",
    repo: "https://github.com/realvidhaan/algoflow",
  },
  {
    name: "RepoLens",
    kind: "AI developer tool",
    summary: "A visual GitHub repository analyzer.",
    desc: "Paste any public repo and get an instant architecture briefing, a live language breakdown, and a chat that actually knows the code. Powered by free AI with no API keys required.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Free AI", "GitHub API"],
    image: "/projects/repolens.webp",
    alt: "RepoLens summary of the React repository: stars, forks, issues and languages",
    live: "https://repolens-two.vercel.app",
    repo: "https://github.com/realvidhaan/repolens",
  },
];

// ─── TYPES ───────────────────────────────────────────────────────────────────

type BlogPost = (typeof blogPosts)[0];
type Page =
  | { name: "landing" }
  | { name: "shop" }
  | { name: "projects" }
  | { name: "project"; project: Project }
  | { name: "blog" }
  | { name: "post"; post: BlogPost }
  | { name: "product"; product: Product };
type Navigate = (p: Page) => void;

// ─── CURATION ────────────────────────────────────────────────────────────────

// Product ids in hanging order. Neighbours alternate between colourful and
// monochrome pieces. Anything not listed here is added to the end, so new
// products show up in the carousel automatically.
const carouselOrder = [12, 11, 4, 13, 6, 3, 15, 9, 2, 14, 8, 5, 10, 1, 7];

const carouselWorks: Product[] = [
  ...carouselOrder.flatMap((id) => products.filter((p) => p.id === id)),
  ...products.filter((p) => !carouselOrder.includes(p.id)),
];

// Real antique frames, cut out of the Met Museum's public-domain (CC0) photos.
// Each file is a 9-slice: 100px mitred corners plus sides that repeat seamlessly.
// Met object numbers: ebony 461304, leaf 459507, ripple 461744, scales 460359,
// gilt 461295, cassetta 460550.
const frameNames = ["ebony", "gilt", "leaf", "cassetta", "scales", "ripple"] as const;

// Product id → frame, chosen so carousel neighbours differ and busy pieces get
// calm frames. Products not listed here take the next frame in rotation.
// Greeting cards are never framed.
const frameFor: Record<number, (typeof frameNames)[number]> = {
  1: "ebony", 2: "gilt", 3: "leaf", 4: "cassetta", 5: "ripple",
  11: "gilt", 12: "ebony", 13: "scales", 14: "cassetta", 15: "ripple",
};

const priceLabel = (p: Product) => (p.price === null ? "price coming soon" : `$${p.price}`);
const isCard = (p: Product) => p.category === "Greeting Card";
const shortName = (p: Product) => p.name.replace(" Greeting Card", "");

// ─── HOOKS ───────────────────────────────────────────────────────────────────

const DRIFT_PX_PER_SECOND = 36;

// Slowly drifts a horizontally scrolling element whose content is rendered
// twice, wrapping at the halfway point. Stops while the visitor is hovering,
// focusing, dragging or scrolling it, and never starts under reduced motion.
function useDrift() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    let hovering = false;
    let resumeAt = 0;
    let drag: { x: number; left: number; moved: boolean } | null = null;

    const hold = (ms: number) => { resumeAt = performance.now() + ms; };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      const paused =
        hovering || drag || now < resumeAt || reduced.matches || el.contains(document.activeElement);
      if (paused) {
        pos = el.scrollLeft;
      } else {
        const first = el.children[0] as HTMLElement;
        const second = el.children[el.children.length / 2] as HTMLElement;
        const loop = second.offsetLeft - first.offsetLeft;
        pos += DRIFT_PX_PER_SECOND * dt;
        if (pos >= loop) pos -= loop;
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };

    const onEnter = (e: PointerEvent) => { if (e.pointerType === "mouse") hovering = true; };
    const onLeave = () => { hovering = false; };
    const onTouch = () => hold(2500);
    const onWheel = () => hold(1200);

    // Touch already scrolls natively, so only the mouse needs drag handling.
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: el.scrollLeft, moved: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) drag.moved = true;
      if (drag.moved) el.scrollLeft = drag.left - dx;
    };
    const onUp = () => {
      if (drag?.moved) {
        // Letting go of a drag should not also open the painting under the cursor.
        const swallow = (e: MouseEvent) => { e.stopPropagation(); e.preventDefault(); };
        window.addEventListener("click", swallow, { capture: true, once: true });
        setTimeout(() => window.removeEventListener("click", swallow, { capture: true }), 0);
      }
      drag = null;
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("touchstart", onTouch, { passive: true });
    el.addEventListener("touchmove", onTouch, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("touchmove", onTouch);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return ref;
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

const navLinks: { label: string; page: Page; owns: Page["name"][] }[] = [
  { label: "Vidhaan", page: { name: "landing" }, owns: ["landing"] },
  { label: "Shop", page: { name: "shop" }, owns: ["shop", "product"] },
  { label: "Projects", page: { name: "projects" }, owns: ["projects", "project"] },
  { label: "Blog", page: { name: "blog" }, owns: ["blog", "post"] },
];

function Nav({
  page,
  navigate,
  menuOpen,
  setMenuOpen,
}: {
  page: Page;
  navigate: Navigate;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  return (
    <nav className="nav" aria-label="Main">
      <div className="nav-row">
        {navLinks.map((link) => {
          const active = link.owns.includes(page.name);
          return (
            <button
              key={link.label}
              onClick={() => navigate(link.page)}
              className={`nav-cell ${active ? "active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              {link.label}
            </button>
          );
        })}
        <button
          className="nav-cell nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="nav-menu" id="mobile-menu">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => navigate(link.page)}
              className={`nav-menu-link ${link.owns.includes(page.name) ? "active" : ""}`}
            >
              {link.page.name === "landing" ? "Home" : link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── FRAMED PAINTING ─────────────────────────────────────────────────────────

function Framed({ product, alt = product.shortDesc }: { product: Product; alt?: string }) {
  const img = <img src={product.image} alt={alt} draggable={false} />;
  if (isCard(product)) return <span className="framed is-card">{img}</span>;
  const frame = frameFor[product.id] ?? frameNames[product.id % frameNames.length];
  return (
    <span className="framed" style={{ borderImageSource: `url(/frames/${frame}.webp)` }}>{img}</span>
  );
}

// ─── CAROUSEL ────────────────────────────────────────────────────────────────

function Carousel({ navigate }: { navigate: Navigate }) {
  const ref = useDrift();
  return (
    <div className="carousel" ref={ref} role="group" aria-label="Paintings and drawings">
      {[0, 1].flatMap((copy) =>
        carouselWorks.map((p) => (
          <button
            key={`${copy}-${p.id}`}
            className="carousel-item"
            onClick={() => navigate({ name: "product", product: p })}
            aria-label={p.name}
            aria-hidden={copy === 1 || undefined}
            tabIndex={copy === 1 ? -1 : undefined}
          >
            <Framed product={p} alt="" />
          </button>
        ))
      )}
    </div>
  );
}

// ─── WORK STRIP (one large piece, the rest as grey thumbnails) ───────────────

function WorkStrip({ works, navigate }: { works: Product[]; navigate: Navigate }) {
  const [active, setActive] = useState(0);
  return (
    <div className="strip">
      {works.map((p, i) => (
        <button
          key={p.id}
          className={`strip-item ${i === active ? "active" : ""}`}
          onPointerEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => navigate({ name: "product", product: p })}
        >
          <Framed product={p} />
          <span className="strip-caption">
            <span className="work-name">{p.name}</span>
            <span className="work-meta">{p.category}, {priceLabel(p)}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

// ─── RULED ROW OF THREE WORKS ────────────────────────────────────────────────

function RuledWorks({
  title,
  works,
  navigate,
}: {
  title: string;
  works: Product[];
  navigate: Navigate;
}) {
  return (
    <section className="ruled">
      <div className="ruled-head">
        <h2 className="section-title">{title}</h2>
        <button className="text-link" onClick={() => navigate({ name: "shop" })}>Visit shop</button>
      </div>
      <div className="ruled-grid">
        {works.map((p) => (
          <button
            key={p.id}
            className="ruled-cell"
            onClick={() => navigate({ name: "product", product: p })}
          >
            <span className="ruled-art"><Framed product={p} /></span>
            <span className="work-name">{shortName(p)}</span>
            <span className="work-meta">{p.category}, {priceLabel(p)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

// ─── LANDING ─────────────────────────────────────────────────────────────────

function LandingPage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <section className="hero">
        <Carousel navigate={navigate} />
        <p className="hero-intro">
          Original drawings, watercolor paintings, and hand-illustrated greeting cards.
        </p>
        <h1 className="wordmark wordmark-intro"><span>Vidhaan</span></h1>
      </section>

      <section className="works">
        <div className="section-head">
          <h2 className="section-title">Latest works</h2>
          <button className="text-link" onClick={() => navigate({ name: "shop" })}>View all works</button>
        </div>
        <WorkStrip works={products.filter((p) => !isCard(p)).slice(0, 5)} navigate={navigate} />
      </section>

      <section className="bleed" style={{ backgroundImage: "url(/water-lily.png)" }}>
        <p className="bleed-text">Made by hand,<br />made with love.</p>
      </section>

      <RuledWorks title="Greeting cards" works={products.filter(isCard).slice(0, 3)} navigate={navigate} />

      <section className="journal">
        <div className="section-head">
          <h2 className="section-title">From the journal</h2>
          <button className="text-link" onClick={() => navigate({ name: "blog" })}>All posts</button>
        </div>
        <PostList navigate={navigate} />
      </section>
    </>
  );
}

// ─── SHOP PAGE ───────────────────────────────────────────────────────────────

function ShopPage({ navigate }: { navigate: Navigate }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <header className="page-head">
        <h1 className="page-title">The collection</h1>
        <div className="filters" role="group" aria-label="Filter by type">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`filter ${filter === cat ? "active" : ""}`}
              aria-pressed={filter === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <section className="wall">
        {filtered.map((p) => (
          <button
            key={p.id}
            className="wall-item"
            onClick={() => navigate({ name: "product", product: p })}
          >
            <Framed product={p} />
            <span className="wall-caption">
              <span className="work-name">{shortName(p)}</span>
              <span className="work-meta">{p.category}, {priceLabel(p)}</span>
            </span>
          </button>
        ))}
      </section>
    </>
  );
}

// ─── PROJECTS PAGE ───────────────────────────────────────────────────────────

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function ClaudeMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    </svg>
  );
}

function ProjectCards({ items, navigate }: { items: Project[]; navigate: Navigate }) {
  return (
    <div className="project-cards">
      {items.map((p) => (
        <button
          key={p.name}
          className="project-card"
          onClick={() => navigate({ name: "project", project: p })}
        >
          <span className="project-cover">
            <img src={p.image} alt="" width={1920} height={1200} />
          </span>
          <span className="project-name">{p.name}</span>
          <span className="work-meta">{p.kind}</span>
        </button>
      ))}
    </div>
  );
}

function ProjectsPage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <header className="page-head projects-head">
        <h1 className="page-title">Things I've built</h1>
        <a className="page-sub github-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          <GitHubMark />
          GitHub
        </a>
      </header>
      <ProjectCards items={projects} navigate={navigate} />
    </>
  );
}

// ─── PROJECT DETAIL ──────────────────────────────────────────────────────────

// The liquid glass Play button from @crqch/liquid-glass-svelte. It is written in
// Svelte, so it is mounted into a React element, and only loaded on this page.
function PlayButton({ onPlay }: { onPlay: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const play = useRef(onPlay);
  useEffect(() => { play.current = onPlay; });

  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    let stop: (() => void) | undefined;
    let gone = false;
    import("./glass/mountPlayButton")
      .then(({ mountPlayButton }) => { if (!gone) stop = mountPlayButton(target, () => play.current()); })
      .catch(() => {}); // the picture and the "Watch the demo" button still play it
    return () => { gone = true; stop?.(); };
  }, []);

  return <div ref={ref} className="project-play" data-theme="dark" />;
}

function ProjectDetailPage({ project, navigate }: { project: Project; navigate: Navigate }) {
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const picture = <img className="project-picture" src={project.image} alt={project.alt} width={1920} height={1200} />;

  // Bring the player into view when it was started from the button above it.
  useEffect(() => {
    if (playing) stage.current?.scrollIntoView({ block: "center" });
  }, [playing]);

  return (
    <>
      <header className="page-head">
        <p className="crumbs">
          <button onClick={() => navigate({ name: "projects" })}>Projects</button> / <span>{project.name}</span>
        </p>
        <h1 className="page-title page-title-long">{project.name}</h1>
        <p className="page-sub">{project.summary}</p>
      </header>

      <div className="project-bar">
        <span>{project.kind}</span>
        <a href={project.repo} target="_blank" rel="noopener noreferrer">View source</a>
        {project.video ? (
          <button className="project-visit" onClick={() => setPlaying(true)}>Watch the demo</button>
        ) : (
          <a className="project-visit" href={project.live} target="_blank" rel="noopener noreferrer">
            Try the live demo
          </a>
        )}
      </div>

      <div className="project-stage" ref={stage}>
        {playing ? (
          <iframe
            src={`https://player.vimeo.com/video/${project.video}?autoplay=1&dnt=1`}
            title={`${project.name} demo video`}
            allow="autoplay; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : project.video ? (
          <div>
            <button className="project-poster" onClick={() => setPlaying(true)} aria-label={`Watch the ${project.name} demo`}>
              {picture}
            </button>
            <PlayButton onPlay={() => setPlaying(true)} />
          </div>
        ) : (
          <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`}>
            {picture}
          </a>
        )}
      </div>

      <section className="project-about">
        <h2 className="section-title">The project</h2>
        <div>
          <p className="project-desc">{project.desc}</p>
          <ul className="project-stack" aria-label="Built with">
            {project.stack.map((s) => <li className="chip" key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      <div className="section-head">
        <h2 className="section-title">Other projects</h2>
      </div>
      <ProjectCards items={projects.filter((p) => p !== project)} navigate={navigate} />
    </>
  );
}

// ─── BLOG PAGE ───────────────────────────────────────────────────────────────

function PostList({ navigate }: { navigate: Navigate }) {
  return (
    <div className="posts">
      {blogPosts.map((post) => (
        <button key={post.id} className="post-row" onClick={() => navigate({ name: "post", post })}>
          <span className="post-row-text">
            <span className="post-row-title">{post.title}</span>
            <span className="post-row-preview">{post.preview}</span>
            <span className="work-meta">{post.category}, {post.date}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

function BlogPage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <header className="page-head">
        <h1 className="page-title">Things I've written</h1>
        <p className="page-sub">Competitions, reflections, and projects.</p>
      </header>
      <PostList navigate={navigate} />
    </>
  );
}

// ─── BLOG POST PAGE ──────────────────────────────────────────────────────────

const SCORE = "39 out of 40";
const ACSL = "ACSL Finals";

function renderPostBody(text: string) {
  return text.split("\n\n").map((para, i) => (
    <p key={i}>
      {para.split(new RegExp(`(${SCORE}|${ACSL})`)).map((part, j) => {
        if (part === SCORE) return <mark key={j}>{part}</mark>;
        if (part === ACSL) {
          return (
            <a key={j} href="https://www.acsl.org" target="_blank" rel="noopener noreferrer">{part}</a>
          );
        }
        return part;
      })}
    </p>
  ));
}

function BlogPostPage({ post, navigate }: { post: BlogPost; navigate: Navigate }) {
  return (
    <article>
      <header className="page-head">
        <p className="crumbs">
          <button onClick={() => navigate({ name: "blog" })}>Blog</button> / <span>{post.title}</span>
        </p>
        <h1 className="page-title page-title-long">{post.title}</h1>
      </header>
      <div className="post-layout">
        <div>
          <span className="chip">{post.category}</span>
          <p className="work-meta">{post.date}</p>
        </div>
        <div className="post-body">
          {renderPostBody(post.body)}
          <p className="post-thanks">Thanks for reading.</p>
          <button className="text-link" onClick={() => navigate({ name: "blog" })}>All posts</button>
        </div>
      </div>
    </article>
  );
}

// ─── PRODUCT DETAIL ──────────────────────────────────────────────────────────

function ProductDetailPage({ product, navigate }: { product: Product; navigate: Navigate }) {
  // Prefer pieces of the same kind, then fill up with the rest.
  const others = products.filter((p) => p.id !== product.id);
  const related = [
    ...others.filter((p) => isCard(p) === isCard(product)),
    ...others.filter((p) => isCard(p) !== isCard(product)),
  ].slice(0, 3);

  return (
    <>
      <header className="page-head">
        <p className="crumbs">
          <button onClick={() => navigate({ name: "shop" })}>Shop</button> / <span>{product.name}</span>
        </p>
        <h1 className="page-title page-title-long">{product.name}</h1>
      </header>

      <section className="product">
        <div className="product-art">
          <Framed product={product} />
        </div>
        <div className="product-info">
          <span className="chip">{product.category}</span>
          <p className="product-desc">{product.fullDesc}</p>
          <p className="work-meta">Tagged {product.tags.join(", ")}</p>
          {product.price === null ? (
            <p className="product-soon">Price coming soon</p>
          ) : (
            <>
              <p className="product-price">${product.price}</p>
              <a
                className="venmo"
                href={`https://venmo.com/Minu-Agarwal?txn=pay&note=${encodeURIComponent(product.name)}&amount=${product.price}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pay ${product.price} with Venmo
              </a>
              <p className="work-meta">Free shipping. Pay securely via Venmo. Made with care.</p>
            </>
          )}
        </div>
      </section>

      <RuledWorks title="You might also like" works={related} navigate={navigate} />
    </>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

const CONTACT_EMAIL = "realvidhaan@gmail.com";

function Footer({ navigate }: { navigate: Navigate }) {
  return (
    <footer className="footer">
      <div className="footer-links">
        {navLinks.slice(1).map((link) => (
          <button key={link.label} onClick={() => navigate(link.page)}>{link.label}</button>
        ))}
      </div>
      <div className="footer-contact">
        <a className="footer-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <div className="footer-socials">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubMark />
          </a>
          <a href={CLAUDE_URL} target="_blank" rel="noopener noreferrer" aria-label="Claude">
            <ClaudeMark />
          </a>
        </div>
      </div>
      <p className="wordmark" aria-hidden="true"><span>Vidhaan</span></p>
      <div className="footer-end">
        <span>© 2026 vidhaan.info</span>
        <span>All works original</span>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>({ name: "landing" });
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate: Navigate = (p) => {
    setPage(p);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // Remount <main> per page so local state (filters, active work) starts fresh.
  const pageKey =
    page.name === "product" ? `product-${page.product.id}`
    : page.name === "project" ? `project-${page.project.name}`
    : page.name;

  return (
    <div className="app">
      <Nav page={page} navigate={navigate} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main key={pageKey}>
        {page.name === "landing" && <LandingPage navigate={navigate} />}
        {page.name === "shop" && <ShopPage navigate={navigate} />}
        {page.name === "projects" && <ProjectsPage navigate={navigate} />}
        {page.name === "project" && <ProjectDetailPage project={page.project} navigate={navigate} />}
        {page.name === "blog" && <BlogPage navigate={navigate} />}
        {page.name === "post" && <BlogPostPage post={page.post} navigate={navigate} />}
        {page.name === "product" && <ProductDetailPage product={page.product} navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
