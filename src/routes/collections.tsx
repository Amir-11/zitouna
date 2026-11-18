import { createFileRoute } from "@tanstack/react-router";
import { AroujaShop } from "@/components/skarvo-shop";

export const Route = createFileRoute("/collections")({
  head: () => ({ meta: [
    { title: "Shop the collection — AROUJA" },
    { name: "description", content: "Shop all AROUJA scarves, beanies, sets and perfumes. Find your style with anime, art, football and motorsport designs." },
    { property: "og:title", content: "The full collection — AROUJA" },
    { property: "og:description", content: "Explore 28 designs. Statement scarves and everyday knits, made in Tunisia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <AroujaShop collection />,
});