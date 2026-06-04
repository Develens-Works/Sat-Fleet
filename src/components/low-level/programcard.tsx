import React from "react";
import {
  CiCircleCheck,
  CiClock2,
} from "react-icons/ci";
import {
  MdOutlineAccessTime,
} from "react-icons/md";
import { FiTool } from "react-icons/fi";
import { GoAlert } from "react-icons/go";
import {
  formatLocalizedDate,
  toFaDigits,
} from "@/utils/format";
import { useTranslation } from "react-i18next";

interface ProgramCardProps {
  equipment: string;
  task: string;
  priority: string;
  status: string;
  plannedDate: string;
  technician: string;
  estimatedTime: string;
  runtime: string;
  requiredParts?: string[];
}

const getCardStyles = (
  status: string,
  priority: string,
  t: any
) => {
  let statusStyle = {
    badge: "",
    icon: <FiTool size={15} />,
  };

  switch (status) {
    case t("filters.jobStatus.not_done"):
      statusStyle = {
        badge:
          "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        icon: <GoAlert size={16} />,
      };
      break;

    case t("filters.jobStatus.in_progress"):
      statusStyle = {
        badge:
          "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
        icon: <CiClock2 size={16} />,
      };
      break;

    case t("filters.jobStatus.done"):
      statusStyle = {
        badge:
          "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
        icon: <CiCircleCheck size={16} />,
      };
      break;
  }

  let priorityStyle =
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";

  switch (priority) {
    case t("filters.priority.high"):
      priorityStyle =
        "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400";
      break;

    case t("filters.priority.medium"):
      priorityStyle =
        "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
      break;

    case t("filters.priority.low"):
      priorityStyle =
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
      break;
  }

  return {
    statusStyle,
    priorityStyle,
  };
};

export default function ProgramCard({
  equipment,
  task,
  priority,
  status,
  plannedDate,
  technician,
  estimatedTime,
  runtime,
  requiredParts,
}: ProgramCardProps) {
  const { t } = useTranslation();

  const {
    statusStyle,
    priorityStyle,
  } = getCardStyles(
    status,
    priority,
    t
  );

  return (
    <div
      className="
        group overflow-hidden
        rounded-3xl
        border border-slate-200/80
        dark:border-slate-700
        bg-white/90 dark:bg-slate-900/80
        backdrop-blur-sm
        shadow-sm hover:shadow-xl
        transition-all duration-300
        hover:-translate-y-1
      "
    >
      {/* Top Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-cyan-500 to-sky-500" />

      {/* Header */}
      <div className="p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div
            className={`
              w-14 h-14 rounded-2xl
              flex items-center justify-center
              ${priorityStyle}
            `}
          >
            <FiTool size={24} />
          </div>

          {/* Title */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {toFaDigits(equipment)}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {task}
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="flex flex-wrap gap-2">
          <span
            className={`
              px-3 py-1 rounded-full
              text-xs font-medium
              ${priorityStyle}
            `}
          >
            {priority}
          </span>

          <span
            className={`
              flex items-center gap-1.5
              px-3 py-1 rounded-full
              text-xs font-medium
              ${statusStyle.badge}
            `}
          >
            {statusStyle.icon}
            {status}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="px-5 pb-5">
        <div
          className="
            grid grid-cols-2 lg:grid-cols-4
            gap-4
          "
        >
          <MetaItem
            label={t("card.scheduled_date")}
            value={formatLocalizedDate(
              plannedDate
            )}
          />

          <MetaItem
            label={t("card.technician")}
            value={technician}
          />

          <MetaItem
            label={t(
              "card.estimated_duration"
            )}
            value={estimatedTime}
          />

          <MetaItem
            label={t(
              "card.operating_hours"
            )}
            value={runtime}
          />
        </div>

        {/* Parts */}
        {requiredParts?.length ? (
          <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              {t("card.required_parts")}
            </p>

            <div className="flex flex-wrap gap-2">
              {requiredParts.map(
                (part, index) => (
                  <span
                    key={index}
                    className="
                      rounded-full
                      bg-slate-100 dark:bg-slate-800
                      border border-slate-200
                      dark:border-slate-700
                      px-3 py-1
                      text-xs font-medium
                      text-slate-700 dark:text-slate-300
                    "
                  >
                    {toFaDigits(part)}
                  </span>
                )
              )}
            </div>
          </div>
        ) : null}
      </div>

      {/* Footer Actions */}
      <div
        className="
          border-t border-slate-200
          dark:border-slate-700
          p-4 flex justify-end gap-3
        "
      >
        <button
          className="
            inline-flex items-center gap-2
            rounded-xl
            bg-slate-900 dark:bg-slate-100
            text-white dark:text-slate-900
            px-4 py-2 text-sm font-medium
            hover:scale-[1.02]
            transition
          "
        >
          <MdOutlineAccessTime size={18} />
          {t("card.start_repair")}
        </button>

        <button
          className="
            rounded-xl border
            border-slate-300
            dark:border-slate-700
            px-4 py-2 text-sm font-medium
            text-slate-700 dark:text-slate-300
            hover:bg-slate-100
            dark:hover:bg-slate-800
            transition
          "
        >
          {t("card.details")}
        </button>
      </div>
    </div>
  );
}

function MetaItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      className="
        rounded-2xl
        bg-slate-50 dark:bg-slate-800/50
        p-4
      "
    >
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {label}
      </p>

      <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
        {toFaDigits(value)}
      </p>
    </div>
  );
}
