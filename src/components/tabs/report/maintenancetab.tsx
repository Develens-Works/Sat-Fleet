import React from 'react'
import { Bar } from 'react-chartjs-2';
import { PiCurrencyDollar } from 'react-icons/pi'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import ProgressBar from '@/components/low-level/progressBar';
import { color } from 'chart.js/helpers';
import { formatLocalizedDate, toFaDigits } from '@/utils/format';
import { useTranslation } from 'react-i18next';

// Register Chart.js components (assuming this was done in a higher level or index file, but registering here for completeness)
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const maintenanceStatus = [
  { name: 'Tractor JD-9620R', completed: 9, total: 12 },
  { name: 'Combine NH-CR8080', completed: 6, total: 8 },
  { name: 'Planting Robot AR-2024', completed: 6, total: 6 },
  { name: 'Irrigation System IS-500', completed: 7, total: 10 },
  { name: 'Drone XR-Pro', completed: 4, total: 7 },
  { name: 'Seeder AG-450', completed: 3, total: 6 },
  { name: 'Sprayer ST-880', completed: 5, total: 9 },
];

const maintenanceRecords = [
  {
    id: 1,
    task: "Engine Oil Replacement",
    equipment: "Tractor JD-9620R",
    date: "2025/09/15",
    cost: 850000,
    statusColor: "blue",
  },
  {
    id: 2,
    task: "Harvest System Calibration",
    equipment: "Combine NH-CR8080",
    date: "2025/09/02",
    cost: 650000,
    statusColor: "green",
  },
  {
    id: 3,
    task: "Software Update",
    equipment: "Planting Robot AR-2024",
    date: "2025/09/10",
    cost: 200000,
    statusColor: "red",
  },
  {
    id: 4,
    task: "Irrigation Pump Inspection",
    equipment: "Irrigation System IS-500",
    date: "2025/09/18",
    cost: 480000,
    statusColor: "yellow",
  },
  {
    id: 5,
    task: "Fuel System Cleaning",
    equipment: "Tractor JD-9620R",
    date: "2025/09/20",
    cost: 300000,
    statusColor: "orange",
  },
  {
    id: 6,
    task: "GPS Module Repair",
    equipment: "Drone XR-Pro",
    date: "2025/09/21",
    cost: 350000,
    statusColor: "purple",
  },
  {
    id: 7,
    task: "Engine Diagnostics",
    equipment: "Excavator CAT-320",
    date: "2025/09/22",
    cost: 550000,
    statusColor: "red",
  },
  {
    id: 8,
    task: "Blade Sharpening",
    equipment: "Harvester HX-900",
    date: "2025/09/23",
    cost: 250000,
    statusColor: "green",
  },
  {
    id: 9,
    task: "Sensor Cleaning",
    equipment: "Field Sensor FS-12",
    date: "2025/09/24",
    cost: 150000,
    statusColor: "blue",
  },
  {
    id: 10,
    task: "Controller Firmware Update",
    equipment: "Greenhouse Controller GC-200",
    date: "2025/09/25",
    cost: 400000,
    statusColor: "yellow",
  },
];

const equipmentLabels = [
  'Tractor JD-9620R',
  'Combine NH-CR8080',
  'Planting Robot AR-2024',
  'Irrigation System IS-500',
];

const maintenanceCostData = {
  labels: equipmentLabels,
  datasets: [
    {
      label: 'Maintenance Cost',
      data: [9500000, 6000000, 4000000, 8000000],
      backgroundColor: 'rgba(0, 115, 255, 0.7)',
      borderColor: 'rgb(0, 115, 255)',
      borderWidth: 1,
    },
  ],
};

export default function Maintenancetab() {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.language !== "en";

  const stackedBarOptions: any = {
    responsive: true,
    locale: i18n.language === "fa" ? 'fa-IR' : i18n.language === "ar" ? "ar-SA" : "en-US",
    maintainAspectRatio: false,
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
          color: "#999",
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
    <div className='w-full dark:text-fg'>
      <div className='w-full lg:flex-row flex-col flex gap-5'>
        {/* Left Panel: Equipment Efficiency */}
        <div className='lg:w-1/2 w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5'>
          <p className='text-sm md:text-[1rem] pb-5  w-full text-start flex items-center gap-2'><PiCurrencyDollar /> {t("analytics.repair_cost_million_toman")}</p>

          <div className="h-[400px]">
            <Bar data={maintenanceCostData} options={stackedBarOptions} />
          </div>
        </div>
        <div className='lg:w-1/2 w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5'>
          <p className='text-sm md:text-[1rem] pb-5 w-full text-start flex items-center gap-2'>{t("analytics.scheduled_repairs_status")}</p>
          <div className='mt-4'>
            {/* Iterate over the data and render a progress bar for each item */}
            {maintenanceStatus.map((item, i) => (
              <ProgressBar
                key={i}
                name={item.name}
                completed={item.completed}
                total={item.total}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="w-full border border-gray-200 dark:border-gray-500 rounded-xl p-5 mt-5">
        <p className='text-sm md:text-[1rem] pb-5 text-black dark:text-fg w-full text-start flex items-center gap-2'>{t("analytics.recent_repairs")}</p>

        {maintenanceRecords.map((item, i) => (
          <div key={i} className='w-full md:flex-row flex-col flex my-3 border border-gray-200 dark:border-gray-500 items-center gap-5 p-3 rounded-xl'>
            <span className={`h-3 w-3 bg bg-${item.statusColor}-500 rounded-full`}></span>
            <div className='text-sm md:text-[1rem] w-full'>
              <div className='w-full flex md:flex-row flex-col items-center text-black dark:text-fg justify-between'>
                <p>{item.task} - {toFaDigits(item.equipment)}</p>

                <p className='text-gray-500 text-[1rem]'>{formatLocalizedDate(item.date)}</p>
              </div>
              <p className='text-gray-500 text-start text-sm md:text-sm'>
                {toFaDigits(t("analytics.cost", { value: toFaDigits(item.cost.toLocaleString()) }))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
