import React, { useState, useEffect } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, Building2, Copy, Check } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { UI_TEXT, type Language } from '../data/translations';
import {
  type CartEntry,
  type CheckoutDetails,
  formatLkr,
  buildWhatsAppOrderMessage,
  getWhatsAppUrl,
  isValidPhoneNumber,
} from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
  lang: Language;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClearCart,
  lang,
}) => {
  const [details, setDetails] = useState<CheckoutDetails>({
    customerName: '',
    phone: '',
    address: '',
    deliveryMethod: 'courier',
    paymentMethod: 'bank_deposit',
    bankReference: '',
    notes: '',
  });
  const [copiedBank, setCopiedBank] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const t = UI_TEXT[lang].cart;
  const subtotal = cart.reduce((sum, entry) => sum + entry.item.priceLkr * entry.quantity, 0);
  const needsDelivery = cart.some((entry) => entry.item.deliveryRequired);
  const requiresCourierAddress = needsDelivery && details.deliveryMethod === 'courier';
  const deliveryFee =
    requiresCourierAddress && subtotal > 0 && subtotal < SITE_CONFIG.freeDeliveryThresholdLkr
      ? SITE_CONFIG.deliveryFeeLkr
      : 0;
  const total = subtotal + deliveryFee;

  const handleCopyBank = async () => {
    const acc = SITE_CONFIG.bankAccounts[0];
    const text = `${acc.bankName}\nAccount Name: ${acc.accountName}\nAccount No: ${acc.accountNumber}\nBranch: ${acc.branch}`;
    try {
      await navigator.clipboard.writeText(text);
      setError('');
      setCopiedBank(true);
      setTimeout(() => setCopiedBank(false), 2000);
    } catch {
      setError(t.errClipboard);
    }
  };

  const validateAndBuildMessage = (): string | null => {
    if (!details.customerName.trim() || !details.phone.trim()) {
      setError(t.errNamePhone);
      return null;
    }
    if (!isValidPhoneNumber(details.phone)) {
      setError(t.errPhoneInvalid);
      return null;
    }
    if (requiresCourierAddress && !details.address.trim()) {
      setError(t.errAddress);
      return null;
    }
    setError('');
    return buildWhatsAppOrderMessage(cart, subtotal, deliveryFee, total, details, lang);
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const message = validateAndBuildMessage();
    if (!message) return;
    trackEvent('begin_checkout', { value: total, currency: 'LKR', items_count: cart.length });
    trackEvent('order_request', { value: total, fulfillment: needsDelivery ? details.deliveryMethod : 'digital' });
    trackEvent('whatsapp_click', { source: 'cart_checkout' });
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const handleCopyOrder = async () => {
    const message = validateAndBuildMessage();
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2500);
    } catch {
      setError(t.errClipboard);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-[#F7F9F8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#254336]/15 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#254336]" />
            <h2 id="cart-drawer-title" className="text-lg font-bold text-[#1E2421]">{t.title}</h2>
            <span className="rounded-full bg-[#E6EFEA] px-2.5 py-0.5 text-xs font-semibold text-[#254336]">
              {cart.reduce((s, c) => s + c.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-800"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="mb-3 h-12 w-12 text-amber-700/40" />
              <p className="text-base font-semibold text-stone-700">{t.emptyTitle}</p>
              <p className="mt-1 text-sm text-stone-500">{t.emptySub}</p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-3">
                {cart.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-amber-900/10 bg-white p-3.5 shadow-xs"
                  >
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-stone-900">
                        {lang === 'si' ? item.titleSi : item.titleEn}
                      </h3>
                      <p className="text-xs text-stone-500">
                        {formatLkr(item.priceLkr, lang)} {t.each}
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={lang === 'si' ? 'ප්‍රමාණය අඩු කරන්න' : 'Decrease quantity'}
                          className="rounded-md border border-stone-200 p-1 text-stone-600 hover:bg-stone-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-semibold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={lang === 'si' ? 'ප්‍රමාණය වැඩි කරන්න' : 'Increase quantity'}
                          className="rounded-md border border-stone-200 p-1 text-stone-600 hover:bg-stone-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-stone-400 hover:text-red-600"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <span className="text-sm font-bold text-amber-800">
                        {formatLkr(item.priceLkr * quantity, lang)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="rounded-xl border border-amber-900/10 bg-white p-4 space-y-2 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>{t.subtotal}</span>
                  <span>{formatLkr(subtotal, lang)}</span>
                </div>
                {needsDelivery && (
                  <div className="flex justify-between text-stone-600">
                    <span>{t.delivery}</span>
                    <span>
                      {details.deliveryMethod === 'office_pickup' ? (
                        <span className="font-semibold text-[#203E32]">
                          {lang === 'si' ? 'කාර්යාලයෙන් (නොමිලේ)' : 'Office Pickup (Free)'}
                        </span>
                      ) : deliveryFee === 0 ? (
                        <span className="font-semibold text-emerald-700">{t.free}</span>
                      ) : (
                        formatLkr(deliveryFee, lang)
                      )}
                    </span>
                  </div>
                )}
                {requiresCourierAddress && deliveryFee > 0 && (
                  <p className="text-xs text-[#8C6A38]">
                    {lang === 'si'
                      ? `රු. ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()}${t.freeHint}`
                      : `${t.freeHint} ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()}`}
                  </p>
                )}
                <div className="flex justify-between border-t border-stone-100 pt-2 text-base font-bold text-stone-900">
                  <span>{t.total}</span>
                  <span className="text-amber-800">{formatLkr(total, lang)}</span>
                </div>
              </div>

              {/* Bank Deposit Info */}
              <div className="rounded-xl border border-emerald-800/20 bg-emerald-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-950">
                    <Building2 className="h-4 w-4 text-emerald-700" />
                    <span>{t.bankTitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyBank}
                    className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-emerald-800 shadow-xs hover:bg-emerald-100"
                  >
                    {copiedBank ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedBank ? t.copiedBtn : t.copyBtn}
                  </button>
                </div>
                {SITE_CONFIG.bankAccounts.map((acc, idx) => (
                  <div key={idx} className="mt-2 space-y-0.5 text-xs text-emerald-900">
                    <p className="font-semibold">{acc.bankName}</p>
                    <p>{t.accName}: {acc.accountName}</p>
                    <p>{t.accNo}: {acc.accountNumber}</p>
                    <p>{t.branch}: {acc.branch}</p>
                  </div>
                ))}
              </div>

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handleWhatsAppCheckout} className="space-y-3">
                <h3 className="text-sm font-bold text-stone-900">{t.formTitle}</h3>

                {error && (
                  <div className="rounded-lg bg-red-50 p-2.5 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="cart-customer-name" className="mb-1 block text-xs font-semibold text-stone-700">
                    {t.nameLabel}
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    required
                    value={details.customerName}
                    onChange={(e) => setDetails({ ...details, customerName: e.target.value })}
                    placeholder={t.namePlaceholder}
                    className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cart-customer-phone" className="mb-1 block text-xs font-semibold text-stone-700">
                    {t.phoneLabel}
                  </label>
                  <input
                    id="cart-customer-phone"
                    type="tel"
                    required
                    value={details.phone}
                    onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                    placeholder="077 XXX XXXX"
                    className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>

                {needsDelivery && (
                  <div className="space-y-3">
                    <div>
                      <span className="mb-1 block text-xs font-semibold text-stone-700">
                        {lang === 'si' ? 'ලබාගැනීමේ ක්‍රමය' : 'Fulfillment Method'}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setDetails({ ...details, deliveryMethod: 'courier' })}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                            details.deliveryMethod === 'courier'
                              ? 'border-[#203E32] bg-[#E6EFEA] text-[#142A21]'
                              : 'border-stone-200 bg-white text-stone-600'
                          }`}
                        >
                          {lang === 'si' ? 'කුරියර් සේවාව' : 'Courier Delivery'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDetails({ ...details, deliveryMethod: 'office_pickup' })}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                            details.deliveryMethod === 'office_pickup'
                              ? 'border-[#203E32] bg-[#E6EFEA] text-[#142A21]'
                              : 'border-stone-200 bg-white text-stone-600'
                          }`}
                        >
                          {lang === 'si' ? 'කාර්යාලයෙන් (Maharagama)' : 'Office Pickup'}
                        </button>
                      </div>
                    </div>

                    {requiresCourierAddress && (
                      <div>
                        <label htmlFor="cart-customer-address" className="mb-1 block text-xs font-semibold text-stone-700">
                          {t.addressLabel}
                        </label>
                        <textarea
                          id="cart-customer-address"
                          rows={2}
                          required
                          value={details.address}
                          onChange={(e) => setDetails({ ...details, address: e.target.value })}
                          placeholder={t.addressPlaceholder}
                          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-[#203E32] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    {t.paymentLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDetails({ ...details, paymentMethod: 'bank_deposit' })}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                        details.paymentMethod === 'bank_deposit'
                          ? 'border-amber-700 bg-amber-50 text-amber-900'
                          : 'border-stone-200 bg-white text-stone-600'
                      }`}
                    >
                      {t.bankTransfer}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetails({ ...details, paymentMethod: 'pay_at_office' })}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                        details.paymentMethod === 'pay_at_office'
                          ? 'border-amber-700 bg-amber-50 text-amber-900'
                          : 'border-stone-200 bg-white text-stone-600'
                      }`}
                    >
                      {t.payAtOffice}
                    </button>
                  </div>
                </div>

                {details.paymentMethod === 'bank_deposit' && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-stone-700">
                      {t.refLabel}
                    </label>
                    <input
                      type="text"
                      value={details.bankReference}
                      onChange={(e) => setDetails({ ...details, bankReference: e.target.value })}
                      placeholder={t.refPlaceholder}
                      className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-amber-700 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    {t.notesLabel}
                  </label>
                  <input
                    type="text"
                    value={details.notes}
                    onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                    placeholder={t.notesPlaceholder}
                    className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#203E32]/15 bg-white p-4 space-y-2">
            <p className="text-[11px] text-stone-500 text-center">
              {lang === 'si'
                ? 'මෙය ඇණවුම් ඉල්ලීමකි. ගෙවීම් තහවුරු කිරීමෙන් පසු ඇණවුම ස්ථිර කෙරේ.'
                : 'Submitting sends an order inquiry via WhatsApp; order is confirmed after payment verification.'}
            </p>
            <button
              type="submit"
              form="checkout-form"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#203E32] px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#142A21]"
            >
              <MessageCircle className="h-5 w-5" />
              {t.submitWhatsApp} ({formatLkr(total, lang)})
            </button>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopyOrder}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                {copiedMsg ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedMsg ? t.copiedOrder : t.copyOrder}
              </button>
              <button
                type="button"
                onClick={onClearCart}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                {t.clearCart}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
