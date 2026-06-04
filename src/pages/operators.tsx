import OperatorCard from '@/components/low-level/operatorcard';
import Search from '@/components/low-level/search'
import CustomSelect from '@/components/low-level/select';
import Operatormodal from '@/components/modal/operatormodal';
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { IoPersonAddOutline } from 'react-icons/io5';

export type OperatorStatus = "active" | "leave" | "inactive";

export interface OperatorData {
  id: number;
  name: string;
  title: string;
  status: OperatorStatus;
  phone: string;
  farm: string;
  rating: number;
  lastActivity: string;
  experienceYears: number;
  totalHours: number;
}

export const operatorItems: OperatorData[] = [
  {
    id: 1,
    name: "John Miller",
    title: "Tractor Operator",
    status: "active",
    phone: "+1 415 982 3345",
    farm: "Field 1",
    rating: 4.8,
    lastActivity: "2 hours ago",
    experienceYears: 8,
    totalHours: 2450,
  },
  {
    id: 2,
    name: "David Carter",
    title: "Combine Operator",
    status: "active",
    phone: "+1 212 555 0198",
    farm: "Field 3",
    rating: 4.9,
    lastActivity: "30 min ago",
    experienceYears: 12,
    totalHours: 3200,
  },
  {
    id: 3,
    name: "Michael Brown",
    title: "Irrigation Technician",
    status: "leave",
    phone: "+44 7700 900123",
    farm: "Field 4",
    rating: 4.6,
    lastActivity: "2 days ago",
    experienceYears: 6,
    totalHours: 1890,
  },
  {
    id: 4,
    name: "James Wilson",
    title: "Robotics Engineer",
    status: "active",
    phone: "+49 151 23456789",
    farm: "Field 2",
    rating: 4.7,
    lastActivity: "1 hour ago",
    experienceYears: 4,
    totalHours: 1650,
  },
  {
    id: 5,
    name: "Robert Taylor",
    title: "Field Supervisor",
    status: "active",
    phone: "+33 6 12 34 56 78",
    farm: "Field 5",
    rating: 4.5,
    lastActivity: "10 min ago",
    experienceYears: 10,
    totalHours: 4100,
  },
  {
    id: 6,
    name: "William Anderson",
    title: "Drone Operator",
    status: "inactive",
    phone: "+61 412 345 678",
    farm: "Field 6",
    rating: 4.3,
    lastActivity: "1 week ago",
    experienceYears: 5,
    totalHours: 980,
  },
  {
    id: 7,
    name: "Daniel Thompson",
    title: "Maintenance Engineer",
    status: "active",
    phone: "+1 646 555 7788",
    farm: "Field 1",
    rating: 4.7,
    lastActivity: "3 hours ago",
    experienceYears: 9,
    totalHours: 2750,
  },
  {
    id: 8,
    name: "Christopher Harris",
    title: "Harvest Specialist",
    status: "active",
    phone: "+1 310 555 2233",
    farm: "Field 3",
    rating: 4.9,
    lastActivity: "45 min ago",
    experienceYears: 11,
    totalHours: 3600,
  },
];

export default function Operators() {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const items = [
    { id: 0, name: t("filters.alerts.operator.all") },
    { id: 1, name: t("filters.alerts.operator.active") },
    { id: 2, name: t("filters.alerts.operator.vacation") },
    { id: 3, name: t("filters.alerts.operator.inactive") },
  ];
  const [selectedUser, setSelectedUser] = useState(items[0]);

  return (
    <section className="overflow-y-scroll h-[90vh]">
      <div className="flex justify-between items-center p-5">
        <h3 className='md:text-lg text-sm dark:text-fg'>{t("operators.title")}</h3>
        <span
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 border md:text-sm text-xs rounded-xl px-4 py-2 font-bold bg-fg text-bg"
        >
          <IoPersonAddOutline />
          {t("operators.add_new")}
        </span>
      </div>

      <div className="border border-gray-200 dark:border-gray-500 rounded-3xl p-5 mx-5">
        <div className="flex md:flex-row flex-col items-center justify-between gap-5">
          <Search text={t("operators.search_placeholder")} clsss="w-full min-w-[200px] dark:bg-card rounded-md bg-gray-100" />

          <CustomSelect
            options={items}
            className="w-1/5 min-w-fit text-sm md:text-sm"
            initialValueId={0}
            onChange={setSelectedUser}
          />
        </div>
      </div>

      <div className='p-5 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 justify-between gap-5'>
        {operatorItems.map((item: OperatorData, i: number) => (
          <OperatorCard key={i} operatorData={item} className='w-full' />
        ))}
      </div>

      <Operatormodal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  )
}
