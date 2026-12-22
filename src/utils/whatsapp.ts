import { SITE_CONFIG } from '../data/siteConfig';
import type { ProductItem } from '../data/catalog';
import type { Language } from '../data/translations';

export interface CartEntry {
  item: ProductItem;
  quantity: number;
}

export interface CheckoutDetails {
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'bank_deposit' | 'pay_at_office';
  bankReference: string;
  notes: string;
}

export function formatLkr(amount: number, lang: Language = 'si'): string {
  return lang === 'si'
    ? `රු. ${amount.toLocaleString('en-LK')}`
    : `LKR ${amount.toLocaleString('en-LK')}`;
}

export function buildWhatsAppOrderMessage(
  cart: CartEntry[],
  subtotal: number,
  deliveryFee: number,
  total: number,
  details: CheckoutDetails,
  lang: Language = 'si'
): string {
  const orderId = `VST-${Date.now().toString().slice(-6)}`;
  const isSi = lang === 'si';

  const lines: string[] = [
    isSi ? `*නව ඇණවුමක් - Vaastu.lk (${orderId})*` : `*New Order - Vaastu.lk (${orderId})*`,
    `--------------------------------`,
    isSi ? `*පාරිභෝගික විස්තර:*` : `*Customer Details:*`,
    `• ${isSi ? 'නම' : 'Name'}: ${details.customerName}`,
    `• ${isSi ? 'දුරකථන / WhatsApp' : 'Phone / WhatsApp'}: ${details.phone}`,
  ];

  if (details.address.trim()) {
    lines.push(`• ${isSi ? 'ලිපිනය' : 'Address'}: ${details.address.trim()}`);
  }

  lines.push('');
  lines.push(isSi ? `*ඇණවුම් කළ අයිතම:*` : `*Ordered Items:*`);
  cart.forEach((entry, index) => {
    const title = isSi ? entry.item.titleSi : entry.item.titleEn;
    lines.push(
      `${index + 1}. ${title} (${entry.quantity} x ${formatLkr(entry.item.priceLkr, lang)}) = ${formatLkr(
        entry.item.priceLkr * entry.quantity,
        lang
      )}`
    );
  });

  lines.push('');
  lines.push(`• ${isSi ? 'එකතුව (Subtotal)' : 'Subtotal'}: ${formatLkr(subtotal, lang)}`);
  if (deliveryFee > 0) {
    lines.push(`• ${isSi ? 'කුරියර් ගාස්තුව (Delivery)' : 'Courier Delivery'}: ${formatLkr(deliveryFee, lang)}`);
  } else if (cart.some((c) => c.item.deliveryRequired)) {
    lines.push(`• ${isSi ? 'කුරියර් ගාස්තුව: නොමිලේ (Free Delivery)' : 'Courier Delivery: Free'}`);
  }
  lines.push(`• *${isSi ? 'මුළු මුදල (Total)' : 'Total'}: ${formatLkr(total, lang)}*`);
  lines.push('');
  lines.push(
    `*${isSi ? 'ගෙවීම් ක්‍රමය' : 'Payment Method'}:* ${
      details.paymentMethod === 'bank_deposit'
        ? isSi
          ? 'බැංකු තැන්පතු / Online Bank Transfer'
          : 'Bank Deposit / Online Bank Transfer'
        : isSi
        ? 'කාර්යාලයේදී ගෙවීම (Pay at Office)'
        : 'Pay at Office'
    }`
  );

  if (details.bankReference.trim()) {
    lines.push(
      `• ${isSi ? 'බැංකු රිසිට් / Ref අංකය' : 'Bank Receipt / Ref No'}: ${details.bankReference.trim()}`
    );
  }
  if (details.notes.trim()) {
    lines.push(`• ${isSi ? 'අමතර සටහන්' : 'Notes'}: ${details.notes.trim()}`);
  }

  lines.push('');
  lines.push(
    isSi
      ? `_බැංකු තැන්පතු කළේ නම් කරුණාකර රිසිට්පතේ ඡායාරූපය මෙම WhatsApp අංකයට එවන්න._`
      : `_If paid via bank transfer, please reply with a photo/screenshot of your deposit slip._`
  );

  return lines.join('\n');
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
