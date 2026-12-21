import { site } from "@/data/site";

/** Link a WhatsApp con mensaje predefinido. */
export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
