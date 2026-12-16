import { describe, expect, it } from "vitest";
import { buildWhatsAppLink } from "../lib/whatsapp";

describe("buildWhatsAppLink", () => {
  it("sends to the primary number with the chosen services", () => {
    const url = buildWhatsAppLink({ name: "Asha", business: "Bloom", services: ["Web", "Meta Ads"], location: "Pune" });
    expect(url.startsWith("https://wa.me/917704070449?text=")).toBe(true);
    const message = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(message).toContain("I need: Web, Meta Ads.");
    expect(message).toContain("Business location: Pune.");
  });
});
