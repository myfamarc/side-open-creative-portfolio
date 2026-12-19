export const WHATSAPP_PRIMARY = "917704070449";
export const WHATSAPP_DISPLAY = "+91 77040 70449";

export function buildWhatsAppLink(input: {
  name: string;
  business: string;
  services: string[];
  location?: string;
  details?: string;
  businessDetails?: string;
  goals?: string[];
  lacking?: string;
}) {
  const lines = [
    `Hi FAMARC! I'm ${input.name.trim()}${input.business.trim() ? ` from ${input.business.trim()}` : ""}.`,
  ];
  if (input.location?.trim()) lines.push(`Business location: ${input.location.trim()}.`);
  if (input.businessDetails?.trim()) lines.push(`About the business: ${input.businessDetails.trim()}`);
  if (input.services.length) lines.push(`I need: ${input.services.join(", ")}.`);
  if (input.goals?.length) lines.push(`Goals: ${input.goals.join(", ")}.`);
  if (input.lacking?.trim()) lines.push(`What I think is lacking: ${input.lacking.trim()}`);
  if (input.details?.trim()) lines.push(`Ideas / how we can help: ${input.details.trim()}`);
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildFestiveLink() {
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent("Hi FAMARC! I want to boost my business this Christmas and New Year.")}`;
}

export function buildContactLink() {
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent("Hi FAMARC! I'd like to know more about your services.")}`;
}

export function buildChatLink(number: string = WHATSAPP_PRIMARY) {
  return `https://wa.me/${number}?text=${encodeURIComponent("Hi FAMARC! I'd like to know more about your services.")}`;
}

export function buildPricingLink(planName: string, priceLabel: string, includeCare?: boolean) {
  const lines = [
    `Hi FAMARC! I'm interested in the *${planName}* package (${priceLabel}).`,
  ];
  if (includeCare) lines.push("Please also include the Monthly Care add-on.");
  lines.push("Can we discuss the scope and timeline?");
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildGoogleMeetLink(input: {
  name?: string;
  business?: string;
  businessDetails?: string;
  slot?: string;
  services?: string[];
  goals?: string[];
  lacking?: string;
  budget?: string;
  details?: string;
}) {
  const lines = [
    "Hi FAMARC! I'd like to book an *Online Video Meeting* with your expert.",
  ];
  if (input.name?.trim()) lines.push(`Name: ${input.name.trim()}`);
  if (input.business?.trim()) lines.push(`Business: ${input.business.trim()}`);
  if (input.businessDetails?.trim()) lines.push(`About the business: ${input.businessDetails.trim()}`);
  if (input.slot?.trim()) lines.push(`Preferred slot: ${input.slot.trim()}`);
  if (input.services?.length) lines.push(`Interested in: ${input.services.join(", ")}`);
  if (input.goals?.length) lines.push(`Goals: ${input.goals.join(", ")}`);
  if (input.lacking?.trim()) lines.push(`What I think is lacking: ${input.lacking.trim()}`);
  if (input.budget?.trim()) lines.push(`Estimated budget: ${input.budget.trim()}`);
  if (input.details?.trim()) lines.push(`Ideas / how we can help: ${input.details.trim()}`);
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(lines.join("\n"))}`;
}
