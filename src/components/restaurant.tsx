import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Flame, MapPin, Phone, Clock, Star, ArrowRight, Menu as MenuIcon, X, Search, Fish, Leaf, Sparkles, Users, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { menu, menuCategories, RESTAURANT, bookingLink } from "@/lib/menu";
import hero from "@/assets/sushi-hero.jpg";
import chef from "@/assets/chef-hands.jpg";
import interior from "@/assets/restaurant-interior.jpg";

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${shown ? "is-visible" : ""} ${className}`}>{children}</div>;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] ${light ? "text-saffron" : "text-primary"}`}><span className="h-px w-8 bg-current" />{children}</p>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [["Menu", "/menu"], ["Story", "/#story"], ["Book", "/#book"], ["Visit", "/#visit"]] as const;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-background/95 py-3 shadow-sm backdrop-blur" : "py-5"}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Link to="/" className={`font-display text-2xl font-bold transition-colors ${scrolled || open ? "text-secondary" : "text-night-foreground"}`}>Zitouna<span className="text-primary">.</span></Link>
        <nav className={`hidden items-center gap-8 text-sm font-medium md:flex ${scrolled ? "text-foreground" : "text-night-foreground"}`}>
          {links.map(([l, h]) => h === "/menu" ? <Link key={l} to="/menu" className="hover:text-primary">{l}</Link> : <a key={l} href={h} className="hover:text-primary">{l}</a>)}
          <Button asChild className="rounded-full px-6"><a href="/#book">Reserve</a></Button>
        </nav>
        <Button variant="ghost" size="icon" className={`md:hidden ${scrolled || open ? "" : "text-night-foreground"}`} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <MenuIcon />}</Button>
      </div>
      {open && <nav className="flex flex-col gap-1 px-5 pb-6 pt-4 md:hidden">
        {links.map(([l, h]) => h === "/menu" ? <Link key={l} to="/menu" onClick={() => setOpen(false)} className="border-b border-border py-3 font-display text-2xl">{l}</Link> : <a key={l} href={h} onClick={() => setOpen(false)} className="border-b border-border py-3 font-display text-2xl">{l}</a>)}
      </nav>}
    </header>
  );
}

function Marquee() {
  const words = ["Harissa tuna", "Brik crunch", "Sfax olive oil", "La Goulette catch", "Nabeul ceramics", "Omakase Fridays", "Mechouia", "Orange blossom mochi"];
  return (
    <div className="overflow-hidden border-y border-border bg-accent py-4 text-accent-foreground" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-xl italic">
        {[...words, ...words].map((w, i) => <span key={i} className="flex items-center gap-10">{w}<Sparkles size={16} className="text-primary" /></span>)}
      </div>
    </div>
  );
}

export function MenuList() {
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const items = menu.filter((d) => (cat === "All" || d.category === cat) && (d.name + d.description).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {["All", ...menuCategories].map((c) => (
            <Button key={c} variant={cat === c ? "secondary" : "outline"} className="shrink-0 rounded-full" onClick={() => setCat(c)}>{c}</Button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-full border border-input bg-card px-4 py-2 md:w-64">
          <Search size={16} className="text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes…" aria-label="Search dishes" className="w-full bg-transparent text-sm outline-none" />
        </label>
      </div>
      <div className="grid gap-x-14 md:grid-cols-2">
        {items.map((d) => (
          <div key={d.name} className="group flex items-start gap-4 border-b border-dashed border-border py-5">
            {d.image && <img src={d.image} alt="" loading="lazy" width={72} height={72} className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-accent transition-transform group-hover:scale-110" />}
            <div className="flex-1">
              <div className="flex items-baseline gap-3">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold transition-colors group-hover:text-primary">{d.name}{d.spicy && <Flame size={15} className="text-primary" aria-label="Spicy" />}{d.signature && <Star size={13} className="fill-saffron text-saffron" aria-label="Signature" />}</h3>
                <span className="mb-1 flex-1 border-b border-dotted border-muted-foreground/40" />
                <span className="whitespace-nowrap font-display text-lg font-semibold text-primary">{d.price} DT</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="py-12 text-center text-muted-foreground">No dish matches “{q}”.</p>}
      <p className="mt-6 flex items-center gap-4 text-xs text-muted-foreground"><span className="flex items-center gap-1"><Flame size={13} className="text-primary" />Spicy</span><span className="flex items-center gap-1"><Star size={12} className="fill-saffron text-saffron" />Chef's signature</span></p>
    </div>
  );
}

function BookingForm() {
  const [form, setForm] = useState({ name: "", date: "", time: "20:00", guests: 2, note: "" });
  const field = "w-full rounded-xl border border-night-foreground/20 bg-night-foreground/5 px-4 py-3 text-night-foreground outline-none transition focus:border-saffron";
  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); window.open(bookingLink(form), "_blank", "noopener"); }}>
      <label className="sm:col-span-2 text-sm">Your name<input required className={`${field} mt-1`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Sami Ben Ali" /></label>
      <label className="text-sm">Date<input required type="date" className={`${field} mt-1`} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
      <label className="text-sm">Time<select className={`${field} mt-1`} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}>{["12:30", "13:30", "19:00", "20:00", "21:00", "22:00"].map((t) => <option key={t} className="text-foreground">{t}</option>)}</select></label>
      <div className="sm:col-span-2 text-sm">Guests
        <div className="mt-1 flex flex-wrap gap-2">{[1, 2, 3, 4, 5, 6, 8].map((n) => <button key={n} type="button" onClick={() => setForm({ ...form, guests: n })} className={`h-11 w-11 rounded-full border transition ${form.guests === n ? "border-saffron bg-saffron text-night" : "border-night-foreground/25 hover:border-saffron"}`}>{n}{n === 8 ? "+" : ""}</button>)}</div>
      </div>
      <label className="sm:col-span-2 text-sm">Anything we should know?<input className={`${field} mt-1`} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Birthday, allergies, terrace…" /></label>
      <Button type="submit" size="lg" className="sm:col-span-2 h-14 rounded-full text-base">Send booking on WhatsApp <ArrowRight /></Button>
      <p className="sm:col-span-2 text-center text-xs opacity-60">We confirm every table personally within the hour.</p>
    </form>
  );
}

function Footer() {
  return (
    <footer id="visit" className="bg-night text-night-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-5xl font-bold">Zitouna<span className="text-primary">.</span></div>
          <p className="mt-4 max-w-sm opacity-70">{RESTAURANT.tagline} Sushi bar & omakase counter on the Marsa seafront.</p>
          <a href="#" className="mt-6 inline-flex items-center gap-2 text-saffron hover:underline"><Instagram size={18} />Follow us</a>
        </div>
        <div className="space-y-3">
          <h3 className="font-display text-xl">Find us</h3>
          <p className="flex gap-2 opacity-80"><MapPin size={18} className="shrink-0 text-saffron" />{RESTAURANT.address}</p>
          <a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`} className="flex gap-2 opacity-80 hover:opacity-100"><Phone size={18} className="shrink-0 text-saffron" />{RESTAURANT.phone}</a>
        </div>
        <div className="space-y-2">
          <h3 className="flex items-center gap-2 font-display text-xl"><Clock size={18} className="text-saffron" />Hours</h3>
          {RESTAURANT.hours.map(([d, h]) => <p key={d} className="flex justify-between gap-4 border-b border-night-foreground/15 py-1.5 text-sm opacity-80"><span>{d}</span><span>{h}</span></p>)}
        </div>
      </div>
      <p className="border-t border-night-foreground/10 py-6 text-center text-xs opacity-50">© 2026 Zitouna Sushi · La Marsa, Tunis</p>
    </footer>
  );
}

export function RestaurantPage({ menuOnly = false }: { menuOnly?: boolean }) {
  const signatures = menu.filter((d) => d.signature);
  return (
    <div className="min-h-screen overflow-x-clip">
      <Header />
      {menuOnly ? (
        <section className="relative isolate bg-night pb-16 pt-36 text-night-foreground grain">
          <div className="mx-auto max-w-6xl px-5"><Eyebrow light>À la carte</Eyebrow><h1 className="mt-4 animate-rise font-display text-6xl font-bold md:text-8xl">The menu<span className="text-primary">.</span></h1><p className="mt-4 max-w-md opacity-75">Prices in Tunisian dinars. Fish arrives fresh every morning from La Goulette.</p></div>
        </section>
      ) : <>
        <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-20 md:items-center md:pb-0">
          <img src={hero} alt="Sushi platter served on a hand-painted Tunisian ceramic plate" className="animate-slow-zoom absolute inset-0 -z-20 h-full w-full object-cover" width={1600} height={1067} fetchPriority="high" />
          <div className="absolute inset-0 -z-10 bg-hero-shade" />
          <div className="mx-auto w-full max-w-6xl px-5 text-night-foreground">
            <div className="animate-rise"><Eyebrow light>Sushi bar · La Marsa, Tunis</Eyebrow></div>
            <h1 className="mt-6 max-w-3xl animate-rise font-display text-6xl font-bold leading-[0.95] [animation-delay:120ms] md:text-8xl">Tokyo technique.<br /><em className="font-semibold text-saffron">Tunisian soul.</em></h1>
            <p className="mt-6 max-w-md animate-rise text-lg opacity-85 [animation-delay:240ms]">Fresh Mediterranean fish, rolled with harissa, olive oil and a little brik crunch.</p>
            <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:360ms]">
              <Button size="lg" className="h-14 rounded-full px-8 text-base" asChild><a href="#book">Reserve a table <ArrowRight /></a></Button>
              <Button size="lg" variant="outline" className="h-14 rounded-full border-night-foreground/40 bg-transparent px-8 text-base text-night-foreground hover:bg-night-foreground/10 hover:text-night-foreground" asChild><Link to="/menu">Explore the menu</Link></Button>
            </div>
            <div className="mt-14 hidden animate-rise items-center gap-3 text-sm opacity-80 [animation-delay:480ms] md:flex"><div className="flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} className="fill-saffron text-saffron" />)}</div>4.9 from 1,200+ guests</div>
          </div>
        </section>
        <Marquee />

        <section className="bg-tile">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div><Eyebrow>Chef's signatures</Eyebrow><h2 className="mt-4 max-w-xl font-display text-5xl font-bold leading-tight text-secondary">Where the medina meets the sushi bar.</h2></div>
              <Link to="/menu" className="inline-flex items-center gap-2 font-medium text-primary hover:gap-3 transition-all">Full menu <ArrowRight size={18} /></Link>
            </Reveal>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {signatures.map((d, i) => (
                <Reveal key={d.name} delay={i * 120}>
                  <article className={`group overflow-hidden rounded-[2rem] bg-card shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl ${i === 1 ? "md:mt-12" : ""}`}>
                    <div className="relative overflow-hidden"><img src={d.image} alt={d.name} loading="lazy" width={1024} height={1024} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 font-display text-sm font-semibold text-primary backdrop-blur">{d.price} DT</span>{d.spicy && <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground"><Flame size={12} />Spicy</span>}</div>
                    <div className="p-6"><h3 className="font-display text-2xl font-semibold">{d.name}</h3><p className="mt-2 text-sm text-muted-foreground">{d.description}</p></div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="story" className="bg-secondary text-secondary-foreground">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 md:grid-cols-2">
            <Reveal className="relative">
              <img src={chef} alt="Chef slicing bluefin tuna" loading="lazy" width={1152} height={1440} className="aspect-[4/5] w-full rounded-[2rem] object-cover" />
              <img src={interior} alt="Zellige-tiled sushi counter" loading="lazy" width={1152} height={1440} className="absolute -bottom-10 -right-4 hidden w-2/5 rounded-2xl border-8 border-secondary object-cover md:block" />
            </Reveal>
            <Reveal delay={150}>
              <Eyebrow light>Our story</Eyebrow>
              <h2 className="mt-4 font-display text-5xl font-bold leading-tight">Born between two seas.</h2>
              <p className="mt-6 opacity-85">Every morning our chefs pick the catch at the La Goulette fish market: dorade, bluefin tuna, octopus from Kerkennah.</p>
              <p className="mt-4 opacity-85">We cut it the Japanese way, then season it like home — Sfax olive oil, preserved lemon, harissa, tabil. Served on ceramics hand-painted in Nabeul.</p>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-secondary-foreground/20 pt-8">
                {[[Fish, "Daily", "fresh catch"], [Leaf, "100%", "local produce"], [Users, "12", "seat omakase"]].map(([Icon, n, l]) => { const I = Icon as typeof Fish; return <div key={l as string}><I size={20} className="text-saffron" /><div className="mt-2 font-display text-3xl font-bold">{n as string}</div><div className="text-xs uppercase tracking-wider opacity-70">{l as string}</div></div>; })}
              </div>
            </Reveal>
          </div>
        </section>
      </>}

      <section className="mx-auto max-w-6xl px-5 py-24">
        {!menuOnly && <Reveal><Eyebrow>The menu</Eyebrow><h2 className="mb-10 mt-4 font-display text-5xl font-bold text-secondary">Something for every craving.</h2></Reveal>}
        <MenuList />
      </section>

      {!menuOnly && <section className="bg-muted">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-3">
          {[["The harissa tuna roll is pure genius. Best sushi in Tunis, no debate.", "Yasmine K."], ["Feels like Tokyo, tastes like grandma's kitchen. The brik roll!", "Mehdi B."], ["Gorgeous room, warm service, and that matcha makroudh…", "Sarah L."]].map(([t, a], i) => (
            <Reveal key={a} delay={i * 100}><figure className="h-full rounded-3xl bg-card p-8"><div className="flex">{[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} className="fill-saffron text-saffron" />)}</div><blockquote className="mt-4 font-display text-xl italic leading-snug">“{t}”</blockquote><figcaption className="mt-4 text-sm text-muted-foreground">— {a}</figcaption></figure></Reveal>
          ))}
        </div>
      </section>}

      <section id="book" className="relative isolate overflow-hidden bg-night text-night-foreground grain">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:grid-cols-2">
          <Reveal>
            <Eyebrow light>Reservations</Eyebrow>
            <h2 className="mt-4 font-display text-5xl font-bold leading-tight">Save your seat at the counter.</h2>
            <p className="mt-6 max-w-sm opacity-75">Pick a day and time, and your request lands straight in our WhatsApp. Walk-ins welcome when there's room.</p>
            <div className="mt-10 space-y-3 text-sm opacity-80"><p className="flex gap-2"><MapPin size={18} className="text-saffron" />{RESTAURANT.address}</p><p className="flex gap-2"><Clock size={18} className="text-saffron" />Tue – Sun · from 12:00</p></div>
          </Reveal>
          <Reveal delay={150} className="rounded-[2rem] border border-night-foreground/15 bg-night-foreground/5 p-6 backdrop-blur md:p-8"><BookingForm /></Reveal>
        </div>
      </section>
      <Footer />
      <a href="/#book" className="fixed inset-x-4 bottom-4 z-40 flex h-14 items-center justify-center gap-2 rounded-full bg-primary font-medium text-primary-foreground shadow-xl md:hidden">Reserve a table <ArrowRight size={18} /></a>
    </div>
  );
}
