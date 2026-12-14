import harissaRoll from "@/assets/dish-harissa-roll.jpg";
import nigiri from "@/assets/dish-nigiri.jpg";
import brikRoll from "@/assets/dish-brik-roll.jpg";

export const RESTAURANT = {
  name: "Zitouna Sushi",
  tagline: "Tokyo technique. Tunisian soul.",
  address: "Avenue Habib Bourguiba, La Marsa, Tunis",
  phone: "+216 00 000 000",
  hours: [["Tue – Thu", "12:00 – 23:00"], ["Fri – Sun", "12:00 – 00:00"], ["Monday", "Closed"]] as const,
};

export type Dish = { name: string; description: string; price: number; category: string; spicy?: boolean; signature?: boolean; image?: string };

export const menuCategories = ["Signatures", "Rolls", "Nigiri & Sashimi", "Hot plates", "Desserts"] as const;

export const menu: Dish[] = [
  { name: "Harissa Tuna Roll", description: "Spicy bluefin tuna, cucumber, harissa mayo, toasted sesame.", price: 32, category: "Signatures", spicy: true, signature: true, image: harissaRoll },
  { name: "Mediterranean Nigiri Set", description: "Salmon & sea bream, lemon zest, Sfax olive oil, fleur de sel. 8 pieces.", price: 38, category: "Signatures", signature: true, image: nigiri },
  { name: "Brik Crunch Roll", description: "Shrimp tempura and egg wrapped in crispy brik pastry, tamarind glaze.", price: 34, category: "Signatures", signature: true, image: brikRoll },
  { name: "Carthage Dragon", description: "Shrimp tempura inside, avocado and grilled eel on top, pomegranate.", price: 36, category: "Rolls" },
  { name: "Kerkennah Octopus Maki", description: "Grilled octopus, preserved lemon, coriander, cucumber.", price: 29, category: "Rolls" },
  { name: "Mechouia California", description: "Crab, avocado, smoky grilled-pepper mechouia, tobiko.", price: 27, category: "Rolls", spicy: true },
  { name: "Veggie Medina", description: "Roasted pepper, carrot, cucumber, avocado, mint, sesame.", price: 22, category: "Rolls" },
  { name: "Salmon Nigiri", description: "2 pieces, lightly torched, citrus soy.", price: 14, category: "Nigiri & Sashimi" },
  { name: "Sea Bream Sashimi", description: "Local dorade, 6 slices, olive oil ponzu, chili.", price: 26, category: "Nigiri & Sashimi" },
  { name: "Bluefin Tuna Tataki", description: "Seared Mediterranean tuna, cumin crust, ginger dressing.", price: 34, category: "Nigiri & Sashimi" },
  { name: "Chicken Yakitori Chermoula", description: "Charcoal skewers marinated in chermoula, sweet soy.", price: 24, category: "Hot plates" },
  { name: "Merguez Gyoza", description: "Pan-fried dumplings filled with spiced lamb, harissa dip.", price: 21, category: "Hot plates", spicy: true },
  { name: "Seafood Ramen", description: "Rich fish broth, shrimp, mussels, noodles, a touch of tabil.", price: 33, category: "Hot plates" },
  { name: "Matcha Makroudh", description: "Semolina date pastry with a matcha honey glaze.", price: 14, category: "Desserts" },
  { name: "Mochi Bambalouni", description: "Soft mochi with orange blossom cream, sugar dusted.", price: 15, category: "Desserts" },
];

export const WHATSAPP_NUMBER = "21600000000";

export type Booking = { name: string; date: string; time: string; guests: number; note?: string };

export function bookingLink(b: Booking) {
  const text = `Hello ${RESTAURANT.name}! I'd like to book a table for ${b.guests} on ${b.date} at ${b.time}. Name: ${b.name}.${b.note ? ` Note: ${b.note}` : ""}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
