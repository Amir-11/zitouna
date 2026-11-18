import { createFileRoute } from "@tanstack/react-router";
import { AroujaShop } from "@/components/skarvo-shop";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "AROUJA — Wear your world. Statement scarves, made in Tunisia." },
    { name: "description", content: "Discover AROUJA's statement scarves, anime knits, football designs and everyday essentials. Made in Tunisia. Cash on delivery. Free delivery from 90 DT." },
    { property: "og:title", content: "AROUJA — Wear your world" },
    { property: "og:description", content: "Statement knits. Real personality. Explore the new AROUJA collection, designed in Tunisia." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "https://arouja-favorites-and-finds.lovable.app/og-image.jpg" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://arouja-favorites-and-finds.lovable.app/og-image.jpg" },
  ] }),
  component: AroujaShop,
});
