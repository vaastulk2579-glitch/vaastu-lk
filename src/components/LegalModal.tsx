import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText, Truck, AlertTriangle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { Language } from '../data/translations';

export type LegalDocType = 'privacy' | 'terms' | 'delivery' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
  lang: Language;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose, lang }) => {
  const isSi = lang === 'si';

  useEffect(() => {
    if (!docType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const meta = {
    privacy: {
      icon: <ShieldCheck className="h-5 w-5 text-[#B3D2C4]" />,
      titleSi: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය (කෙටුම්පත)',
      titleEn: 'Privacy Policy (Draft)',
    },
    terms: {
      icon: <FileText className="h-5 w-5 text-[#B3D2C4]" />,
      titleSi: 'නියමයන් සහ කොන්දේසි (කෙටුම්පත)',
      titleEn: 'Terms & Conditions (Draft)',
    },
    delivery: {
      icon: <Truck className="h-5 w-5 text-[#B3D2C4]" />,
      titleSi: 'බෙදාහැරීමේ සහ මුදල් ආපසු ගෙවීමේ ප්‍රතිපත්තිය (කෙටුම්පත)',
      titleEn: 'Delivery & Refund Policy (Draft)',
    },
  }[docType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 bg-[#1A2F26] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#254336]">
              {meta.icon}
            </div>
            <h2 id="legal-modal-title" className="text-base font-extrabold">
              {isSi ? meta.titleSi : meta.titleEn}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-300 hover:bg-white/10 hover:text-white"
            aria-label={isSi ? 'වසන්න' : 'Close legal policy'}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm leading-relaxed text-stone-700">
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs font-semibold text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>
              {isSi
                ? 'සටහන: මෙය හිමිකරුගේ අනුමැතිය සඳහා සකස් කළ කෙටුම්පතකි. [වරහන්] තුළ ඇති විස්තර ප්‍රකාශයට පත් කිරීමට පෙර තහවුරු කළ යුතුය.'
                : 'Draft Notice: This policy is a draft pending business owner approval. Bracketed items [...] must be confirmed before final publication.'}
            </span>
          </div>

          {docType === 'privacy' && (
            <div className="space-y-4">
              <p>
                {isSi
                  ? `Vaastu.lk (${SITE_CONFIG.brandTaglineSi}) ඔබේ පෞද්ගලික තොරතුරු ආරක්ෂා කිරීමට කැපවී සිටී.`
                  : `Vaastu.lk (${SITE_CONFIG.brandTaglineEn}) is committed to protecting your personal information.`}
              </p>
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '1. අප රැස් කරන තොරතුරු' : '1. Information We Collect'}
                </h3>
                <p className="mt-1">
                  {isSi
                    ? 'ඇණවුම් කිරීමේදී හෝ උපදේශන වෙන්කරවා ගැනීමේදී ඔබ ලබාදෙන නම, දුරකථන/WhatsApp අංකය, ලිපිනය සහ බැංකු තැන්පතු යොමු අංකය ඔබේ සේවා ඉල්ලීම සම්පූර්ණ කිරීම සඳහා පමණක් භාවිත කෙරේ.'
                    : 'Name, phone/WhatsApp number, delivery address, and optional bank reference details entered during checkout or consultation booking are used solely to prepare your WhatsApp order/booking message and fulfill your request.'}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '2. දත්ත ගබඩා කිරීම සහ තෙවන පාර්ශව' : '2. Data Storage & Third Parties'}
                </h3>
                <p className="mt-1">
                  {isSi
                    ? 'සාප්පු කරත්තය (Cart) සහ භාෂා තේරීම ඔබේ බ්‍රව්සරයේ localStorage තුළ සුරැකේ. ඇණවුම් සහ උපදේශන ඉල්ලීම් WhatsApp හරහා යවනු ලැබේ. [දත්ත රඳවා ගැනීමේ කාලසීමාව හිමිකරු විසින් තහවුරු කළ යුතුය].'
                    : 'Cart items and language preferences are stored locally in your browser (localStorage). Order and booking requests are transmitted directly via WhatsApp. [Data retention period to be confirmed by owner].'}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '3. සම්බන්ධ වීම' : '3. Contact for Privacy Inquiries'}
                </h3>
                <p className="mt-1">
                  {SITE_CONFIG.contact.email} • {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </div>
          )}

          {docType === 'terms' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '1. සේවා සහ ප්‍රකාශන' : '1. Services & Publications'}
                </h3>
                <p className="mt-1">
                  {isSi
                    ? 'Vaastu.lk හරහා ඉදිරිපත් කරන පොත්, ඩිජිටල් සඟරා, Online පාඨමාලා සහ වාස්තු උපදේශන සේවා J. ගොඩකන්ද ආරච්චි මහතාගේ සහ Vaastu.lk හි බුද්ධිමය දේපළ වේ.'
                    : 'All books, digital magazines, online courses, and consultation services offered on Vaastu.lk are the intellectual property of J. Godakanda Arachchi / Vaastu.lk.'}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '2. මිල ගණන් සහ ගෙවීම්' : '2. Pricing & Payments'}
                </h3>
                <p className="mt-1">
                  {isSi
                    ? 'සියලු මිල ගණන් ශ්‍රී ලංකා රුපියල් (LKR) වලින් දක්වා ඇත. ඇණවුම් සහ උපදේශන වේලාවන් WhatsApp හරහා තහවුරු කිරීමෙන් පසු සම්පූර්ණ කෙරේ. [අමතර නියමයන් හිමිකරු විසින් තහවුරු කළ යුතුය].'
                    : 'All prices are listed in Sri Lankan Rupees (LKR). Orders and appointments are confirmed via WhatsApp upon verification of payment or office booking. [Additional service terms to be confirmed by owner].'}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '3. උපදේශන වගකීම් සීමාව' : '3. Consultation Disclaimer'}
                </h3>
                <p className="mt-1">
                  {isSi
                    ? '[වාස්තු උපදේශන සහ ව්‍යුහාත්මක ඉදිකිරීම් අනුමැතීන් පිළිබඳ වගකීම් සීමාව හිමිකරු විසින් තහවුරු කළ යුතුය].'
                    : '[Disclaimer regarding architectural/structural engineering approvals and Vaastu advisory scope to be confirmed by owner].'}
                </p>
              </div>
            </div>
          )}

          {docType === 'delivery' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '1. කුරියර් බෙදාහැරීම (පොත් සහ මාලිමාව)' : '1. Courier Delivery (Books & Compass)'}
                </h3>
                <p className="mt-1">
                  {isSi
                    ? `රු. ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} ට අඩු ඇණවුම් සඳහා රු. ${SITE_CONFIG.deliveryFeeLkr.toLocaleString()} ක කුරියර් ගාස්තුවක් අදාළ වන අතර, රු. ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} හෝ ඊට වැඩි ඇණවුම් සඳහා දිවයින පුරා බෙදාහැරීම නොමිලේ සිදු කෙරේ.`
                    : `Orders under LKR ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} incur a courier fee of LKR ${SITE_CONFIG.deliveryFeeLkr.toLocaleString()}. Islandwide courier delivery is free for orders of LKR ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} or above.`}
                </p>
                <p className="mt-1 font-medium text-amber-900">
                  {isSi
                    ? '• ඇස්තමේන්තුගත බෙදාහැරීමේ කාලය: [බෙදාහැරීමේ දින ගණන හිමිකරු විසින් තහවුරු කළ යුතුය].'
                    : '• Estimated delivery timeframe: [Delivery timeframe in business days to be confirmed by owner].'}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '2. Online පාඨමාලා සහ උපදේශන' : '2. Online Courses & Consultations'}
                </h3>
                <p className="mt-1">
                  {isSi
                    ? 'Online පාඨමාලා සඳහා ප්‍රවේශය ගෙවීම් තහවුරු කිරීමෙන් පසු WhatsApp හරහා ලබාදේ. [උපදේශන නැවත කාලසටහන්ගත කිරීමේ නියමයන් හිමිකරු විසින් තහවුරු කළ යුතුය].'
                    : 'Online course access is provided via WhatsApp after payment confirmation. [Consultation rescheduling policy to be confirmed by owner].'}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1E2421]">
                  {isSi ? '3. මුදල් ආපසු ගෙවීම් සහ ආපසු භාරගැනීම්' : '3. Refunds, Returns & Cancellations'}
                </h3>
                <p className="mt-1 font-medium text-amber-900">
                  {isSi
                    ? '[හානි වූ පොත් හුවමාරු කිරීම, මුදල් ආපසු ගෙවීමේ කාලසීමාව සහ අවලංගු කිරීමේ කොන්දේසි හිමිකරු විසින් තහවුරු කළ යුතුය].'
                    : '[Damaged item replacement window, refund eligibility conditions, and cancellation terms to be confirmed by owner].'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
