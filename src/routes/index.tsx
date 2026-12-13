import { createFileRoute } from "@tanstack/react-router";
import { RestaurantPage } from "@/components/restaurant";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Zitouna Sushi — Tunisian sushi bar in La Marsa" },
    { name: "description", content: "Japanese sushi with a Tunisian soul: harissa tuna rolls, brik crunch rolls and fresh Mediterranean fish in La Marsa, Tunis." },
    { property: "og:title", content: "Zitouna Sushi — Tokyo technique, Tunisian soul" },
    { property: "og:description", content: "Fresh Mediterranean fish, rolled with harissa, olive oil and a little brik crunch." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "https://arouja-favorites-and-finds.lovable.app/og-image.jpg" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://arouja-favorites-and-finds.lovable.app/og-image.jpg" },
  ] }),
  component: () => <RestaurantPage />,
});
