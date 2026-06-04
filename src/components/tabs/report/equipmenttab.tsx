import React from 'react';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement, // <-- Added for Line Chart
  LineElement,  // <-- Added for Line Chart
  Title,
  Tooltip,
  Legend,
  Filler,       // <-- Crucial for Area Chart (filling the space)
} from 'chart.js';

import MapTracker from '../../high-level/MapTracker';
import { FiPieChart } from 'react-icons/fi';
import { FaRegChartBar } from 'react-icons/fa';
import { RiGasStationLine } from 'react-icons/ri';
import { toFaDigits } from '@/utils/format';
import { useTranslation } from 'react-i18next';

// 1. Register ALL necessary components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement, // Line/Area dependency
  LineElement,  // Line/Area dependency
  Title,
  Tooltip,
  Legend,
  Filler        // Area Chart dependency
);

// --- Data Definitions ---

// Labels for the Bar Chart (Weekly)
const weeklyLabels = [
  'Week 1',
  'Week 2',
  'Week 3',
  'Week 4',
  'Week 5',
  'Week 6',
  'Week 7',
];

// Labels for the Bar Chart (Monthly)
const monthlyLabels = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const barData = {
  labels: monthlyLabels,
  datasets: [
    {
      label: 'Operating Hours',
      data: [52, 48, 55, 63, 41, 58, 66, 72, 60, 57, 69, 75],
      backgroundColor: 'rgba(59, 130, 246, 0.65)', // blue
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 1,
      borderRadius: 8,
      hoverBackgroundColor: 'rgba(59, 130, 246, 0.85)',
    },
  ],
};

const areaData = {
  labels: weeklyLabels,
  datasets: [
    {
      fill: true,
      label: 'Diesel Consumption (L)',
      data: [420, 390, 460, 510, 480, 530, 495],
      borderColor: 'rgba(239, 68, 68, 1)', // red
      backgroundColor: 'rgba(239, 68, 68, 0.15)',
      tension: 0.4,
    },
    {
      fill: true,
      label: 'Electricity Usage (kWh)',
      data: [680, 640, 720, 690, 750, 800, 770],
      borderColor: 'rgba(34, 197, 94, 1)', // green
      backgroundColor: 'rgba(34, 197, 94, 0.15)',
      tension: 0.4,
    },
    {
      fill: true,
      label: 'Water Consumption (L)',
      data: [300, 340, 360, 330, 390, 420, 410],
      borderColor: 'rgba(245, 158, 11, 1)', // amber
      backgroundColor: 'rgba(245, 158, 11, 0.15)',
      tension: 0.4,
    },
  ],
};

// --- Component ---
export default function Equipmenttabtab() {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.language !== "en";

  // --- Options Definitions ---

  // Options for the Area Chart
  const areaOptions: any = {
    responsive: true,
    locale: i18n.language === "fa" ? 'fa-IR' : i18n.language === "ar" ? "ar-SA" : "en-US",
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        rtl: isRTL, // RTL for Area Chart legend
      },
    },
    scales: {
      x: {
        // Ensure X-axis works correctly with RTL
        ticks: {
          color: "#999",
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'مقدار مصرف',
          rtl: isRTL, // RTL for Y-axis title
          color: "#999",
        },
        ticks: {
          color: "#999",
        }
      },
    },
  };

  // Options for the Stacked Bar Chart (unchanged, looks good)
  const stackedBarOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    locale: i18n.language === "fa" ? 'fa-IR' : i18n.language === "ar" ? "ar-SA" : "en-US",
    plugins: {
      legend: {
        position: 'top',
        rtl: isRTL,
      },
    },
    scales: {
      x: {
        stacked: true,
        title: {
          display: true,
          rtl: isRTL,
        },
        ticks: {
          color: "#999",
        }
      },
      y: {
        stacked: true,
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
    <div className='w-full'>
      <div className='w-full flex lg:flex-row flex-col gap-5'>
        {/* Left Panel: Equipment Efficiency */}
        <div className='lg:w-1/2 w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5'>

          <p className='text-sm md:text-[1rem] pb-5 text-fg dark:text-fg w-full text-start flex items-center gap-2'>
            <FiPieChart />
            {t("analytics.equipment_efficiency")}
          </p>

          <div className="relative overflow-hidden w-full h-[40vh] border border-gray-200 dark:border-gray-500">
            <MapTracker showPathFor={[]} />
          </div>

          <div className='py-4 dark:text-fg space-y-3'>

            <div className='flex w-full justify-between text-sm'>
              <div className='flex items-center gap-2'>
                <span className='w-3 h-3 rounded-full bg-orange-500'></span>
                <p>Tractor JD-9620R</p>
              </div>
              <p>87%</p>
            </div>

            <div className='flex w-full justify-between text-sm'>
              <div className='flex items-center gap-2'>
                <span className='w-3 h-3 rounded-full bg-green-400'></span>
                <p>Combine NH-CR8080</p>
              </div>
              <p>92%</p>
            </div>

            <div className='flex w-full justify-between text-sm'>
              <div className='flex items-center gap-2'>
                <span className='w-3 h-3 rounded-full bg-purple-500'></span>
                <p>Planting Robot AR-2024</p>
              </div>
              <p>95%</p>
            </div>

            <div className='flex w-full justify-between text-sm'>
              <div className='flex items-center gap-2'>
                <span className='w-3 h-3 rounded-full bg-red-400'></span>
                <p>Irrigation System IS-500</p>
              </div>
              <p>78%</p>
            </div>

            <div className='flex w-full justify-between text-sm'>
              <div className='flex items-center gap-2'>
                <span className='w-3 h-3 rounded-full bg-blue-400'></span>
                <p>Drone XR-Pro</p>
              </div>
              <p>84%</p>
            </div>

          </div>
        </div>


        {/* Right Panel: Monthly Run Hours (Bar Chart) */}
        <div className='lg:w-1/2 w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5'>
          <p className='text-sm md:text-[1rem] pb-5 text-black dark:text-fg w-full text-start flex items-center gap-2'><FaRegChartBar /> {t("analytics.monthly_hours")}</p>

          <div className="h-[400px]">
            <Bar data={barData} options={stackedBarOptions} />
          </div>
        </div>
      </div>

      {/* Bottom Panel: Fuel Consumption (Area Chart) */}
      <div className="w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5 mt-5">
        <p className='text-sm md:text-[1rem] pb-5 text-black dark:text-fg w-full text-start flex items-center gap-2'><RiGasStationLine /> {t("analytics.weekly_fuel")}</p>

        <div className="h-[400px]">
          {/* Used areaData and areaOptions */}
          <Line data={areaData} options={areaOptions} />
        </div>
      </div>
    </div>
  )
}
