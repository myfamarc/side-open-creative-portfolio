export const WHATSAPP_PRIMARY = "917704070449";
export function buildWhatsAppLink(input: { name: string; business: string; services: string[]; location?: string; details?: string }) {
  const lines = [
    `Hi FAMARC! I'm ${input.name.trim()}${input.business.trim() ? ` from ${input.business.trim()}` : ""}.`,
  ];
  if (input.location?.trim()) lines.push(`Business location: ${input.location.trim()}.`);
  if (input.services.length) lines.push(`I need: ${input.services.join(", ")}.`);
  if (input.details?.trim()) lines.push(input.details.trim());
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildFestiveLink() {
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent("Hi FAMARC! I want to boost my business this Christmas and New Year.")}`;
}

export function buildContactLink() {
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent("Hi FAMARC! I'd like to know more about your services.")}`;
}

export const WHATSAPP_SECONDARY = "917704070448";
export function buildChatLink(number: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent("Hi FAMARC! I'd like to know more about your services.")}`;
}

export function buildGuidanceLink() {
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent("Hi FAMARC! I'd like to book a 1:1 guidance call with your expert.")}`;
}
