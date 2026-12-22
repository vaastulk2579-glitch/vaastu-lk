import React, { useState, useEffect } from 'react';
import { Calendar, MessageCircle, CheckCircle2 } from 'lucide-react';
import { UI_TEXT, type Language } from '../data/translations';
import { getWhatsAppUrl } from '../utils/whatsapp';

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
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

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
    const lines = [
      isSi
        ? '*නව වාස්තු උපදේශන වෙන්කරවා ගැනීමක් (Consultation Booking)*'
        : '*New Vaastu Consultation Booking*',
      '--------------------------------',
      `• ${isSi ? 'නම' : 'Name'}: ${name}`,
      `• ${isSi ? 'දුරකථන / WhatsApp' : 'Phone / WhatsApp'}: ${phone}`,
      `• ${isSi ? 'සේවාව' : 'Service'}: ${serviceType}`,
      `• ${isSi ? 'දේපළ වර්ගය' : 'Property Type'}: ${propertyType}`,
      preferredDate ? `• ${isSi ? 'කැමති දිනය' : 'Preferred Date'}: ${preferredDate}` : '',
      location ? `• ${isSi ? 'ප්‍රදේශය / නගරය' : 'Location'}: ${location}` : '',
      notes ? `• ${isSi ? 'විස්තර' : 'Notes'}: ${notes}` : '',
    ].filter(Boolean);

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
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.phoneLabel}
                  </label>
                  <input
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
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.serviceLabel}
                  </label>
                  <select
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
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.propertyLabel}
                  </label>
                  <select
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
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.dateLabel}
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-stone-700">
                    {t.locationLabel}
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-stone-700">
                  {t.notesLabel}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-amber-700 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="levo-btn flex w-full items-center justify-center gap-2 rounded-xl bg-[#254336] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1B3429]"
              >
                <MessageCircle className="h-5 w-5" />
                {t.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
