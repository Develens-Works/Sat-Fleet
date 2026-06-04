import React, { useEffect, useState } from 'react'; // 📌 وارد کردن useState
import { CiCalendar } from 'react-icons/ci';
import { Calendar } from 'react-multi-date-picker';
import gregorian from "react-date-object/calendars/gregorian"
import gregorian_en from "react-date-object/locales/gregorian_en"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import arabic_ar from "react-date-object/locales/arabic_ar";
import arabic from "react-date-object/calendars/arabic";
import { FaPlus } from 'react-icons/fa';
import ProgramCard from '@/components/low-level/programcard';
import { HiOutlineLightningBolt } from 'react-icons/hi';
import LabeledselectInput from '@/components/low-level/labeledselectInput';
import { toFaDigits } from '@/utils/format';
import { useTranslation } from 'react-i18next';

interface MaintenanceTask {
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

export default function Maintenance() {
  const { t, i18n } = useTranslation();
  const lng = localStorage.getItem("i18nextLng");

  const taskData: MaintenanceTask[] = [
    {
      equipment: "Tractor JD-9620R",
      task: "Oil Change",
      priority: t("filters.priority.high"),
      status: t("filters.jobStatus.not_done"),
      plannedDate: "2025/09/15",
      technician: "John Miller",
      estimatedTime: "3 hours",
      runtime: "1,245 hours",
      requiredParts: ["Engine Oil", "Oil Filter"],
    },
    {
      equipment: "Planting Robot AR-2024",
      task: "Sensor Calibration",
      priority: t("filters.priority.low"),
      status: t("filters.jobStatus.done"),
      plannedDate: "2025/09/20",
      technician: "David Thompson",
      estimatedTime: "1 hour",
      runtime: "500 hours",
      requiredParts: ["Hydraulic Oil", "Humidity Sensor"],
    },
    {
      equipment: "Combine NH-CR8080",
      task: "Belt Replacement",
      priority: t("filters.priority.medium"),
      status: t("filters.jobStatus.in_progress"),
      plannedDate: "2025/09/25",
      technician: "Michael Anderson",
      estimatedTime: "5 hours",
      runtime: "2,100 hours",
      requiredParts: ["Drive Belt"],
    },
    {
      equipment: "Irrigation System IS-500",
      task: "Pump Inspection",
      priority: t("filters.priority.medium"),
      status: t("filters.jobStatus.not_done"),
      plannedDate: "2025/09/28",
      technician: "Maintenance Team",
      estimatedTime: "2 hours",
      runtime: "800 hours",
      requiredParts: ["Pump Seal Kit", "Valve Kit"],
    },
    {
      equipment: "Drone XR-Pro",
      task: "Battery Replacement",
      priority: t("filters.priority.high"),
      status: t("filters.jobStatus.in_progress"),
      plannedDate: "2025/09/30",
      technician: "Robert Wilson",
      estimatedTime: "1.5 hours",
      runtime: "350 hours",
      requiredParts: ["Lithium Battery Pack"],
    },
    {
      equipment: "Seeder AG-450",
      task: "Wheel Alignment",
      priority: t("filters.priority.low"),
      status: t("filters.jobStatus.done"),
      plannedDate: "2025/09/18",
      technician: "James Bennett",
      estimatedTime: "2 hours",
      runtime: "620 hours",
      requiredParts: [],
    },
    {
      equipment: "Sprayer ST-880",
      task: "Nozzle Cleaning",
      priority: t("filters.priority.medium"),
      status: t("filters.jobStatus.done"),
      plannedDate: "2025/09/10",
      technician: "Sarah Johnson",
      estimatedTime: "1 hour",
      runtime: "1,050 hours",
      requiredParts: ["Spray Nozzles"],
    },
    {
      equipment: "Excavator CAT-320",
      task: "Hydraulic System Repair",
      priority: t("filters.priority.high"),
      status: t("filters.jobStatus.not_done"),
      plannedDate: "2025/10/02",
      technician: "Emily Carter",
      estimatedTime: "6 hours",
      runtime: "3,200 hours",
      requiredParts: ["Hydraulic Hose", "Seal Kit"],
    },
    {
      equipment: "Field Sensor FS-12",
      task: "Firmware Update",
      priority: t("filters.priority.low"),
      status: t("filters.jobStatus.done"),
      plannedDate: "2025/09/12",
      technician: "System Automation Unit",
      estimatedTime: "0.5 hours",
      runtime: "120 hours",
      requiredParts: [],
    },
    {
      equipment: "Tractor JD-9620R",
      task: "Brake System Check",
      priority: t("filters.priority.high"),
      status: t("filters.jobStatus.in_progress"),
      plannedDate: "2025/10/05",
      technician: "John Miller",
      estimatedTime: "4 hours",
      runtime: "1,300 hours",
      requiredParts: ["Brake Pads", "Brake Fluid"],
    },
  ];

  const jobitems = [
    { id: 0, name: t("filters.jobStatus.all") },
    { id: 1, name: t("filters.jobStatus.not_done") },
    { id: 2, name: t("filters.jobStatus.in_progress") },
    { id: 3, name: t("filters.jobStatus.done") },
  ];

  const statusitems = [
    { id: 0, name: t("filters.priority.all") },
    { id: 1, name: t("filters.priority.high") },
    { id: 2, name: t("filters.priority.low") },
    { id: 3, name: t("filters.priority.medium") },
  ];

  const [job, setJob] = useState(jobitems[0].name);
  const [status, setStatus] = useState(statusitems[0].name);

  useEffect(() => {
    setJob(jobitems[0].name);
    setStatus(statusitems[0].name);
  }, [i18n.language]);

  // 📌 تابع فیلتر کردن
  const filteredTasks = taskData.filter(task => {
    const matchesStatus = job === jobitems[0].name || task.status === job;
    const matchesPriority = status === statusitems[0].name || task.priority === status;
    return matchesStatus && matchesPriority;
  });

  return (
    <div className='flex flex-col dark:text-fg p-5 justify-center'>
      <div className="flex w-full justify-between items-center mb-5">
        <h3 className='text-sm md:text-[1rem]'>{t("maintenance.title")}</h3>
        <span className="flex items-center gap-2 border text-xs text-nowrap md:text-sm  rounded-xl px-4 py-2 font-bold  bg-fg text-bg"><FaPlus /> {t("maintenance.new_plan")}</span>
      </div>

      <div className='flex justify-between gap-5 lg:flex-row flex-col'>
        <div className=' gap-5 p-5 min-w-fit  lg:w-1/5 w-full flex-col border border-gray-200 dark:border-gray-500 rounded-xl'>
          <p className='text-sm md:text-[1rem] mb-5 flex items-center gap-1'><CiCalendar /> {t("maintenance.calendar")}</p>

          <Calendar
            className='m-auto dark:bg-gray-300'
            value={new Date()}
            calendar={lng === "fa" ? persian : lng === "ar" ? arabic : gregorian}
            locale={
              lng === "fa"
                ? persian_fa
                : lng === "ar"
                  ? arabic_ar // یا islamic_ar اگر قمری بخوای
                  : gregorian_en
            }
          />

          <div className=" dark:text-fg border-gray-200 dark:border-gray-500 mt-5 rounded-3xl p-5">
            <p className='text-sm md:text-[1rem] mb-4 flex items-center gap-1'><HiOutlineLightningBolt size={25} /> {t("maintenance.overview")}</p>

            <div className='text-[0.9rem] flex justify-between items-center'>
              <p className='text-gray-500 dark:text-gray-400'>{t("maintenance.total_plans")}:</p>
              <p>{toFaDigits(2)}</p>
            </div>
            <div className='text-[0.9rem] flex justify-between items-center'>
              <p className='text-gray-500 dark:text-gray-400'>{t("maintenance.not_done")}:</p>
              <p className='text-red-500'>{toFaDigits(3)}</p>
            </div>
            <div className='text-[0.9rem] flex justify-between items-center'>
              <p className='text-gray-500 dark:text-gray-400'>{t("maintenance.in_progress")}:</p>
              <p className='text-blue-500'>{toFaDigits(1)}</p>
            </div>
            <div className='text-[0.9rem] flex justify-between items-center'>
              <p className='text-gray-500 dark:text-gray-400'>{t("maintenance.done")}:</p>
              <p className='text-green-500'>{toFaDigits(1)}</p>
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-3 w-full lg:w-4/5 md:w-full'>
          <div className="border border-gray-200 dark:border-gray-500 rounded-3xl p-5">
            <div className="flex md:flex-row flex-col items-center  gap-5">
              <LabeledselectInput
                label=""
                id="region-input"
                value={job}
                containerClassName='w-fit xl:w-1/4'
                items={jobitems}
                onChange={(e) => setJob(e.target.value)}
              />
              <LabeledselectInput
                label=""
                containerClassName='w-fit xl:w-1/4'
                id="region-input"
                value={status}
                items={statusitems}
                onChange={(e) => setStatus(e.target.value)}
              />
            </div>
          </div>

          {filteredTasks.map((task, index) => (
            <ProgramCard
              key={index}
              equipment={task.equipment}
              task={task.task}
              priority={task.priority}
              status={task.status}
              plannedDate={task.plannedDate}
              technician={task.technician}
              estimatedTime={task.estimatedTime}
              runtime={task.runtime}
              requiredParts={task.requiredParts}
            />
          ))}

          {filteredTasks.length === 0 && (
            <p className='text-center text-gray-500 p-10 dark:text-gray-400'>{t("maintenance.not_found")}</p>
          )}
        </div>
      </div>
    </div>
  )
}
