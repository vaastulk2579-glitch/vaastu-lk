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
  deliveryMethod: 'courier' | 'office_pickup';
  paymentMethod: 'bank_deposit' | 'pay_at_office';
  bankReference: string;
  notes: string;
}

export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^\+?\d{9,15}$/.test(cleaned);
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
  const hasPhysical = cart.some((c) => c.item.deliveryRequired);

  const lines: string[] = [
    isSi
      ? `*නව ඇණවුම් ඉල්ලීමක් - Vaastu.lk (${orderId})*`
      : `*New Order Inquiry - Vaastu.lk (${orderId})*`,
    `--------------------------------`,
    isSi ? `*පාරිභෝගික විස්තර:*` : `*Customer Details:*`,
    `• ${isSi ? 'නම' : 'Name'}: ${details.customerName.trim()}`,
    `• ${isSi ? 'දුරකථන / WhatsApp' : 'Phone / WhatsApp'}: ${details.phone.trim()}`,
  ];

  if (hasPhysical) {
    lines.push(
      `• ${isSi ? 'ලබාගැනීමේ ක්‍රමය' : 'Fulfillment'}: ${
        details.deliveryMethod === 'office_pickup'
          ? isSi
            ? 'මහරගම කාර්යාලයෙන් ලබාගැනීම (Office Pickup)'
            : 'Office Pickup (Maharagama)'
          : isSi
            ? 'දිවයින පුරා කුරියර් සේවාව (Courier Delivery)'
            : 'Courier Delivery'
      }`
    );
  }

  if (hasPhysical && details.deliveryMethod === 'courier' && details.address.trim()) {
    lines.push(`• ${isSi ? 'ලිපිනය' : 'Address'}: ${details.address.trim()}`);
  }

  lines.push('');
  lines.push(isSi ? `*ඇණවුම් කළ අයිතම:*` : `*Requested Items:*`);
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
  if (hasPhysical && details.deliveryMethod === 'courier') {
    if (deliveryFee > 0) {
      lines.push(`• ${isSi ? 'කුරියර් ගාස්තුව (Delivery)' : 'Courier Delivery'}: ${formatLkr(deliveryFee, lang)}`);
    } else {
      lines.push(`• ${isSi ? 'කුරියර් ගාස්තුව: නොමිලේ (Free Delivery)' : 'Courier Delivery: Free'}`);
    }
  }
  lines.push(`• *${isSi ? 'මුළු මුදල (Total)' : 'Estimated Total'}: ${formatLkr(total, lang)}*`);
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
      ? `_සටහන: මෙය ඇණවුම් ඉල්ලීමකි. ගෙවීම් තහවුරු කිරීමෙන් පසු ඇණවුම ස්ථිර කෙරේ. බැංකු තැන්පතු කළේ නම් රිසිට්පතේ ඡායාරූපය මෙහි එවන්න._`
      : `_Note: This is an order inquiry; your order is confirmed once payment is verified. If paid via bank transfer, please reply with your deposit slip._`
  );

  return lines.join('\n');
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
