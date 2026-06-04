import { formatLocalizedDate, toFaDigits } from '@/utils/format';
import { t } from 'i18next';
import { FC } from 'react';
import { HiOutlineX } from 'react-icons/hi';
import { LuDroplets } from 'react-icons/lu';

// === تعریف انواع ===
interface TabularDetail {
    label: string;
    value: string | number | undefined;
}

interface IrrigationModalProps {
    isOpen: boolean;
    onClose: () => void;

    // داده‌های مورد نیاز مودال (همه اطلاعات کارت اصلی + جزئیات)
    farmNumber: number;
    crop: string;
    priority: string;
    currentSoilMoisture: number;
    confidence: string;
    weatherFactor: string;
    detailedDescription: string;
    waterAmount: number;
    duration: number;
    bestTime: string;
    suspensionUntil?: string; // تعلیق تا

    onConfirm: () => void;
}

const DetailRow: FC<TabularDetail> = ({ label, value }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-200">
        <span className="text-gray-500 text-sm">{label}:</span>
        <span className="font-semibold text-gray-800 text-sm">{value}</span>
    </div>
);

const IrrigationModal: FC<IrrigationModalProps> = ({
    isOpen, onClose, onConfirm,
    farmNumber, crop, priority,
    currentSoilMoisture, confidence,
    weatherFactor, detailedDescription,
    waterAmount, duration, bestTime,
    suspensionUntil
}) => {
    if (!isOpen) return null;

    // تعیین رنگ‌ها برای نمایش در مودال
    const getPriorityColor = (p: string) => {
        if (p === 'بالا') return 'bg-[#ffedd4] text-red-800';
        if (p === 'متوسط') return 'bg-[#fef9c2] text-orange-800';
        if (p === 'پایین') return 'bg-green-100 text-green-800';
        return 'text-green-600';
    };

    return (
        // Backdrop
        <div
            className="fixed w-full text-xs md:text-sm inset-0 z-[50000] bg-gray-900 bg-opacity-75 flex items-center justify-center p-4"
            onClick={onClose}
        >
            {/* Modal Content */}
            <div
                className="bg-bg dark:bg-card text-fg rounded-xl w-full md:max-w-[55%] xl:max-w-[35%] max-w-full h-fit shadow-2xl transform transition-all duration-300"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}
                <div className="p-5 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="md:text-lg text-sm font-bold  flex items-center gap-1">
                        <i className='text-blue-600 '><LuDroplets size={22} /></i> {t("irrigation.header", { n: toFaDigits(farmNumber) })}
                    </h3>
                    <button onClick={onClose} className='text-xl hover:text-slate-700'><HiOutlineX /></button>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-wrap justify-between md:text-sm">

                    {/* weatherFactor */}
                    <div className="w-5/12">
                        <span className=" block mb-1">{t("irrigation.product")}:</span>
                        <p className=" p-3  rounded-lg border border-gray-200">{crop}</p>
                    </div>

                    <div className='w-5/12'>{t("irrigation.priority")}: <span className={`${getPriorityColor(priority)} p-2 py-1 rounded-full`}>{priority}</span></div>

                    <div className='w-5/12'>{t("irrigation.humidity")}:

                        <div className='flex items-center gap-2 w-1/2'>
                            <div className="w-full bg-card dark:bg-fg rounded-full h-2">
                                <div
                                    className="h-2 rounded-full bg-blue-500 transition-all duration-500 ease-in-out"
                                    style={{ width: `${currentSoilMoisture}%` }}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-valuenow={currentSoilMoisture}
                                    role="progressbar"
                                    title={`${t("card.assurance")} ${currentSoilMoisture}`}
                                />
                            </div>
                            <span className=" text-gray-500">{toFaDigits(currentSoilMoisture)}%</span>
                        </div>
                    </div>

                    <div className='w-5/12'>{t("irrigation.confidence")}:

                        <div className='flex items-center gap-2 w-1/2'>
                            <div className="w-full bg-card dark:bg-fg rounded-full h-2">
                                <div
                                    className="h-2 rounded-full bg-green-500 transition-all duration-500 ease-in-out"
                                    style={{ width: `${confidence}` }}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-valuenow={parseInt(confidence.replace('%', ''))}
                                    role="progressbar"
                                    title={`${t("card.assurance")} ${confidence}`}
                                />
                            </div>
                            <span className=" text-gray-500">{toFaDigits(confidence)}</span>
                        </div>
                    </div>

                    {/* Summary Details */}
                    <div className="mb-4 space-y-2">
                    </div>

                    {/* weatherFactor */}
                    <div className="mt-4 w-full">
                        <span className="  block mb-1">{t("irrigation.meteorological")}:</span>
                        <p className=" p-3 rounded-lg border border-gray-200">{toFaDigits(weatherFactor)}</p>
                    </div>

                    {/* Description */}
                    <div className="mt-4 w-full">
                        <span className=" block mb-1">{t("irrigation.description")}:</span>
                        <p className=" p-3  rounded-lg border border-gray-200">{toFaDigits(detailedDescription)}</p>
                    </div>

                    {/* Proposed Action */}
                    <div className="mt-2 grid grid-cols-3 gap-4 text-center">
                        <div className='p-3  rounded-lg'>
                            <p className="md:text-sm text-xs text-gray-500 dark:text-gray-400">{t("irrigation.water")}</p>
                            <p className="md:text-sm text-xs   mt-1">{toFaDigits(waterAmount)} {t("card.millimeter")}</p>
                        </div>
                        <div className='p-3  rounded-lg'>
                            <p className="md:text-sm text-xs text-gray-500 dark:text-gray-400">{t("card.duration")}</p>
                            <p className="md:text-sm text-xs   mt-1">{toFaDigits(duration)} {t("card.hour")}</p>
                        </div>
                        <div className='p-3  rounded-lg'>
                            <p className="md:text-sm text-xs text-gray-500 dark:text-gray-400">{t("card.best_time")}</p>
                            <p className="md:text-sm text-nowrap text-xs  mt-1">
                                {suspensionUntil ? `${t("irrigation.suspension")} ${formatLocalizedDate(suspensionUntil)}` : toFaDigits(bestTime)}
                            </p>
                        </div>
                    </div>

                </div>

                {/* Footer Buttons */}
                <div className="p-5 pt-0 flex justify-end gap-3  border-gray-200">
                    <button
                        onClick={() => { onConfirm(); onClose(); }}
                        className="px-4 py-2 md:w-4/5 w-3/5 text-xs justify-center md:text-sm font-medium text-bg bg-fg rounded-lg hover:bg-bg hover:text-fg transition flex items-center gap-2"
                    >
                        {t("irrigation.confirm")}
                    </button>
                    <button
                        onClick={onClose}
                        className="px-4 text-xs py-2 w-2/5 md:w-1/5 md:text-sm font-medium text-fg bg-bg rounded-lg hover:bg-fg hover:text-bg transition"
                    >
                        {t("irrigation.cancellation")}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default IrrigationModal;
