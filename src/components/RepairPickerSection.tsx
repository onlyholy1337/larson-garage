import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PICKER_CAR_CLASSES,
  PICKER_PARTS_OPTIONS,
  PICKER_PROBLEMS,
} from '../data/larsonData';

interface RepairPickerSectionProps {
  onOpenBooking: (presetService?: string, presetPrice?: string) => void;
}

function formatRub(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(Math.round(amount / 100) * 100);
}

export default function RepairPickerSection({
  onOpenBooking,
}: RepairPickerSectionProps) {
  const [problemId, setProblemId] = useState(PICKER_PROBLEMS[0].id);
  const [carClassId, setCarClassId] = useState(PICKER_CAR_CLASSES[1].id);
  const [partsId, setPartsId] = useState(PICKER_PARTS_OPTIONS[0].id);

  const selectedProblem =
    PICKER_PROBLEMS.find((p) => p.id === problemId) ?? PICKER_PROBLEMS[0];
  const selectedClass =
    PICKER_CAR_CLASSES.find((c) => c.id === carClassId) ?? PICKER_CAR_CLASSES[1];
  const selectedParts =
    PICKER_PARTS_OPTIONS.find((p) => p.id === partsId) ?? PICKER_PARTS_OPTIONS[0];

  const estimatedPrice = useMemo(() => {
    if (selectedProblem.id === 'prebuy') {
      return 2000;
    }
    return selectedProblem.basePrice * selectedClass.multiplier + selectedParts.extra;
  }, [selectedProblem, selectedClass, selectedParts]);

  const priceDisplay =
    selectedProblem.id === 'prebuy'
      ? '2 000'
      : `от ${formatRub(estimatedPrice)}`;

  return (
    <section id="picker" className="py-14 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0B0B0D] p-6 sm:p-10 lg:p-14">
          {/* Subtle atmospheric low-key engine texture on right */}
          <img
            src="images/picker-bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-right opacity-40 lg:w-[68%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/92 to-[#0B0B0D]/55"
          />

          <div className="relative z-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Interactive Questions */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-5 bg-[#E5A924]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B909B]">
                  Три вопроса
                </span>
              </div>

              <h2 className="font-display mt-3 text-[54px] text-white sm:text-[74px] lg:text-[88px]">
                ПОДБОР РЕМОНТА
              </h2>

              <p className="mt-3 max-w-[460px] text-[14.5px] leading-[1.55] text-[#9FA3AC]">
                Отметьте задачу, тип автомобиля и вопрос с запчастями. Получите ориентир по бюджету до визита в сервис.
              </p>

              {/* Q1 */}
              <div className="mt-8">
                <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8B909B]">
                  1. Что нужно сделать
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PICKER_PROBLEMS.map((opt) => {
                    const active = opt.id === problemId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setProblemId(opt.id)}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-medium transition-all ${
                          active
                            ? 'border-white bg-white text-[#08080A]'
                            : 'border-white/20 bg-[#030304]/60 text-[#C3C5CA] hover:border-white/45 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Q2 */}
              <div className="mt-6">
                <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8B909B]">
                  2. Автомобиль
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PICKER_CAR_CLASSES.map((opt) => {
                    const active = opt.id === carClassId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCarClassId(opt.id)}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-medium transition-all ${
                          active
                            ? 'border-white bg-white text-[#08080A]'
                            : 'border-white/20 bg-[#030304]/60 text-[#C3C5CA] hover:border-white/45 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Q3 */}
              <div className="mt-6">
                <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8B909B]">
                  3. Запчасти и расходники
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PICKER_PARTS_OPTIONS.map((opt) => {
                    const active = opt.id === partsId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPartsId(opt.id)}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-medium transition-all ${
                          active
                            ? 'border-white bg-white text-[#08080A]'
                            : 'border-white/20 bg-[#030304]/60 text-[#C3C5CA] hover:border-white/45 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Result Price Readout */}
            <div className="flex flex-col items-start lg:col-span-5 lg:items-end lg:text-right">
              <div className="text-[15px] font-medium text-[#C3C5CA]">
                {selectedProblem.serviceTitle}
              </div>

              <div className="font-display mt-2 flex items-baseline gap-2.5 text-[72px] text-white sm:text-[96px] xl:text-[108px]">
                <span>{priceDisplay}</span>
                <span className="text-[#E5A924]">₽</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13.5px] text-[#B8BCC6] lg:justify-end">
                <span>Срок: {selectedProblem.timeText}</span>
                <span>·</span>
                <span>{selectedProblem.warrantyText}</span>
              </div>

              <p className="mt-2 max-w-[360px] text-[12.5px] text-[#8B909B]">
                {selectedParts.note}
              </p>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking(
                    `${selectedProblem.serviceTitle} (${selectedClass.label}, ${selectedParts.label})`,
                    `${priceDisplay} ₽`
                  )
                }
                className="cursor-pointer group mt-7 inline-flex items-center gap-3 rounded-full bg-[#E5A924] py-2.5 pl-6 pr-2.5 text-[15px] font-bold text-[#08080A] transition-colors hover:bg-[#F0BA3E]"
              >
                <span>Записаться с расчётом</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#08080A]/12 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
