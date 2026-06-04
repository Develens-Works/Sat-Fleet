import { toFaDigits } from "@/utils/format";
import { useTranslation } from "react-i18next";
import { FaArrowTrendUp } from "react-icons/fa6";

interface SimpleCardProps {
  cardCount: string;
  cardName: string;
  desc?: string;
  cardIcon: React.ReactNode;
}

export default function SimpleCard({
  cardCount,
  cardName,
  cardIcon,
  desc,
}: SimpleCardProps) {
  const { i18n } = useTranslation();

  return (
    <div
      className="
        group relative overflow-hidden
        w-full rounded-2xl
        border border-slate-200/80 dark:border-slate-700
        bg-white/90 dark:bg-slate-900/80
        backdrop-blur-sm
        shadow-sm hover:shadow-lg
        transition-all duration-300
        hover:-translate-y-1
      "
    >
      {/* Accent line */}
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-sky-500 to-cyan-400" />

      <div className="flex items-center justify-between p-2">
        {/* Content */}
        <div className="flex flex-col gap-3 flex-1">
          {/* Title */}
          <span className="text-sm md:text-base font-medium text-slate-500 dark:text-slate-400">
            {cardName}
          </span>

          {/* Count */}
          <div className="flex items-end gap-2">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {toFaDigits(cardCount)}
            </h3>
          </div>

          {/* Description / Trend */}
          {desc && (
            <div
              className="
                inline-flex items-center gap-2
                text-xs md:text-sm
                text-emerald-600 dark:text-emerald-400
                font-medium
              "
            >
              <span className="rounded-full bg-emerald-100 dark:bg-emerald-900/40 p-1">
                <FaArrowTrendUp className="text-[10px]" />
              </span>

              <span>{toFaDigits(desc)}</span>
            </div>
          )}
        </div>

        {/* Icon */}
        <div
          className={`
            shrink-0 rounded-2xl
            bg-sky-100 dark:bg-sky-900/30
            text-sky-600 dark:text-sky-400
            p-4 md:p-5
            text-2xl md:text-3xl
            transition-transform duration-300
            group-hover:scale-110
            ${
              i18n.language === "en"
                ? "ml-4"
                : "mr-4"
            }
          `}
        >
          {cardIcon}
        </div>
      </div>
    </div>
  );
}
