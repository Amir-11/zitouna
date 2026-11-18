import { createFileRoute } from "@tanstack/react-router";
import { AroujaShop } from "@/components/skarvo-shop";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "AROUJA — Wear your world. Statement scarves, made in Tunisia." },
    { name: "description", content: "Discover AROUJA's statement scarves, anime knits, football designs and everyday essentials. Made in Tunisia. Cash on delivery. Free delivery from 90 DT." },
    { property: "og:title", content: "AROUJA — Wear your world" },
    { property: "og:description", content: "Statement knits. Real personality. Explore the new AROUJA collection, designed in Tunisia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AroujaShop,
});
