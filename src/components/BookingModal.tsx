import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, PhoneCall, Send, X } from 'lucide-react';
import { EDITORIAL_SERVICES, SITE_INFO } from '../data/larsonData';

export interface StoredBooking {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  carModel: string;
  service: string;
  priceHint: string;
  comment: string;
  status: 'new' | 'confirmed' | 'done';
}

export const BOOKINGS_STORAGE_KEY = 'larson_garage_bookings_v1';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  initialPrice?: string;
  onClose: () => void;
}

export default function BookingModal({
  isOpen,
  initialService,
  initialPrice,
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [service, setService] = useState(
    initialService || EDITORIAL_SERVICES[0].title
  );
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState<StoredBooking | null>(null);

  useEffect(() => {
    if (isOpen) {
      setService(initialService || EDITORIAL_SERVICES[0].title);
      setSubmitted(null);
    }
  }, [isOpen, initialService]);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!phone.trim()) return;

    const record: StoredBooking = {
      id: `lg-${Date.now()}`,
      createdAt: new Date().toISOString(),
      name: name.trim() || 'Автовладелец',
      phone: phone.trim(),
      carModel: carModel.trim() || 'Не указан',
      service: service.trim(),
      priceHint: initialPrice || 'после осмотра',
      comment: comment.trim(),
      status: 'new',
    };

    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      const list: StoredBooking[] = raw ? JSON.parse(raw) : [];
      list.unshift(record);
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota issues on strict browsers
    }

    setSubmitted(record);
  }

  function resetAndClose() {
    setSubmitted(null);
    setName('');
    setPhone('');
    setCarModel('');
    setComment('');
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-[540px] rounded-[26px] border border-white/15 bg-[#0B0B0D] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5A924]">
              {SITE_INFO.brand} · {SITE_INFO.address}
            </div>
            <h3 className="font-display mt-1 text-[44px] leading-none text-white sm:text-[52px]">
              ЗАПИСЬ В БОКС
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Закрыть форму записи"
            className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#E5A924]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-semibold">Заявка принята</span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[#D5D8DF]">
                Выбранная работа: <strong className="text-white">{submitted.service}</strong>. Мастер свяжется по номеру{' '}
                <strong className="text-white">{submitted.phone}</strong> в рабочее время бокса.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_INFO.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E5A924] px-5 py-2.5 text-[14px] font-bold text-[#08080A] hover:bg-[#F0BA3E]"
              >
                <Send className="h-4 w-4" />
                <span>Продублировать в Telegram</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[14px] font-medium text-white hover:border-[#E5A924]"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Позвонить {SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#9FA3AC]">
                Услуга или задача
              </label>
              <input
                type="text"
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
                className="w-full rounded-xl border border-white/15 bg-[#030304] px-4 py-3 text-[14.5px] text-white outline-none focus:border-[#E5A924]"
              />
              {initialPrice && (
                <div className="mt-1 text-[12px] text-[#E5A924]">
                  Ориентир: {initialPrice}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#9FA3AC]">
                  Телефон *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+7 999 000-00-00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#030304] px-4 py-3 text-[14.5px] text-white placeholder-[#5F646F] outline-none focus:border-[#E5A924]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#9FA3AC]">
                  Ваше имя
                </label>
                <input
                  type="text"
                  placeholder="Алексей"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#030304] px-4 py-3 text-[14.5px] text-white placeholder-[#5F646F] outline-none focus:border-[#E5A924]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#9FA3AC]">
                Марка, модель или VIN (для подбора запчастей)
              </label>
              <input
                type="text"
                placeholder="Например: Skoda Octavia 1.4 TSI, 2018"
                value={carModel}
                onChange={(e) => setCarModel(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#030304] px-4 py-3 text-[14.5px] text-white placeholder-[#5F646F] outline-none focus:border-[#E5A924]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-[#9FA3AC]">
                Удобный день или комментарий
              </label>
              <textarea
                rows={2}
                placeholder="Стучит справа на кочках, нужна диагностика и запчасти"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#030304] px-4 py-2.5 text-[14.5px] text-white placeholder-[#5F646F] outline-none focus:border-[#E5A924]"
              />
            </div>

            <button
              type="submit"
              className="cursor-pointer mt-2 w-full rounded-full bg-[#E5A924] py-3.5 text-[15px] font-bold text-[#08080A] transition-colors hover:bg-[#F0BA3E]"
            >
              Отправить заявку
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
