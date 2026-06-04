import { MdOutlineAccessTime } from "react-icons/md";
import { FaGasPump } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { CiMenuKebab } from "react-icons/ci";
import {
  formatLocalizedDate,
  toFaDigits,
} from "@/utils/format";
import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";

interface SimpleCardProps {
  status: string;
  title: string;
  image: string;
  className?: string;
  model: string;
  location: string;
  fuelrange: string;
  time: string;
  lastrepair: string;
  operator: string;
  onEdit?: () => void;
  onDelete?: () => void;
  onViewDetails?: () => void;
}

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Active":
      return {
        badge:
          "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
        dot: "bg-emerald-500",
      };

    case "Scheduled":
      return {
        badge:
          "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
        dot: "bg-blue-500",
      };

    case "Ready":
      return {
        badge:
          "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
        dot: "bg-slate-400",
      };

    case "Maintenance":
      return {
        badge:
          "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        dot: "bg-amber-500",
      };

    case "Inactive":
      return {
        badge:
          "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
        dot: "bg-rose-500",
      };

    default:
      return {
        badge:
          "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
        dot: "bg-slate-400",
      };
  }
};

export default function Imagecard({
  status,
  title,
  className,
  image,
  model,
  location,
  fuelrange,
  time,
  lastrepair,
  operator,
  onEdit,
  onDelete,
  onViewDetails,
}: SimpleCardProps) {
  const { t } = useTranslation();

  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  const menuRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(
      event: MouseEvent
    ) {
      if (
        menuRef.current &&
        !menuRef.current.contains(
          event.target as Node
        )
      ) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const { badge, dot } =
    getStatusStyles(status);

  return (
    <div
      className={`
        group overflow-hidden
        rounded-3xl
        border border-slate-200/80
        dark:border-slate-700
        bg-white/90 dark:bg-slate-900/80
        backdrop-blur-sm
        shadow-sm hover:shadow-xl
        transition-all duration-300
        hover:-translate-y-1
        ${className}
      `}
    >
      {/* IMAGE */}
      <div className="relative h-60 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="
              h-full w-full object-cover
              transition-transform duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <div className="h-full bg-slate-200 dark:bg-slate-800" />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Status */}
        <div
          className={`
            absolute top-4 right-4
            flex items-center gap-2
            rounded-full px-3 py-1
            text-xs font-medium
            backdrop-blur-md
            ${badge}
          `}
        >
          <span
            className={`w-2 h-2 rounded-full ${dot}`}
          />
          {status}
        </div>

        {/* Menu */}
        <div
          className="absolute top-4 left-4"
          ref={menuRef}
        >
          <button
            onClick={() =>
              setIsMenuOpen((p) => !p)
            }
            className="
              flex items-center justify-center
              w-10 h-10 rounded-xl
              bg-white/80 dark:bg-slate-900/80
              backdrop-blur-md
              text-slate-700 dark:text-slate-300
              hover:scale-105
              transition
            "
          >
            <CiMenuKebab size={20} />
          </button>

          {isMenuOpen && (
            <div
              className="
                absolute left-0 top-12
                w-48 overflow-hidden
                rounded-2xl
                border border-slate-200
                dark:border-slate-700
                bg-white dark:bg-slate-900
                shadow-2xl
                z-50
              "
            >
              {onViewDetails && (
                <button
                  onClick={() => {
                    onViewDetails();
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 text-sm text-start hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {t("card.details")}
                </button>
              )}

              {onEdit && (
                <button
                  onClick={() => {
                    onEdit();
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 text-sm text-start hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {t("card.edit")}
                </button>
              )}

              {onDelete && (
                <button
                  onClick={() => {
                    onDelete();
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 text-sm text-start text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20"
                >
                  {t("card.delete")}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-4 right-4 text-white">
          <h3 className="text-xl font-bold">
            {toFaDigits(title)}
          </h3>

          <p className="text-sm text-white/80">
            {toFaDigits(model)}
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <InfoItem
            icon={<IoLocationOutline />}
            label={location}
          />

          <InfoItem
            icon={<FaGasPump />}
            label={fuelrange}
          />

          <InfoItem
            icon={<MdOutlineAccessTime />}
            label={`${time} ${t("card.hour")}`}
          />

          <div className="text-end">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t("card.last_repair")}
            </p>

            <p className="font-medium text-slate-800 dark:text-slate-200">
              {formatLocalizedDate(
                lastrepair
              )}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {t("card.operator")}
            </span>

            <span className="font-medium text-slate-900 dark:text-slate-100">
              {operator}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
      <span className="text-slate-400">
        {icon}
      </span>

      <span className="truncate">
        {toFaDigits(label)}
      </span>
    </div>
  );
}
