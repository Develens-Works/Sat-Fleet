import React, {
  FC,
  useState,
} from "react";
import { IoEyeOutline } from "react-icons/io5";
import { RiTelegram2Line } from "react-icons/ri";
import {
  toFaDigits,
} from "@/utils/format";
import { useTranslation } from "react-i18next";
import IrrigationModal from "../modal/irrigationModal";
import {
  MdOutlineWaterDrop,
} from "react-icons/md";
import { BsClock } from "react-icons/bs";
import { LuDroplets } from "react-icons/lu";

interface IrrigationCardProps {
  farmNumber: number;
  crop: string;
  priority: string;
  action: string;
  condition: string;
  waterAmount: number;
  duration: number;
  bestTime: string;
  soilMoisture: number;
  confidence: string;

  currentSoilMoisture: number;
  weatherFactor: string;
  detailedDescription: string;
  suspensionUntil?: string;

  className?: string;
  onConfirm: () => void;
}

const getPriorityStyles = (
  priority: string
) => {
  switch (priority) {
    case "بالا":
      return {
        badge:
          "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
        accent: "bg-rose-500",
      };

    case "متوسط":
      return {
        badge:
          "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        accent: "bg-amber-500",
      };

    case "پایین":
      return {
        badge:
          "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
        accent: "bg-emerald-500",
      };

    default:
      return {
        badge:
          "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
        accent: "bg-slate-400",
      };
  }
};

const IrrigationCard: FC<
  IrrigationCardProps
> = (props) => {
  const { t } = useTranslation();

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const {
    farmNumber,
    crop,
    priority,
    action,
    condition,
    waterAmount,
    duration,
    bestTime,
    soilMoisture,
    confidence,
    onConfirm,
    className,
    currentSoilMoisture,
    weatherFactor,
    detailedDescription,
    suspensionUntil,
  } = props;

  const {
    badge,
    accent,
  } = getPriorityStyles(priority);

  const confidenceValue =
    parseFloat(
      confidence.toString().replace("%", "")
    ) || 0;

  return (
    <>
      <div
        className={`
          relative overflow-hidden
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
        {/* Accent line */}
        <div
          className={`absolute top-0 right-0 h-full w-1 ${accent}`}
        />

        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t("card.farm_n", {
                  n: toFaDigits(
                    farmNumber
                  ),
                })}
              </p>

              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                {crop}
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {action}
              </p>
            </div>

            <span
              className={`
                px-3 py-1 rounded-full
                text-xs font-semibold
                ${badge}
              `}
            >
              {priority}
            </span>
          </div>

          {/* Condition */}
          <div className="mt-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-6">
              {condition}
            </p>
          </div>

          {/* Data Grid */}
          <div className="grid grid-cols-2 gap-4 mt-5">
            <DataCard
              icon={
                <MdOutlineWaterDrop />
              }
              label={t(
                "card.amount_of_water"
              )}
              value={`${toFaDigits(
                waterAmount
              )} ${t(
                "card.millimeter"
              )}`}
            />

            <DataCard
              icon={<BsClock />}
              label={t(
                "card.duration"
              )}
              value={`${toFaDigits(
                duration
              )} ${t(
                "card.hour"
              )}`}
            />

            <DataCard
              icon={<BsClock />}
              label={t(
                "card.best_time"
              )}
              value={bestTime}
            />

            <DataCard
              icon={<LuDroplets />}
              label={t(
                "card.soil_moisture"
              )}
              value={`${toFaDigits(
                soilMoisture
              )}%`}
            />
          </div>

          {/* Confidence */}
          <div className="mt-5">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-500 dark:text-slate-400">
                {t("card.assurance")}
              </span>

              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {toFaDigits(confidence)}
              </span>
            </div>

            <div className="h-2 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700">
              <div
                className={`
                  h-full rounded-full
                  transition-all duration-500
                  ${accent}
                `}
                style={{
                  width: `${confidenceValue}%`,
                }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <button
              onClick={onConfirm}
              className="
                flex-1 inline-flex
                items-center justify-center
                gap-2 rounded-2xl
                bg-slate-900 dark:bg-slate-100
                text-white dark:text-slate-900
                py-3 px-4 text-sm
                font-medium
                transition hover:scale-[1.01]
              "
            >
              <RiTelegram2Line
                size={20}
              />

              {t(
                "card.confirm_send"
              )}
            </button>

            <button
              onClick={() =>
                setIsModalOpen(true)
              }
              className="
                flex items-center justify-center
                w-14 rounded-2xl
                border border-slate-200
                dark:border-slate-700
                hover:bg-slate-100
                dark:hover:bg-slate-800
                transition
              "
            >
              <IoEyeOutline
                size={22}
              />
            </button>
          </div>
        </div>
      </div>

      <IrrigationModal
        isOpen={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
        onConfirm={onConfirm}
        farmNumber={farmNumber}
        crop={crop}
        priority={priority}
        currentSoilMoisture={
          currentSoilMoisture
        }
        confidence={confidence}
        weatherFactor={weatherFactor}
        detailedDescription={
          detailedDescription
        }
        waterAmount={waterAmount}
        duration={duration}
        bestTime={bestTime}
        suspensionUntil={
          suspensionUntil
        }
      />
    </>
  );
};

export default IrrigationCard;

function DataCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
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
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs">
        {icon}
        {label}
      </div>

      <p className="mt-2 font-semibold text-slate-900 dark:text-slate-100">
        {toFaDigits(value)}
      </p>
    </div>
  );
}
