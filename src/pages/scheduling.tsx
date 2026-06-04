import IrrigationCard from '@/components/low-level/irrigationcard'
import Irrigationcard from '@/components/low-level/irrigationcard'
import CustomSelect from '@/components/low-level/select'
import Select from '@/components/low-level/select'
import TaskCard, { FarmTask } from '@/components/low-level/taskcard'
import Programmodal from '@/components/modal/programmodal'
import { formatLocalizedDate, toFaDigits } from '@/utils/format'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaPlus, FaWind } from 'react-icons/fa'
import { FiCloudRain } from 'react-icons/fi'
import { IoSunnyOutline } from 'react-icons/io5'
import { LuDroplets } from 'react-icons/lu'
import { TbTemperatureSun } from 'react-icons/tb'

export type FarmPriority = "high" | "medium" | "low";

export type FarmAction =
  | "urgent_irrigation"
  | "delay_irrigation"
  | "balanced_irrigation";

export interface FarmData {
  id: number;
  farmNumber: number;
  crop: string;

  priority: FarmPriority;
  action: FarmAction;

  condition: string;

  waterAmount: number;
  duration: number;

  bestTime: string;

  soilMoisture: number;
  confidence: string;

  // modal details
  currentSoilMoisture: number;
  weatherFactor: string;
  detailedDescription: string;

  suspensionUntil?: string;
}

const FARM_TASKS: FarmTask[] = [
  {
    id: 1,
    title: 'Field 1 Seeding Operation',
    description: 'Wheat seeding in the northern section of the field',
    priority: 'high',
    status: 'scheduled',
    machine: 'Tractor JD-9620R',
    operator: 'Ali Ahmadi',
    farm: 'Field #1',
    date: '2025/09/25',
    time: '06:00 - 14:00',
    start: '2025/09/25',
    end: '2025/09/27',
    progress: 0,
  },
  {
    id: 2,
    title: 'Corn Harvesting',
    description: 'Harvesting corn from Field #3',
    priority: 'urgent',
    status: 'in_progress',
    machine: 'Combine NH-CR8080',
    operator: 'Mohammad Rezaei',
    farm: 'Field #3',
    date: '2025/09/20',
    time: '07:00 - 16:00',
    start: '2025/09/20',
    end: '2025/09/23',
    progress: 65,
  },
  {
    id: 3,
    title: 'Fungicide Spraying',
    description: 'Applying fungicide in Field #2',
    priority: 'medium',
    status: 'completed',
    machine: 'Planting Robot AR-2024',
    operator: 'Auto System',
    farm: 'Field #2',
    date: '2025/09/28',
    time: '05:00 - 09:00',
    start: '2025/09/28',
    end: '2025/09/30',
    progress: 100,
  },
  {
    id: 4,
    title: 'Automated Irrigation',
    description: 'Night irrigation cycle for rice crops',
    priority: 'low',
    status: 'suspended',
    machine: 'Irrigation System IS-500',
    operator: 'Hassan Karimi',
    farm: 'Field #4',
    date: '2025/09/24',
    time: '20:00 - 04:00',
    start: '2025/09/24',
    end: '2025/09/30',
    progress: 0,
  },

  {
    id: 5,
    title: 'Soil Preparation',
    description: 'Deep plowing and soil conditioning for upcoming planting season',
    priority: 'high',
    status: 'in_progress',
    machine: 'Tractor JD-9620R',
    operator: 'Ali Ahmadi',
    farm: 'Field #5',
    date: '2025/09/26',
    time: '08:00 - 15:00',
    start: '2025/09/26',
    end: '2025/09/28',
    progress: 40,
  },
  {
    id: 6,
    title: 'Drone Field Survey',
    description: 'Aerial monitoring and crop health analysis',
    priority: 'medium',
    status: 'scheduled',
    machine: 'Drone XR-Pro',
    operator: 'Mohammad Rezaei',
    farm: 'All Fields',
    date: '2025/09/27',
    time: '09:00 - 11:00',
    start: '2025/09/27',
    end: '2025/09/27',
    progress: 0,
  },
  {
    id: 7,
    title: 'Fertilizer Application',
    description: 'Automated fertilizer distribution in greenhouse area',
    priority: 'medium',
    status: 'in_progress',
    machine: 'Sprayer ST-880',
    operator: 'System',
    farm: 'Greenhouse A',
    date: '2025/09/28',
    time: '06:00 - 10:00',
    start: '2025/09/28',
    end: '2025/09/29',
    progress: 55,
  },
  {
    id: 8,
    title: 'Equipment Maintenance Check',
    description: 'Routine inspection of harvesting equipment',
    priority: 'high',
    status: 'scheduled',
    machine: 'Harvester HX-900',
    operator: 'Ali Ahmadi',
    farm: 'Central Yard',
    date: '2025/09/29',
    time: '10:00 - 13:00',
    start: '2025/09/29',
    end: '2025/09/29',
    progress: 0,
  },
];

export default function Scheduling() {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const items = [
    { id: 1, name: t("filters.alerts.schedule.all") },
    { id: 2, name: t("filters.alerts.schedule.scheduled") },
    { id: 3, name: t("filters.alerts.schedule.running") },
    { id: 4, name: t("filters.alerts.schedule.completed") },
    { id: 5, name: t("filters.alerts.schedule.suspended") },
  ];
  const [selectedUser, setSelectedUser] = useState(items[3]);

  const farmData: FarmData[] = [
    {
      id: 1,
      farmNumber: 1,
      crop: "Wheat",

      priority: "high",
      action: "urgent_irrigation",

      condition: "Low soil moisture and high temperature",

      waterAmount: 25,
      duration: 3,

      bestTime: "05:00 - 08:00",

      soilMoisture: 25,
      confidence: '92%',

      currentSoilMoisture: 25,
      weatherFactor: "Temperature above 35°C",
      detailedDescription:
        "Sensor data shows low soil moisture and high temperature. Immediate irrigation required before sunrise.",

      suspensionUntil: undefined,
    },

    {
      id: 2,
      farmNumber: 2,
      crop: "Corn",

      priority: "low",
      action: "balanced_irrigation",

      condition: "Optimal soil moisture conditions",

      waterAmount: 15,
      duration: 2,

      bestTime: "20:00 - 22:00",

      soilMoisture: 55,
      confidence: '85%',

      currentSoilMoisture: 55,
      weatherFactor: "Stable weather conditions",
      detailedDescription:
        "Soil moisture is in optimal range. Light irrigation recommended at night.",

      suspensionUntil: undefined,
    },

    {
      id: 3,
      farmNumber: 4,
      crop: "Rice",

      priority: "medium",
      action: "delay_irrigation",

      condition: "Rain expected in next 48 hours",

      waterAmount: 0,
      duration: 0,

      bestTime: "Suspended until 2025-09-28",

      soilMoisture: 70,
      confidence: '88%',

      currentSoilMoisture: 70,
      weatherFactor: "15mm rainfall forecast",
      detailedDescription:
        "Significant rainfall expected. Irrigation should be postponed.",

      suspensionUntil: "2025-09-28",
    },
  ];

  const handleConfirm = (farmId: any) => {
    alert(`Sending to farm number ${farmId} has been confirmed.`);
  };
  return (
    <div className='flex flex-col p-5 justify-center'>
      <div className="flex w-full justify-between items-center mb-5">
        <p className='sm:text-[1rem] dark:text-fg'>{t("scheduling.title")}</p>
        <span
          onClick={() => setIsModalOpen(true)}
          className="flex cursor-pointer items-center gap-2 border text-xs sm:text-sm rounded-xl px-4 py-2 font-bold bg-fg text-bg"
        >
          <FaPlus /> {t("scheduling.add_new")}
        </span>
      </div>

      <div className="flex w-full justify-between flex-wrap items-center border border-gray-200 dark:border-gray-500 p-5 rounded-xl ">
        <h3 className='text-sm md:text-[1rem] flex items-center gap-1 dark:text-fg'><i className='text-blue-600'><LuDroplets size={22} /></i> {t("scheduling.smart_irrigation")}</h3>
        <span className="flex items-center gap-2 border text-xs rounded-lg dark:text-fg px-3 p-1  border-gray-200 dark:border-gray-500">{t("scheduling.based_on_weather")}</span>

        <div className='border-gray-200 dark:border-gray-500 p-5 rounded-xl border my-5 dark:text-fg w-full'>
          <p className='text-sm md:text-[1rem] w-full'>{t("scheduling.current_weather")}</p>

          <div className='flex justify-between gap-2 lg:flex-row flex-col mt-5 w-11/12'>
            <p className=' flex items-center gap-1'><i className='text-orange-500'><TbTemperatureSun size={25} /></i>{toFaDigits(t("scheduling.temperature", { value: 28 }))}</p>
            <p className=' flex items-center gap-1'><i className='text-blue-500'><LuDroplets size={25} /></i>{toFaDigits(t("scheduling.humidity", { value: 65 }))}</p>
            <p className=' flex items-center gap-1'><i className='text-gray-500'><FaWind size={25} /></i>{toFaDigits(t("scheduling.wind", { value: 12 }))}</p>
            <p className=' flex items-center gap-1'><i className='text-yellow-600'><IoSunnyOutline size={25} /></i> {t("scheduling.sunny")}</p>
            <p className=' flex items-center gap-1'><i className='text-blue-400'><FiCloudRain size={25} /></i>{toFaDigits(t("scheduling.precipitation", { value: 0 }))}</p>
          </div>
        </div>

        <div className="w-full flex lg:flex-row gap-3 flex-col justify-between items-center">
          {farmData.map((farm, i) => (
            <IrrigationCard
              key={i}
              className='lg:w-[32%] w-full'
              farmNumber={farm.farmNumber}
              crop={farm.crop}
              priority={farm.priority as any} // استفاده از as any برای رفع خطای موقت TypeScript در این فایل، چون در فایل کامپوننت نوع داده محدود شده است.
              action={farm.action}
              condition={farm.condition}
              waterAmount={farm.waterAmount}
              duration={farm.duration}
              bestTime={farm.bestTime}
              soilMoisture={farm.soilMoisture}
              confidence={farm.confidence}
              onConfirm={() => handleConfirm(farm.farmNumber)}

              // === پراپ‌های اضافه شده برای Modal ===
              currentSoilMoisture={farm.currentSoilMoisture}
              weatherFactor={farm.weatherFactor}
              detailedDescription={farm.detailedDescription}
              suspensionUntil={farm.suspensionUntil}
            // ======================================
            />
          ))}
        </div>

        <div className='border-gray-200 dark:border-gray-500 p-5 rounded-xl border my-5 dark:text-fg w-full'>
          <p className='text-sm md:text-[1rem] w-full'>{t("scheduling.forecast_5d")}</p>

          <div className='flex md:flex-row flex-col justify-between gap-5 mt-5'>
            <span className='border py-2 border-gray-200 dark:border-gray-500 w-full text-sm'>
              <p className=' text-center'>{toFaDigits("26")}</p>
              <i className='text-yellow-500 flex justify-center'><IoSunnyOutline size={25} /></i>
              <p className=' text-center'>{toFaDigits("30°C")}</p>
              <p className=' text-center text-gray-500'>{toFaDigits("0mm")}</p>
            </span>
            <span className='border py-2 border-gray-200 dark:border-gray-500 w-full text-sm'>
              <p className=' text-center'>{toFaDigits("27")}</p>
              <i className='text-blue-400 flex justify-center'><FiCloudRain size={25} /></i>
              <p className=' text-center'>{toFaDigits("25°C")}</p>
              <p className=' text-center text-gray-500'>{toFaDigits("0mm")}</p>
            </span>
            <span className='border py-2 border-gray-200 dark:border-gray-500 w-full text-sm'>
              <p className=' text-center'>{toFaDigits("28")}</p>
              <i className='text-gray-500 flex justify-center'><IoSunnyOutline size={25} /></i>
              <p className=' text-center'>{toFaDigits("22°C")}</p>
              <p className=' text-center text-gray-500'>{toFaDigits("15mm")}</p>
            </span>
            <span className='border py-2 border-gray-200 dark:border-gray-500 w-full text-sm'>
              <p className=' text-center'>{toFaDigits("29")}</p>
              <i className='text-yellow-500 flex justify-center'><IoSunnyOutline size={25} /></i>
              <p className=' text-center'>{toFaDigits("27°C")}</p>
              <p className=' text-center text-gray-500'>{toFaDigits("8mm")}</p>
            </span>
            <span className='border py-2 border-gray-200 dark:border-gray-500 w-full text-sm'>
              <p className=' text-center'>{toFaDigits("30")}</p>
              <i className='text-yellow-500 flex justify-center'><IoSunnyOutline size={25} /></i>
              <p className=' text-center'>{toFaDigits("29°C")}</p>
              <p className=' text-center text-gray-500'>{toFaDigits("0mm")}</p>
            </span>
          </div>
        </div>
      </div>


      <div className="border border-gray-200 dark:border-gray-500 rounded-xl p-5 my-5">
        <div className="flex md:flex-row flex-col items-center justify-between gap-5">
          <CustomSelect
            options={items}
            className="w-1/5 lg:w-1/4 min-w-fit  text-sm "
            initialValueId={0}
            onChange={setSelectedUser}
          />

          <p className='text-gray-600  dark:text-gray-300'>{t("scheduling.total_plans")}: {toFaDigits(4)}</p>
        </div>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-2 justify-between gap-4">
        {FARM_TASKS.map((task, i) => (
          <TaskCard className=' w-full md:text-xs' key={i} task={task} />
        ))}
      </div>

      <Programmodal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
