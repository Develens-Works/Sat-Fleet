import { toFaDigits } from '@/utils/format';
import { t } from 'i18next';
import React from 'react';
import { CiMenuKebab } from 'react-icons/ci';
import { FaRegStar } from 'react-icons/fa'; // FaUserCircle, FaPhoneAlt, etc. are not used, so I removed them to clean up.
import { FiPhone } from 'react-icons/fi';
import { GoPulse } from 'react-icons/go';
import { IoLocationOutline } from 'react-icons/io5';

// --- Interface Definition ---
export type OperatorStatus = "active" | "inactive" | "leave";

export interface OperatorData {
  id?: number;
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

interface OperatorCardProps {
  operatorData: OperatorData;
  className?: string;
}

const statusConfig: Record<
  OperatorStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Active",
    className: "text-[#016630] bg-[#dbfce7]",
  },
  inactive: {
    label: "Inactive",
    className: "text-[#9f2d3e] bg-[#ffedd4]",
  },
  leave: {
    label: "On Leave",
    className: "text-[#9f4560] bg-[#ffedd4]",
  },
};

const getStatusColor = (status: OperatorStatus): string => {
  return statusConfig[status]?.className || "text-gray-600 bg-gray-100";
};

// --- Main Component ---
// Correct TypeScript function component definition using the Props interface
const OperatorCard: React.FC<OperatorCardProps> = ({ operatorData, className }) => {
        const statusColor = getStatusColor(operatorData.status);

        // 1. Split the name into parts (e.g., ['علی', 'احمدی'])
        const nameParts = operatorData.name.split(' ');

        // 2. Get the first initial (e.g., 'ع')
        const firstNameInitial = nameParts[0] ? nameParts[0].slice(0, 1) : '';

        // 3. Get the last initial (e.g., 'ا'), safely checking if the last name exists
        const lastNameInitial = nameParts.length > 1 ? nameParts[nameParts.length - 1].slice(0, 1) : '';

        // 4. Combine them (e.g., 'عا')
        const initials = firstNameInitial + lastNameInitial;
        return (
            <div className={`  border border-gray-200 dark:border-gray-500 rounded-xl p-5 dark:bg-card ${className}`}>

                {/* 1. Header: Name, Title, and Status */}
                <div className='flex gap-3 justify-between items-start pb-4 mb-4'>
                    <div className='flex items-center gap-4'>
                        {/* User Icon or Avatar */}
                        <span className='w-12 h-12 flex justify-center items-center rounded-full bg-gray-200'>{initials}</span>

                        <div>
                            <p className='text-[1rem] text-gray-900 dark:text-fg'>{operatorData.name}</p>
                            <p className='text-sm text-nowrap text-gray-500 dark:text-gray-400'>{operatorData.title}</p>
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className='flex justify-end items-center gap-2'>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor}`}>
                            {operatorData.status}
                        </span>
                        <i className='dark:text-fg'><CiMenuKebab /></i>
                    </div>
                </div>

                {/* 2. Contact and Location */}
                <div className='space-y-3 text-xs  md:text-sm mb-4 text-gray-800 dark:text-fg border-b border-gray-200 dark:border-gray-500 pb-4'>
                    <div className='flex items-center gap-3'>
                        <FiPhone className='text-gray-500 w-4 h-4 flex-shrink-0' />
                        <p className='text-md '>{toFaDigits(operatorData.phone)}</p>
                    </div>
                    <div className='flex items-center gap-3'>
                        <IoLocationOutline className='text-gray-500 w-5 h-5 flex-shrink-0' />
                        <p className='text-md'>{toFaDigits(operatorData.farm)}</p>
                    </div>
                    <div className='flex items-center gap-2 text-gray-900 dark:text-fg'>
                        <FaRegStar className='text-yellow-600 w-5 h-5' />
                        <span className='  '>{toFaDigits(operatorData.rating)}/{toFaDigits(5)}</span>
                        <span className=' '>{t("card.score")}</span>
                    </div>

                    <div className='flex items-center gap-2 text-gray-600'>
                        <GoPulse className='w-4 h-4' />
                        <p className='text-gray-900 dark:text-fg'>{t("settings.security.last_activity", { when: toFaDigits(operatorData.lastActivity) })}</p>
                    </div>
                </div>

                {/* 4. Experience and Total Hours */}
                <div className='flex text-sm w-full items-center flex-col justify-between'>
                    <div className='flex w-full justify-between items-center'>
                        <p className='text-gray-500 dark:text-gray-400'>{t("card.work_history")}:</p>
                        <p className=' dark:text-fg'>{toFaDigits(operatorData.experienceYears)} {t("card.year")}</p>
                    </div>
                    <div className='flex w-full justify-between items-center'>
                        <p className='text-gray-500 dark:text-gray-400'>{t("card.working_hours")}:</p>
                        <p className=' dark:text-fg'>{toFaDigits(operatorData.totalHours.toLocaleString())} </p>
                    </div>
                </div>

            </div>
    );
};

export default OperatorCard;
