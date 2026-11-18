import { createFileRoute } from "@tanstack/react-router";
import { SkarvoShop } from "@/components/skarvo-shop";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "SKARVO — Wear your world. Statement scarves, made in Tunisia." },
    { name: "description", content: "Discover SKARVO's statement scarves, anime knits, football designs and everyday essentials. Made in Tunisia. Cash on delivery. Free delivery from 90 DT." },
    { property: "og:title", content: "SKARVO — Wear your world" },
    { property: "og:description", content: "Statement knits. Real personality. Explore the new SKARVO collection, designed in Tunisia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SkarvoShop,
});
