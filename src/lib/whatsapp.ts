/**
 * Gera links oficiais do WhatsApp e Checkout para o ParkPlayer.
 * Sempre preserva o final dinâmico da mensagem com a keyword contextual.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=parkplayer";

export function whatsappUrl(keyword: string = "ParkPlayer"): string {
  const message = `Olá, gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
