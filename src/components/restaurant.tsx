import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Flame, MapPin, Phone, Clock, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { menu, menuCategories, RESTAURANT } from "@/lib/menu";
import hero from "@/assets/sushi-hero.jpg";

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="font-display text-2xl font-bold text-secondary">Zitouna<span className="text-primary">.</span></Link>
        <nav className="hidden gap-8 text-sm font-medium md:flex">
          <Link to="/menu" className="hover:text-primary">Menu</Link>
          <a href="/#story" className="hover:text-primary">Our story</a>
          <a href="/#visit" className="hover:text-primary">Visit</a>
        </nav>
        <Button asChild><a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}>Book a table</a></Button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer id="visit" className="bg-night text-night-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <div className="font-display text-3xl font-bold">Zitouna<span className="text-primary">.</span></div>
          <p className="mt-3 opacity-75">{RESTAURANT.tagline}</p>
        </div>
        <div className="space-y-3">
          <h3 className="font-display text-xl">Find us</h3>
          <p className="flex gap-2 opacity-85"><MapPin size={18} className="shrink-0 text-saffron" />{RESTAURANT.address}</p>
          <p className="flex gap-2 opacity-85"><Phone size={18} className="shrink-0 text-saffron" />{RESTAURANT.phone}</p>
        </div>
        <div className="space-y-2">
          <h3 className="flex items-center gap-2 font-display text-xl"><Clock size={18} className="text-saffron" />Opening hours</h3>
          {RESTAURANT.hours.map(([d, h]) => <p key={d} className="flex justify-between border-b border-night-foreground/15 py-1 opacity-85"><span>{d}</span><span>{h}</span></p>)}
        </div>
      </div>
      <p className="pb-8 text-center text-xs opacity-60">© 2026 Zitouna Sushi · Tunis</p>
    </footer>
  );
}

export function MenuList() {
  const [cat, setCat] = useState<string>("All");
  const items = menu.filter((d) => cat === "All" || d.category === cat);
  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {["All", ...menuCategories].map((c) => (
          <Button key={c} variant={cat === c ? "secondary" : "outline"} className="rounded-full" onClick={() => setCat(c)}>{c}</Button>
        ))}
      </div>
      <div className="grid gap-x-12 md:grid-cols-2">
        {items.map((d) => (
          <div key={d.name} className="flex items-start justify-between gap-4 border-b border-dashed border-border py-5">
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">{d.name}{d.spicy && <Flame size={16} className="text-primary" aria-label="Spicy" />}{d.signature && <Star size={14} className="fill-saffron text-saffron" aria-label="Signature" />}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>
            </div>
            <span className="whitespace-nowrap font-display text-lg font-semibold text-primary">{d.price} DT</span>
          </div>
        ))}
      </div>
      <p className="mt-6 flex items-center gap-4 text-xs text-muted-foreground"><span className="flex items-center gap-1"><Flame size={13} className="text-primary" />Spicy</span><span className="flex items-center gap-1"><Star size={12} className="fill-saffron text-saffron" />Chef's signature</span></p>
    </div>
  );
}

export function RestaurantPage({ menuOnly = false }: { menuOnly?: boolean }) {
  const signatures = menu.filter((d) => d.signature);
  return (
    <div className="min-h-screen">
      <Header />
      {!menuOnly && <>
        <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden">
          <img src={hero} alt="Sushi platter served on a hand-painted Tunisian ceramic plate" className="absolute inset-0 -z-20 h-full w-full object-cover" width={1600} height={1067} fetchPriority="high" />
          <div className="absolute inset-0 -z-10 bg-hero-shade" />
          <div className="mx-auto w-full max-w-6xl px-5 text-night-foreground">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-saffron">Sushi bar · La Marsa, Tunis</p>
            <h1 className="max-w-2xl font-display text-5xl font-bold leading-[1.05] md:text-7xl">Tokyo technique.<br /><em className="text-saffron">Tunisian soul.</em></h1>
            <p className="mt-6 max-w-lg text-lg opacity-90">Fresh Mediterranean fish, rolled with harissa, olive oil and a little brik crunch.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild><Link to="/menu">See the menu <ArrowRight /></Link></Button>
              <Button size="lg" variant="outline" className="border-night-foreground/40 bg-transparent text-night-foreground hover:bg-night-foreground/10 hover:text-night-foreground" asChild><a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}>Book a table</a></Button>
            </div>
          </div>
        </section>

        <section className="bg-tile">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Chef's signatures</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-secondary">Where the medina meets the sushi bar</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {signatures.map((d) => (
                <article key={d.name} className="overflow-hidden rounded-2xl bg-card shadow-sm">
                  <img src={d.image} alt={d.name} loading="lazy" width={1024} height={1024} className="aspect-square w-full object-cover" />
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-3"><h3 className="font-display text-xl font-semibold">{d.name}</h3><span className="font-display font-semibold text-primary">{d.price} DT</span></div>
                    <p className="mt-2 text-sm text-muted-foreground">{d.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="story" className="bg-secondary text-secondary-foreground">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
            <h2 className="font-display text-4xl font-bold leading-tight">Born between two seas — the Mediterranean and the Pacific.</h2>
            <div className="space-y-4 opacity-90">
              <p>Every morning our chefs pick the catch at the La Goulette fish market: dorade, bluefin tuna, octopus from Kerkennah.</p>
              <p>We cut it the Japanese way, then season it like home — Sfax olive oil, preserved lemon, harissa, tabil. Served on ceramics hand-painted in Nabeul.</p>
            </div>
          </div>
        </section>
      </>}

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">The menu</p>
        <h2 className="mb-8 mt-2 font-display text-4xl font-bold text-secondary">{menuOnly ? "Our full menu" : "Something for every craving"}</h2>
        <MenuList />
      </section>
      <Footer />
    </div>
  );
}
