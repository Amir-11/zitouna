import { createFileRoute } from "@tanstack/react-router";
import { RestaurantPage } from "@/components/restaurant";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [
    { title: "Menu — Zitouna Sushi, La Marsa" },
    { name: "description", content: "Rolls, nigiri, sashimi, hot plates and desserts with Tunisian flavours. Prices in dinars." },
    { property: "og:title", content: "The Zitouna Sushi menu" },
    { property: "og:description", content: "Harissa tuna rolls, merguez gyoza, matcha makroudh and more." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "https://arouja-favorites-and-finds.lovable.app/og-image.jpg" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://arouja-favorites-and-finds.lovable.app/og-image.jpg" },
  ] }),
  component: () => <RestaurantPage menuOnly />,
});
