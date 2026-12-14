/**
 * Gera links oficiais do WhatsApp com sufixo dinâmico da palavra-chave
 * e centraliza a URL de checkout oficial do MetaPlayer.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";
export const ACTIVATION_CODE = "98653";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=metaplayer";

export function whatsappUrl(keyword: string = "MetaPlayer"): string {
  const message = `Olá, gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
