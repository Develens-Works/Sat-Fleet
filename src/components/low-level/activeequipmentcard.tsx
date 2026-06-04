import { IoLocationOutline } from "react-icons/io5";
import { FaGasPump } from "react-icons/fa6";
import { toFaDigits } from "@/utils/format";

interface SimpleCardProps {
  status: string;
  title: string;
  image: string;
  type: string;
  location: string;
  fuelrange: string;
}

export default function ActiveEquipmentCard({
  status,
  title,
  image,
  type,
  location,
  fuelrange,
}: SimpleCardProps) {
  const isActive = status === "فعال";
  const isRepair = /تعمیر/i.test(status);

  const percent = (() => {
    const n = parseInt(fuelrange.replace("%", ""), 10);
    if (Number.isNaN(n)) return 0;
    return Math.min(100, Math.max(0, n));
  })();

  const badgeCls = isActive
    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
    : isRepair
    ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
    : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400";

  const progressColor =
    percent > 60
      ? "bg-emerald-500"
      : percent > 30
      ? "bg-amber-500"
      : "bg-rose-500";

  return (
    <div
      className="
        group relative overflow-hidden
        rounded-2xl border border-slate-200/80
        dark:border-slate-700
        bg-white/90 dark:bg-slate-900/80
        backdrop-blur-sm
        shadow-sm hover:shadow-xl
        transition-all duration-300
        hover:-translate-y-1
        p-4
      "
    >
      {/* Top Accent */}
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-cyan-500 to-sky-500" />

      <div className="flex gap-4">
        {/* Image */}
        <div className="relative shrink-0">
          {image ? (
            <img
              src={image}
              alt={title}
              className="
                w-24 h-24 rounded-2xl object-cover
                border border-slate-200
                dark:border-slate-700
              "
            />
          ) : (
            <div className="w-24 h-24 rounded-2xl bg-slate-100 dark:bg-slate-800" />
          )}

          {/* Status dot */}
          <span
            className={`
              absolute bottom-1 right-1
              w-3 h-3 rounded-full ring-2 ring-white dark:ring-slate-900
              ${
                isActive
                  ? "bg-emerald-500"
                  : isRepair
                  ? "bg-amber-500"
                  : "bg-rose-500"
              }
            `}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-base md:text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">
                {toFaDigits(title)}
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 truncate">
                {toFaDigits(type)}
              </p>
            </div>

            <span
              className={`
                px-3 py-1 rounded-full
                text-xs font-medium whitespace-nowrap
                ${badgeCls}
              `}
            >
              {status}
            </span>
          </div>

          {/* Meta */}
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-300">
            <div className="flex items-center gap-1.5">
              <IoLocationOutline className="text-sky-500" />
              <span className="truncate">
                {toFaDigits(location)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <FaGasPump className="text-amber-500" />
              <span>
                {toFaDigits(fuelrange)}
              </span>
            </div>
          </div>

          {/* Fuel Progress */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>میزان سوخت</span>
              <span>{toFaDigits(fuelrange)}</span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                className={`
                  h-full rounded-full transition-all duration-500
                  ${progressColor}
                `}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
