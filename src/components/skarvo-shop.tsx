import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Search, ShoppingBag, Heart, Plus, Minus, Truck, Banknote, Globe, X, Menu, ChevronDown, Check, SlidersHorizontal, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { products, categories, type Product } from "@/lib/products";
import { checkoutUrl, deliveryCost, type BagItem } from "@/lib/bag";
import editorial from "@/assets/arouja-japan-editorial.jpg";

export function AroujaShop({ collection = false }: { collection?: boolean }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [variantId, setVariantId] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showAll, setShowAll] = useState(collection);

  function openProduct(product: Product) {
    setSelected(product);
    setVariantId(product.variants.find((v) => v.available)?.id ?? product.variants[0]?.id ?? 0);
    setQuantity(1);
  }
  function addToBag(product: Product, id: number, count = 1) {
    setBag((current) => {
      const existing = current.find((item) => item.variantId === id);
      return existing ? current.map((item) => item.variantId === id ? { ...item, quantity: item.quantity + count } : item) : [...current, { handle: product.handle, variantId: id, quantity: count }];
    });
    setSelected(null);
    setBagOpen(true);
  }
  function changeQuantity(id: number, delta: number) {
    setBag((current) => current.map((item) => item.variantId === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
  }
  function toggleFavorite(handle: string) {
    setFavorites((current) => current.includes(handle) ? current.filter((value) => value !== handle) : [...current, handle]);
  }
  function browse(value: string) {
    setCategory(value); setOnlyFavorites(false); setShowAll(true); setMenuOpen(false);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }
  const bagProducts = bag.flatMap((item) => {
    const product = products.find((p) => p.handle === item.handle);
    const variant = product?.variants.find((v) => v.id === item.variantId);
    return product && variant ? [{ ...item, product, variant }] : [];
  });
  const subtotal = bagProducts.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
  const itemCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const filtered = products.filter((p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()) && (!onlyFavorites || favorites.includes(p.handle))).sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : sort === "new" ? Number(b.isNew) - Number(a.isNew) : 0);
  const visible = showAll || category !== "All" || query || onlyFavorites ? filtered : filtered.slice(0, 4);
  const chosenVariant = selected?.variants.find((v) => v.id === variantId);
  const categoryTiles = [{ name: "Anime", label: "MAIN CHARACTER ENERGY", product: products.find((p) => p.handle === "berserk") }, { name: "Art & Patterns", label: "A LITTLE DIFFERENT", product: products.find((p) => p.handle === "dragon-scarf") }, { name: "Football", label: "WEAR YOUR ALLEGIANCE", product: products.find((p) => p.handle === "fc-barcelona-scarf") }, { name: "Beanies", label: "THE EVERYDAY ESSENTIAL", product: products.find((p) => p.handle === "beanies-g12") }];

  return <div className="skarvo-app">
    <div className="announcement"><span>MADE IN TUNISIA. WORN YOUR WAY.</span><span>FREE DELIVERY ON ORDERS 90 DT+ <ArrowUpRight size={13} /></span><span>CASH ON DELIVERY <Banknote size={14} /></span></div>
    <header className="site-header">
      <Button variant="ghost" size="icon" className="mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></Button>
      <Link to="/" className="wordmark" aria-label="AROUJA home">AROUJA<span>®</span><small className="wordmark-jp jp">アロウジャ</small></Link>
      <nav className="desktop-nav" aria-label="Main navigation"><Link to="/collections" className={collection ? "nav-active" : ""}>Shop all</Link><a href="#shop" onClick={() => { setSort("new"); setShowAll(true); }}>New arrivals <span className="nav-dot" /></a><a href="#styles">Collections <ChevronDown size={12} /></a><Button variant="ghost" onClick={() => setAboutOpen(true)}>Our story</Button></nav>
      <div className="header-actions"><span className="currency">TN / DT <ChevronDown size={11} /></span><Button variant="ghost" size="icon" aria-label="Search products" title="Search" onClick={() => setSearchOpen(true)}><Search /></Button><Button variant="ghost" size="icon" className="favorite-header" aria-label="View saved products" title="Saved products" onClick={() => { setOnlyFavorites(true); setShowAll(true); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}><Heart /></Button><Button variant="ghost" className="bag-button" aria-label={`Open shopping bag, ${itemCount} items`} onClick={() => setBagOpen(true)}><ShoppingBag /><span className="bag-label">Bag</span><span className="bag-count">{itemCount}</span></Button></div>
    </header>

    {!collection && <>
      <section className="editorial-hero">
        <img src={editorial} alt="Streetwear editorial featuring knitted AROUJA-inspired statement scarves" width={1536} height={1024} fetchPriority="high" />
        <div className="hero-shade" />
        <div className="hero-content"><div className="eyebrow"><span className="hero-dot" /> 新シーズン — THE NEW SEASON / 2026</div><h1>AROUJA.<br />WEAR YOUR<br /><span>WORLD.</span></h1><div className="hero-jp">世界を着る。</div><p>Not just a scarf. A little bit of you.<br />Statement knits, made in Tunisia.</p><Button variant="editorial" className="hero-cta" onClick={() => browse("All")}>Find your scarf <ArrowUpRight size={19} /></Button><div className="hero-footnote">DESIGNED TO STAND OUT. MADE TO STAY WARM.</div></div>
        <span className="sticker sticker-a jp">本気のぬくもり 🔥</span><span className="sticker sticker-b jp">主人公エネルギー ✦</span><span className="sticker sticker-c jp">チュニジア製 ★ 2026</span><div className="hero-side-label jp">世界を着る。チュニジア製。</div><div className="hero-pagination"><span>01</span><div /><span>02</span><span>03</span></div><span className="hero-season">AUTUMN / WINTER ’26</span>
      </section>
<div className="marquee" aria-hidden="true"><div>{Array.from({length:2}).flatMap((_,i)=>["アニメ魂 ✦","match day fit ★","冬を制する ☻","cash on delivery ✺","チュニジア製 ✦","ぬくぬく最高 ★"].map((t)=><span key={i+t} className="jp">{t}</span>))}</div></div><div className="marquee marquee-alt" aria-hidden="true"><div>{Array.from({length:2}).flatMap((_,i)=>["送料無料 90 DT+","28 デザイン","zero basic energy","世界を着る","drip but warm"].map((t)=><span key={i+t} className="jp">{t} ✺</span>))}</div></div>
      <div className="service-strip"><div><Truck /><span>Delivered to your door<small>8 DT delivery · Free from 90 DT</small></span></div><div><Banknote /><span>Pay when it arrives<small>Cash on delivery, no worries</small></span></div><div><Globe /><span>From Tunisia, with love<small>Locally designed. Uniquely yours.</small></span></div><div className="strip-end">GOOD KNITS. GOOD ENERGY. <ArrowUpRight /></div></div>
    </>}

    <main>
      <section id="shop" className="shop-section page-container">
        <div className="section-heading"><div><div className="eyebrow">{onlyFavorites ? "YOUR PERSONAL EDIT" : "YOUR NEXT EVERYDAY FAVORITE"}</div><h2>{onlyFavorites ? "SAVED FOR LATER." : collection ? "THE FULL COLLECTION." : "THE CURRENT ROTATION."}<span className="heading-dot">●</span></h2></div><Link to="/collections" className="text-link">Explore all designs <ArrowUpRight size={17} /></Link></div>
        <div className="vibe-check"><span>VIBE CHECK →</span>{([["😈 villain arc","Anime"],["⚽ match day","Football"],["🎨 art kid","Art & Patterns"],["🧢 lowkey basic","Beanies"]] as const).map(([l,c])=><button key={c} type="button" onClick={() => browse(c)}>{l}</button>)}</div><div className="shop-toolbar"><div className="filter-list" aria-label="Product categories">{categories.slice(0, 5).map((value) => <Button key={value} variant={category === value && !onlyFavorites ? "ink" : "filter"} onClick={() => browse(value)}>{value === "All" ? "All designs" : value}</Button>)}{showAll && categories.slice(5).map((value) => <Button key={value} variant={category === value ? "ink" : "filter"} onClick={() => browse(value)}>{value}</Button>)}</div><label className="sort-control"><SlidersHorizontal size={14} /><select aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="new">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select><ChevronDown size={12} /></label></div>
        {(query || onlyFavorites) && <div className="active-search"><span>{onlyFavorites ? "Your saved designs" : `Results for “${query}”`}</span><Button variant="ghost" size="sm" onClick={() => { setQuery(""); setOnlyFavorites(false); }}>Clear <X size={14} /></Button></div>}
        <div className="product-grid">{visible.map((product) => <article className="product-card" key={product.handle}>
          <div className="product-image-wrap"><a href={`https://skarvo.tn/products/${product.handle}`} onClick={(e) => { e.preventDefault(); openProduct(product); }} className="product-photo-link"><img src={product.image} alt={product.name} width={700} height={700} loading="lazy" /></a><div className="product-badges">{product.isNew && <span className="badge-new">NEW DROP</span>}{product.originalPrice > product.price && <span className="badge-sale">−{Math.round((1 - product.price / product.originalPrice) * 100)}%</span>}{product.handle === "berserk" && <span className="badge-ink">FAN FAVORITE</span>}</div><Button variant="ghost" size="icon" className={`save-button ${favorites.includes(product.handle) ? "is-saved" : ""}`} aria-label={`${favorites.includes(product.handle) ? "Unsave" : "Save"} ${product.name}`} onClick={() => toggleFavorite(product.handle)}><Heart /></Button><Button variant="ink" className="quick-add" aria-label={`Quick shop ${product.name}`} onClick={() => openProduct(product)}>Quick shop <Plus /></Button></div>
          <div className="product-meta"><span>{product.category}</span><span>{product.variants.length > 1 ? `${product.variants.length} options` : "Signature knit"}</span></div><div className="product-title-row"><a href={`https://skarvo.tn/products/${product.handle}`} onClick={(e) => { e.preventDefault(); openProduct(product); }}><h3>{product.name}</h3></a><div className="product-price">{product.price} <small>DT</small>{product.originalPrice > product.price && <del>{product.originalPrice}</del>}</div></div><div className={`product-swatches swatches-${product.category === "Football" ? "football" : product.handle === "tomi-junji-ito-collection" ? "tomie" : "classic"}`}><span /><span />{product.variants.length > 2 && <small>+{product.variants.length - 2}</small>}</div>
        </article>)}</div>
        {visible.length === 0 && <div className="empty-state"><Heart size={30} /><h3>{onlyFavorites ? "Your favorites start here." : "No designs found."}</h3><Button variant="ink" onClick={() => { setOnlyFavorites(false); setQuery(""); setCategory("All"); }}>Explore the collection <ArrowRight /></Button></div>}
        {!showAll && <div className="view-more"><Button variant="filter" onClick={() => setShowAll(true)}>More to fall for <Plus size={16} /></Button><span>28 designs. Find the one that feels like you.</span></div>}
      </section>

      <section id="styles" className="styles-section page-container"><div className="section-heading"><div><div className="eyebrow">DIFFERENT WORLDS. SAME ENERGY.</div><h2>FIND YOUR PEOPLE.</h2></div><span className="section-aside">A knit for every kind of you.</span></div><div className="category-grid">{categoryTiles.map((tile) => <a href="#shop" key={tile.name} className="category-tile" onClick={() => browse(tile.name)}><span className="eyebrow">{tile.label}</span>{tile.product && <img src={tile.product.image} alt={`${tile.name} collection`} loading="lazy" width={500} height={500} />}<div><h3>{tile.name}</h3><ArrowUpRight /></div></a>)}</div></section>
      <section className="brand-band"><div className="page-container"><span className="eyebrow">100% OUR OWN KIND OF DIFFERENT</span><h2>SMALL DETAILS.<br />BIG PERSONALITY.</h2><div><p>Anime obsessions. Match-day rituals. Art that speaks to you.<br />We turn the things you love into the things you wear.</p><Button variant="editorial" onClick={() => setAboutOpen(true)}>Meet AROUJA <ArrowUpRight /></Button></div><span className="brand-star">✳</span></div></section>
    </main>
    <footer className="site-footer page-container"><div><Link to="/" className="wordmark">AROUJA<span>®</span></Link><p>Made in Tunisia. Worn your way.</p></div><div><span className="eyebrow">THE GOOD STUFF</span><Link to="/collections">Shop all designs</Link><a href="#styles">Our collections</a><Button variant="link" onClick={() => setAboutOpen(true)}>Our story</Button></div><div><span className="eyebrow">HERE FOR YOU</span><a href="https://skarvo.tn/pages/contact">Contact us <ArrowUpRight size={13} /></a><a href="https://skarvo.tn/policies/shipping-policy">Shipping & delivery</a><a href="https://skarvo.tn/policies/refund-policy">Returns & exchanges</a></div><div className="footer-note"><span className="eyebrow">STAY IN THE LOOP</span><p>New drops. Good knits. Your kind of energy.</p><a href="https://www.instagram.com/skarvo.tn/" target="_blank" rel="noreferrer"><Instagram size={18} /> Find us on Instagram <ArrowUpRight size={15} /></a></div><div className="footer-bottom"><span>© 2026 AROUJA. All rights reserved.</span><span>DESIGNED HERE. WORN EVERYWHERE. <Globe size={12} /></span><a href="https://skarvo.tn/policies/privacy-policy">Privacy policy</a></div></footer>

    <Dialog open={searchOpen} onOpenChange={setSearchOpen}><DialogContent className="search-dialog"><DialogTitle>Find your next favorite.</DialogTitle><DialogDescription>Search the AROUJA collection.</DialogDescription><form onSubmit={(e) => { e.preventDefault(); setSearchOpen(false); setShowAll(true); setCategory("All"); setOnlyFavorites(false); setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 50); }} className="search-form"><Search size={19} /><input aria-label="Search designs" autoFocus placeholder="Try Berserk, dragon, beanie…" value={query} onChange={(e) => setQuery(e.target.value)} /><Button variant="ink" size="icon" type="submit" aria-label="Show search results"><ArrowRight /></Button></form><span className="eyebrow">{products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).length} DESIGNS FOUND</span>{query && products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 3).map((p) => <Button variant="ghost" className="search-result" key={p.handle} onClick={() => { setSearchOpen(false); openProduct(p); }}><img src={p.image} alt="" width={48} height={48} /><span>{p.name}</span><span>{p.price} DT</span><ArrowUpRight /></Button>)}</DialogContent></Dialog>

    <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent className="product-dialog">{selected && <><div className="detail-image"><img src={selected.image} alt={selected.name} width={700} height={700} /></div><div className="detail-info"><span className="eyebrow">{selected.category} / AROUJA</span><DialogTitle className="detail-title">{selected.name}</DialogTitle><div className="detail-price">{chosenVariant?.price ?? selected.price} DT {selected.originalPrice > (chosenVariant?.price ?? selected.price) && <del>{selected.originalPrice} DT</del>}</div><DialogDescription>{selected.description}</DialogDescription><label className="option-label" htmlFor="product-option">Choose your option</label><select id="product-option" value={variantId} onChange={(e) => setVariantId(Number(e.target.value))}>{selected.variants.map((variant) => <option key={variant.id} value={variant.id} disabled={!variant.available}>{variant.title === "Default Title" ? "Original design" : variant.title}{!variant.available ? " — Sold out" : ""}</option>)}</select><div className="detail-add"><div className="quantity-control"><Button variant="ghost" size="icon" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((q) => q - 1)}><Minus /></Button><span>{quantity}</span><Button variant="ghost" size="icon" aria-label="Increase quantity" onClick={() => setQuantity((q) => q + 1)}><Plus /></Button></div><Button variant="ink" disabled={!chosenVariant?.available} onClick={() => addToBag(selected, variantId, quantity)}>{chosenVariant?.available ? "Add to bag" : "Sold out"}<ShoppingBag /></Button></div><div className="detail-perks"><span><Truck size={16} /> Delivery 8 DT · Free from 90 DT</span><span><Banknote size={16} /> Pay cash when it arrives</span><span><Check size={16} /> Designed in Tunisia</span></div><a className="text-link" href={`https://skarvo.tn/products/${selected.handle}`}>Full details on AROUJA <ArrowUpRight size={15} /></a></div></>}</DialogContent></Dialog>

    <Sheet open={bagOpen} onOpenChange={setBagOpen}><SheetContent className="bag-sheet"><SheetTitle className="bag-title">YOUR BAG <span>({itemCount})</span></SheetTitle><SheetDescription>{itemCount ? "Good choices. Great knits." : "Your next favorite is waiting."}</SheetDescription>{bag.length ? <><div className="delivery-progress"><span>{subtotal >= 90 ? "You unlocked free delivery!" : `You're ${90 - subtotal} DT away from free delivery.`}</span><progress value={Math.min(subtotal, 90)} max={90} /></div><div className="bag-items">{bagProducts.map((item) => <div className="bag-item" key={item.variantId}><img src={item.product.image} alt={item.product.name} width={90} height={100} /><div><h3>{item.product.name}</h3><small>{item.variant.title === "Default Title" ? "Original design" : item.variant.title}</small><div className="quantity-control"><Button variant="ghost" size="icon" aria-label={`Decrease ${item.product.name}`} onClick={() => changeQuantity(item.variantId, -1)}><Minus /></Button><span>{item.quantity}</span><Button variant="ghost" size="icon" aria-label={`Increase ${item.product.name}`} onClick={() => changeQuantity(item.variantId, 1)}><Plus /></Button></div></div><div className="bag-item-end"><strong>{item.variant.price * item.quantity} DT</strong><Button variant="ghost" size="icon" aria-label={`Remove ${item.product.name}`} onClick={() => setBag((items) => items.filter((i) => i.variantId !== item.variantId))}><X /></Button></div></div>)}</div><div className="bag-summary"><div><span>Subtotal</span><span>{subtotal} DT</span></div><div><span>Delivery</span><span>{deliveryCost(subtotal) === 0 ? "Free" : "8 DT"}</span></div><div className="bag-total"><strong>Total</strong><strong>{subtotal + deliveryCost(subtotal)} DT</strong></div><Button variant="editorial" asChild><a href={checkoutUrl(bag)}>Continue to AROUJA checkout <ArrowUpRight /></a></Button><p><Banknote size={15} /> Cash on delivery · Final total confirmed at checkout</p></div></> : <div className="empty-state"><ShoppingBag size={40} /><h3>A little empty. For now.</h3><Button variant="ink" onClick={() => { setBagOpen(false); browse("All"); }}>Find your favorite <ArrowUpRight /></Button></div>}</SheetContent></Sheet>

    <Sheet open={menuOpen} onOpenChange={setMenuOpen}><SheetContent side="left"><SheetTitle className="wordmark">AROUJA</SheetTitle><SheetDescription>Wear your world.</SheetDescription><nav className="mobile-nav"><Link to="/collections" onClick={() => setMenuOpen(false)}>Shop all <ArrowUpRight /></Link>{categories.slice(1).map((value) => <Button key={value} variant="ghost" onClick={() => browse(value)}>{value}<ArrowUpRight /></Button>)}<Button variant="ghost" onClick={() => { setMenuOpen(false); setAboutOpen(true); }}>Our story <ArrowUpRight /></Button></nav></SheetContent></Sheet>
    <Dialog open={aboutOpen} onOpenChange={setAboutOpen}><DialogContent className="story-dialog"><span className="eyebrow">MADE IN TUNISIA. WORN YOUR WAY.</span><DialogTitle>WE ARE AROUJA.</DialogTitle><DialogDescription>For the things you love. And the way you wear them.</DialogDescription><p>Our world is full of anime, art, football, and everyday obsessions. AROUJA brings that world to statement scarves and knitted essentials, designed right here in Tunisia.</p><p>Bold patterns. Real personality. A little warmth, a lot of you.</p><Button variant="editorial" onClick={() => { setAboutOpen(false); browse("All"); }}>Find your world <ArrowUpRight /></Button></DialogContent></Dialog>
  </div>;
}