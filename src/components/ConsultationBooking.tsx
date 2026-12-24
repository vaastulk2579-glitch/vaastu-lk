import React, { useState, useEffect } from 'react';
import { Calendar, MessageCircle, CheckCircle2, FileText } from 'lucide-react';
import { UI_TEXT, type Language } from '../data/translations';
import { getWhatsAppUrl, isValidPhoneNumber } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export interface SelectedBookingService {
  serviceName: string;
  prefillNotes?: string;
  nonce: number;
}

interface ConsultationBookingProps {
  lang: Language;
  selectedBookingService?: SelectedBookingService | null;
}

export const ConsultationBooking: React.FC<ConsultationBookingProps> = ({
  lang,
  selectedBookingService,
}) => {
  const t = UI_TEXT[lang].booking;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState<string>(t.services[0]);
  const [propertyType, setPropertyType] = useState<string>(t.properties[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [consultationMode, setConsultationMode] = useState<'online' | 'office' | 'site_visit'>('online');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    setServiceType(UI_TEXT[lang].booking.services[0]);
    setPropertyType(UI_TEXT[lang].booking.properties[0]);
  }, [lang]);

  useEffect(() => {
    if (!selectedBookingService) return;
    setServiceType(selectedBookingService.serviceName);
    if (selectedBookingService.prefillNotes) {
      setNotes(selectedBookingService.prefillNotes);
    }
  }, [selectedBookingService]);

  const serviceOptions: string[] =
    selectedBookingService &&
    !(t.services as readonly string[]).includes(selectedBookingService.serviceName)
      ? [selectedBookingService.serviceName, ...t.services]
      : [...t.services];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isSi = lang === 'si';
    if (!name.trim() || !phone.trim()) {
      setFormError(UI_TEXT[lang].cart.errNamePhone);
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setFormError(UI_TEXT[lang].cart.errPhoneInvalid);
      return;
    }
    setFormError('');
    const modeLabel =
      consultationMode === 'online'
        ? isSi
          ? 'Online (Zoom / WhatsApp)'
          : 'Online (Zoom / WhatsApp)'
        : consultationMode === 'office'
          ? isSi
            ? 'මහරගම කාර්යාලයේදී (Office)'
            : 'Maharagama Office Consultation'
          : isSi
            ? 'ස්ථානීය පරීක්ෂාව (Site Visit — අමතර ගාස්තු අදාළ වේ)'
            : 'On-Site Visit (Additional site visit charge applies)';

    const lines = [
      isSi
        ? '*නව වාස්තු උපදේශන ඉල්ලීමක් (Consultation Request)*'
        : '*New Vaastu Consultation Request*',
      '--------------------------------',
      `• ${isSi ? 'නම' : 'Name'}: ${name.trim()}`,
      `• ${isSi ? 'දුරකථන / WhatsApp' : 'Phone / WhatsApp'}: ${phone.trim()}`,
      `• ${isSi ? 'සේවාව' : 'Service'}: ${serviceType}`,
      `• ${isSi ? 'උපදේශන ක්‍රමය' : 'Consultation Mode'}: ${modeLabel}`,
      `• ${isSi ? 'දේපළ වර්ගය' : 'Property Type'}: ${propertyType}`,
      preferredDate ? `• ${isSi ? 'කැමති දිනය' : 'Preferred Date'}: ${preferredDate}` : '',
      location ? `• ${isSi ? 'ප්‍රදේශය / නගරය' : 'Location'}: ${location.trim()}` : '',
      notes ? `• ${isSi ? 'විස්තර' : 'Notes'}: ${notes.trim()}` : '',
      '',
      isSi
        ? '_සටහන: මෙය වේලාවක් වෙන්කරවා ගැනීමේ ඉල්ලීමක් පමණි. කාර්යාලයෙන් තහවුරු කිරීමෙන් පසු දිනය ස්ථිර කෙරේ._'
        : '_Note: This is a booking request; your appointment is confirmed after office verification._',
    ].filter(Boolean);

    trackEvent('consultation_inquiry', { mode: consultationMode });
    trackEvent('whatsapp_click', { source: 'consultation_booking' });
    window.open(getWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6EFEA] px-3.5 py-1 text-xs font-bold text-[#254336]">
              <Calendar className="h-3.5 w-3.5" />
              {t.badge}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#1E2421] sm:text-4xl">{t.title}</h2>
            <p className="text-base leading-relaxed text-stone-600">{t.subtitle}</p>
            <ul className="space-y-3 text-sm text-stone-700">
              {t.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#254336]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#254336]/15 bg-[#F7F9F8] p-6 shadow-sm sm:p-8 space-y-4"
            >
              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {formError}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-name" className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.nameLabel}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="booking-phone" className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.phoneLabel}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="077 XXX XXXX"
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-service" className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.serviceLabel}
                  </label>
                  <select
                    id="booking-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  >
                    {serviceOptions.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="booking-property" className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.propertyLabel}
                  </label>
                  <select
                    id="booking-property"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  >
                    {t.properties.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-date" className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.dateLabel}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="booking-location" className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.locationLabel}
                  </label>
                  <input
                    id="booking-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-bold text-stone-700">
                  {lang === 'si' ? 'උපදේශන ක්‍රමය (Consultation Format)' : 'Consultation Format'}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'online', si: 'Online (Zoom/WA)', en: 'Online (Zoom/WA)' },
                      { id: 'office', si: 'මහරගම කාර්යාලය', en: 'Maharagama Office' },
                      { id: 'site_visit', si: 'Site Visit', en: 'On-Site Visit' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setConsultationMode(m.id)}
                      className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                        consultationMode === m.id
                          ? 'border-[#203E32] bg-[#E6EFEA] text-[#142A21]'
                          : 'border-stone-300 bg-white text-stone-600 hover:border-[#203E32]/40'
                      }`}
                    >
                      {lang === 'si' ? m.si : m.en}
                    </button>
                  ))}
                </div>
                {consultationMode === 'site_visit' && (
                  <p className="mt-1.5 text-[11px] font-medium text-[#8C6A38]">
                    {lang === 'si'
                      ? '* ස්ථානීය පරීක්ෂාවන් සඳහා දුර සහ ස්ථානය අනුව අමතර Site Visit ගාස්තුවක් අදාළ වේ.'
                      : '* An additional site visit charge applies based on property location and distance.'}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-[#203E32]/15 bg-[#E6EFEA]/60 p-3.5 text-xs text-stone-700">
                <div className="flex items-start gap-2.5">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#203E32]" />
                  <div className="space-y-1">
                    <p className="font-bold text-[#142A21]">
                      {lang === 'si'
                        ? 'නිවාස සැලසුම (Floor Plan) එවන ආකාරය'
                        : 'How to Send Your Floor Plan'}
                    </p>
                    <p className="leading-relaxed text-stone-600">
                      {lang === 'si'
                        ? 'පහත බොත්තම ඔබා WhatsApp chat එක විවෘත වූ පසු, ඔබගේ නිවාස සැලසුම (PDF හෝ ඡායාරූපය) එම WhatsApp chat එක තුළම අමුණා (Attach කර) එවන්න. වෙබ් අඩවිය හරහා ගොනු upload කිරීමක් සිදු නොවේ.'
                        : 'Files are not uploaded through this website. After clicking the button below to open WhatsApp, simply attach and send your floor plan (PDF or photo) directly inside the WhatsApp chat.'}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="booking-notes" className="mb-1.5 block text-xs font-bold text-stone-700">
                  {t.notesLabel}
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="levo-btn flex w-full items-center justify-center gap-2 rounded-xl bg-[#203E32] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#142A21]"
              >
                <MessageCircle className="h-5 w-5" />
                {t.submit}
              </button>
              <p className="text-center text-[11px] text-stone-500">
                {lang === 'si'
                  ? 'මෙය වේලාවක් වෙන්කරවා ගැනීමේ ඉල්ලීමක් පමණි. කාර්යාලයෙන් තහවුරු කිරීමෙන් පසු දිනය ස්ථිර කෙරේ.'
                  : 'Submitting sends a booking request via WhatsApp; appointments are confirmed after office verification.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
