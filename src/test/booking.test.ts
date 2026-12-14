import { describe, expect, it } from "vitest";
import { bookingLink } from "@/lib/menu";

describe("bookingLink", () => {
  it("sends guests, date, time and name to the restaurant's WhatsApp", () => {
    const url = bookingLink({ name: "Sami", date: "2026-12-20", time: "20:30", guests: 4 });
    expect(url.startsWith("https://wa.me/21600000000?text=")).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(text).toContain("for 4 on 2026-12-20 at 20:30");
    expect(text).toContain("Name: Sami");
  });
});
