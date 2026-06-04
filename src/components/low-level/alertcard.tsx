import { IoWarningOutline } from "react-icons/io5";
import { AiOutlineTool } from "react-icons/ai";
import { FiCheckCircle } from "react-icons/fi";
import { toFaDigits } from "@/utils/format";

export type AlertKind =
  | "maintenance"
  | "fuel"
  | "success"
  | "warning";

export interface AlertItem {
  id: string;
  kind: AlertKind;
  title: string;
  timeAgo: string;
  message: string;
}

function kindStyles(kind: AlertKind) {
  switch (kind) {
    case "maintenance":
      return {
        accent: "bg-amber-500",
        iconWrap:
          "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
        title: "text-amber-700 dark:text-amber-300",
        Icon: AiOutlineTool,
      };

    case "fuel":
      return {
        accent: "bg-rose-500",
        iconWrap:
          "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
        title: "text-rose-700 dark:text-rose-300",
        Icon: IoWarningOutline,
      };

    case "success":
      return {
        accent: "bg-emerald-500",
        iconWrap:
          "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
        title: "text-emerald-700 dark:text-emerald-300",
        Icon: FiCheckCircle,
      };

    default:
      return {
        accent: "bg-slate-400",
        iconWrap:
          "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
        title: "text-slate-700 dark:text-slate-300",
        Icon: IoWarningOutline,
      };
  }
}

export default function RecentAlerts({
  items,
}: {
  items: AlertItem[];
}) {
  return (
    <section className="w-full">
      <ul className="space-y-3">
        {items.map((a) => {
          const {
            accent,
            iconWrap,
            title,
            Icon,
          } = kindStyles(a.kind);

          return (
            <li key={a.id}>
              <div
                className="
                  group relative overflow-hidden
                  rounded-2xl border border-slate-200/80
                  dark:border-slate-700
                  bg-white/90 dark:bg-slate-900/80
                  backdrop-blur-sm
                  shadow-sm hover:shadow-lg
                  transition-all duration-300
                  hover:-translate-y-1
                  p-4
                "
              >
                {/* Left Accent */}
                <div
                  className={`absolute right-0 top-0 h-full w-1 ${accent}`}
                />

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={`
                      shrink-0 flex items-center justify-center
                      w-12 h-12 rounded-2xl
                      ${iconWrap}
                    `}
                  >
                    <Icon size={24} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3
                          className={`
                            font-semibold text-sm md:text-base
                            ${title}
                          `}
                        >
                          {toFaDigits(a.title)}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                          {toFaDigits(a.message)}
                        </p>
                      </div>

                      {/* Time Badge */}
                      <time
                        className="
                          shrink-0 whitespace-nowrap
                          rounded-full
                          border border-slate-200
                          dark:border-slate-700
                          bg-slate-100 dark:bg-slate-800
                          px-3 py-1
                          text-xs text-slate-600
                          dark:text-slate-300
                        "
                      >
                        {toFaDigits(a.timeAgo)}
                      </time>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
