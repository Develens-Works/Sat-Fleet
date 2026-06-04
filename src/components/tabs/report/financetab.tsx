// Import Line Chart component
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement, // Line Chart Dependency
    LineElement,  // Line Chart Dependency
    Title,
    Tooltip,
    Legend,
    // BarElement is not needed for a pure line chart, but kept for full configuration safety
    // BarElement, 
} from 'chart.js';
import { toFaDigits } from '@/utils/format';
import { useTranslation } from 'react-i18next';

// 1. Register Line Chart Components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const months = [
    "Farvardin",
    "Ordibehesht",
    "Khordad",
    "Tir",
    "Mordad",
    "Shahrivar",
    "Mehr",
];

export const lineData = {
    labels: months,
    datasets: [
        {
            label: "Maintenance Cost",
            data: [250, 300, 350, 400, 450, 400, 300],
            borderColor: "rgb(136, 132, 216)",
            backgroundColor: "rgba(136, 132, 216, 0.5)",
            tension: 0.2,
            yAxisID: "y",
        },
        {
            label: "Fuel Cost (x1000)",
            data: [15, 20, 22, 28, 30, 35, 20],
            borderColor: "rgb(130, 202, 157)",
            backgroundColor: "rgba(130, 202, 157, 0.5)",
            tension: 0.2,
            yAxisID: "y",
        },
    ],
};

// This component is now a pure Line Chart component
export default function Financetab() {
    const { t, i18n } = useTranslation();

    const isRTL = i18n.language !== "en";

    // --- 3. Line Chart Options (RTL Configuration) ---
    const lineOptions: any = {
        responsive: true,
        locale: i18n.language === "fa" ? 'fa-IR' : i18n.language === "ar" ? "ar-SA" : "en-US",
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                rtl: isRTL, // RTL for legend
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                rtl: isRTL,
            }
        },
        scales: {
            x: {
                // Reverse axis for better visual RTL flow (optional, but common for line charts)
                rtl: isRTL,
                title: {
                    display: true,
                    rtl: isRTL,
                },
                ticks: {
                    color: "#999",
                }
            },
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    rtl: isRTL,
                    color: "#999",
                },
                ticks: {
                    color: "#999",
                }
            },
        },
    };

    return (
        <div>
            {/* Top Cards for Summary */}
            <div className='flex md:flex-row flex-col gap-5'>
                <div className='md:w-1/3 w-full bg-nav flex flex-col border dark:bg-card border-gray-200 dark:border-gray-500 rounded-xl p-5'>
                    <p className='text-fg text-xs md:text-[1rem] mb-3 dark:text-fg'>{t("analytics.net_profit")}</p>
                    <p className='md:text-3xl text-lg text-blue-600'>{toFaDigits("65M")}</p>
                    <p className='md:text-[1rem] text-xs text-gray-500'>{t("analytics.unit_toman")}</p>
                </div>
                <div className='md:w-1/3 w-full bg-nav flex flex-col border dark:bg-card border-gray-200 dark:border-gray-500 rounded-xl p-5'>
                    <p className='text-fg text-xs md:text-[1rem] mb-3 dark:text-fg'>{t("analytics.total_costs")}</p>
                    <p className='md:text-3xl text-lg text-red-600'>{toFaDigits("180M")}</p>
                    <p className='md:text-[1rem] text-xs text-gray-500'>{t("analytics.unit_toman")}</p>
                </div>
                <div className='md:w-1/3 w-full bg-nav flex flex-col border dark:bg-card border-gray-200 dark:border-gray-500 rounded-xl p-5'>
                    <p className='text-fg text-xs md:text-[1rem] mb-3 dark:text-fg'>{t("analytics.total_revenue")}</p>
                    <p className='md:text-3xl text-lg text-green-600'>{toFaDigits("245M")}</p>
                    <p className='md:text-[1rem] text-xs text-gray-500'>{t("analytics.unit_toman")}</p>
                </div>
            </div>

            {/* Chart Area for Trend Analysis */}
            <div className='w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5 mt-5'>
                <p className='text-sm md:text-[1rem] w-full text-start text-fg'>{t("analytics.revenue_cost_trend")}</p>

                <div className="h-[400px]">
                    {/* 4. Use the Line component with the new data and options */}
                    <Line data={lineData} options={lineOptions} />
                </div>
            </div>
        </div>
    )
}
