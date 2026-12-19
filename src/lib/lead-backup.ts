/**
 * Optional backup lead capture before opening WhatsApp.
 * Set VITE_LEAD_WEBHOOK_URL (e.g. a Google Apps Script / Formspree endpoint) in your
 * deployment Secrets so no lead is lost if a visitor closes WhatsApp before hitting Send.
 */
export function sendLeadBackup(payload: Record<string, unknown>) {
  const webhookUrl = import.meta.env["VITE_LEAD_WEBHOOK_URL"] as string | undefined;
  if (!webhookUrl) return;
  try {
    const body = JSON.stringify({
      ...payload,
      source: "famarc-website",
      createdAt: new Date().toISOString(),
    });
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(webhookUrl, new Blob([body], { type: "application/json" }));
      return;
    }
    void fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    // Never block the user's WhatsApp redirect if the backup webhook fails.
  }
}
