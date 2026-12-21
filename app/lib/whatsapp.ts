import { AGENCY } from '@/data/agency';

/** Digits-only number for wa.me links, e.g. 917066064461. */
export const WHATSAPP_NUMBER = AGENCY.brand.phone.replace(/\D/g, '');

/** A wa.me link that opens WhatsApp with `message` already typed. */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
