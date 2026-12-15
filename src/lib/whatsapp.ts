export const WHATSAPP_PRIMARY = "917704070449";
export const PHONES = ["+91 77040 70449", "+91 77040 70448"];

export function buildWhatsAppLink(input: { name: string; business: string; services: string[]; details?: string }) {
  const lines = [
    `Hi FAMARC! I'm ${input.name.trim()}${input.business.trim() ? ` from ${input.business.trim()}` : ""}.`,
  ];
  if (input.services.length) lines.push(`I need: ${input.services.join(", ")}.`);
  if (input.details?.trim()) lines.push(input.details.trim());
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(lines.join("\n"))}`;
}
