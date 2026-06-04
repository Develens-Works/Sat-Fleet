import { toFaDigits } from "@/utils/format";
import { t } from "i18next";
import { BsCursor } from "react-icons/bs";
import { IoMdTime } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";
import { LuFuel } from "react-icons/lu";

interface SimpleCardProps {
  status: string;
  title: string;
  location: string;
  speed: string;
  fuel: string;
  update: string;
}

const getStatusStyles = (status: string) => {
  const normalized = status.toLowerCase();

  if (
    ["فعال", "active"].includes(normalized)
  ) {
    return {
      badge:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
      dot: "bg-emerald-500",
    };
  }

  if (
    ["برنامه‌ریزی شده", "scheduled"].includes(
      normalized
    )
  ) {
    return {
      badge:
        "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      dot: "bg-blue-500",
    };
  }

  if (
    ["تعمیر", "maintenance"].includes(
      normalized
    )
  ) {
    return {
      badge:
        "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      dot: "bg-amber-500",
    };
  }

  if (
    ["غیرفعال", "inactive", "stopped"].includes(
      normalized
    )
  ) {
    return {
      badge:
        "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
      dot: "bg-rose-500",
    };
  }

  return {
    badge:
      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-400",
  };
};

export default function Trackingcard({
  status,
  title,
  location,
  speed,
  fuel,
  update,
}: SimpleCardProps) {
  const { badge, dot } =
    getStatusStyles(status);

  const fuelValue = Number(fuel);

  const fuelColor =
    fuelValue > 60
      ? "bg-emerald-500"
      : fuelValue > 30
      ? "bg-amber-500"
      : "bg-rose-500";

  return (
    <div
      className="
        group rounded-2xl
        border border-slate-200/80
        dark:border-slate-700
        bg-white/90 dark:bg-slate-900/80
        backdrop-blur-sm
        shadow-sm hover:shadow-lg
        transition-all duration-300
        hover:-translate-y-1
        p-4
      "
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 truncate">
            {toFaDigits(title)}
          </h3>

          <div className="flex items-center gap-2 mt-1">
            <span
              className={`w-2 h-2 rounded-full ${dot}`}
            />

            <span
              className={`
                px-2.5 py-1 rounded-full
                text-xs font-medium
                ${badge}
              `}
            >
              {status}
            </span>
          </div>
        </div>

        {/* Update badge */}
        <div
          className="
            flex items-center gap-1
            text-xs text-slate-500
            dark:text-slate-400
            bg-slate-100 dark:bg-slate-800
            px-2.5 py-1.5 rounded-full
          "
        >
          <IoMdTime />
          {t("card.update", {
            n: toFaDigits(update),
          })}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <InfoRow
          icon={<BsCursor />}
          label={location}
        />

        <InfoRow
          icon={<IoLocationOutline />}
          label={`${toFaDigits(speed)} ${t(
            "tracking.speed"
          )}`}
        />

        {/* Fuel */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <LuFuel className="text-amber-500" />
              <span>{t("card.fuel")}</span>
            </div>

            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {toFaDigits(fuel)}%
            </span>
          </div>

          <div className="h-2 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700">
            <div
              className={`
                h-full rounded-full
                transition-all duration-500
                ${fuelColor}
              `}
              style={{
                width: `${fuelValue}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
      <span className="text-slate-400">
        {icon}
      </span>

      <span className="truncate">
        {toFaDigits(label)}
      </span>
    </div>
  );
}
