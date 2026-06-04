import { formatLocalizedDate, toFaDigits } from '@/utils/format';
import React from 'react';
import { FaExclamationTriangle, FaGasPump, FaUserCircle, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { FiUser } from 'react-icons/fi';
import { GrStatusWarning } from 'react-icons/gr';
import { HiMiniArrowTrendingUp } from 'react-icons/hi2';
import { IoIosPin, IoMdCheckmarkCircleOutline } from 'react-icons/io';
import { IoLocationOutline, IoWarningOutline } from 'react-icons/io5';
import { LuClock } from 'react-icons/lu';
import { RiErrorWarningLine, RiGasStationLine } from 'react-icons/ri';

interface AlertData {
    title: string;
    level:
        | 'بالا'
        | 'متوسط'
        | 'پایین'
        | 'فوری'
        | 'High'
        | 'Medium'
        | 'Low'
        | 'Critical';

    status:
        | 'فعال'
        | 'خوانده شده'
        | 'حل شده'
        | 'Active'
        | 'Read'
        | 'Resolved';

    message: string;
    equipment: string;
    location: string;
    operator: string;
    timestamp: string;
}

// Normalize level
const normalizeLevel = (level: string) => {
    switch (level) {
        case 'بالا':
        case 'High':
            return 'high';

        case 'متوسط':
        case 'Medium':
            return 'medium';

        case 'پایین':
        case 'Low':
            return 'low';

        case 'فوری':
        case 'Critical':
            return 'critical';

        default:
            return 'medium';
    }
};

// Normalize status
const normalizeStatus = (status: string) => {
    switch (status) {
        case 'فعال':
        case 'Active':
            return 'active';

        case 'خوانده شده':
        case 'Read':
            return 'read';

        case 'حل شده':
        case 'Resolved':
            return 'resolved';

        default:
            return 'active';
    }
};

const getLevelStyle = (level: AlertData['level']) => {
    switch (normalizeLevel(level)) {
        case 'high':
            return 'bg-[#ffedd4] text-[#9f0712]';

        case 'medium':
            return 'bg-[#fef9c2] text-[#894b1f]';

        case 'low':
            return 'bg-[#dbfce7] text-[#016630]';

        case 'critical':
            return 'bg-[#ffe2e2] text-[#9F1522]';

        default:
            return 'bg-gray-100 text-gray-500';
    }
};

const getIconStyle = (level: AlertData['level']) => {
    switch (normalizeLevel(level)) {
        case 'high':
            return 'text-[#9f0712]';

        case 'medium':
            return 'text-[#894b1f]';

        case 'low':
            return 'text-[#016630]';

        case 'critical':
            return 'text-[#9F1522]';

        default:
            return 'text-gray-500';
    }
};

const getBoxStyle = (level: AlertData['level']) => {
    switch (normalizeLevel(level)) {
        case 'high':
            return 'bg-[#ffedd4]';

        case 'medium':
            return 'bg-[#dbeafe]';

        case 'low':
            return 'bg-[#dbfce7]';

        case 'critical':
            return 'bg-[#ffe2e2]';

        default:
            return 'bg-gray-100';
    }
};

const getStatusColor = (status: AlertData['status']) => {
    switch (normalizeStatus(status)) {
        case 'active':
            return 'text-[#9F1522] bg-[#ffe2e2]';

        case 'read':
            return 'bg-[#dbeafe] text-[#1957b9]';

        case 'resolved':
            return 'text-[#01684d] bg-[#dbfce7]';

        default:
            return 'text-gray-600 bg-gray-100';
    }
};

// Interface for Component Props
interface AlertTabCardProps {
    alertitems: any; // Renamed to accurately reflect the single item
}

const AlertTabCard: React.FC<AlertTabCardProps> = ({ alertitems }) => {

    const {
        title,
        level,
        status, // Destructure the new status field
        message,
        equipment,
        location,
        operator,
        timestamp
    } = alertitems; // 💡 Using the passed prop, not sampleAlertData

    const levelStyle = getLevelStyle(level);
    const boxStyle = getBoxStyle(level);
    const statusColor = getStatusColor(status);
    const IconStyle = getIconStyle(level);

    return (
        <div className={`flex  my-5 p-4 rounded-xl border-l-4 ${boxStyle} `}>
            {level === 'فوری' || level === 'بالا' ? <IoWarningOutline className={`${IconStyle} text-2xl ml-2 md:m-5`} /> :
                level === 'پایین' ? <IoMdCheckmarkCircleOutline className={`${IconStyle} text-2xl  ml-2 md:m-5`} /> :
                    <RiErrorWarningLine className={`${IconStyle} text-2xl  ml-2 md:m-5`} />}

            <div className='w-full'>
                {/* 1. Header: Title, Level, and Icon */}
                <div className="flex justify-start items-center md:gap-5 gap-2 mb-2">
                    <div className="flex items-center gap-3">
                        <h3 className="lg:text-sm text-xs font-semibold">{title}</h3>
                    </div>
                    {/* 4. Footer: Status and Action (New) */}
                    <div className=' flex justify-end'>
                        <span className={`flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full ${statusColor}`}>
                            {/* <GrStatusWarning className='w-3 h-3' /> */}
                            {status}
                        </span>
                    </div>
                    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${levelStyle.replace('bg-', 'bg-').replace('text-', 'text-')}`}>
                        {level}
                    </span>
                </div>

                {/* 2. Main Message */}
                <p className="lg:text-sm text-xs my-2 text-gray-500 w-full text-start">
                    {toFaDigits(message)}
                </p>

                {/* 3. Details Grid */}
                <div className="flex md:flex-row flex-col text-xs gap-5 md:text-sm text-gray-500">
                    {/* Equipment */}
                    <div className="flex items-center gap-2 text-xs">
                        <HiMiniArrowTrendingUp className="w-4 h-4 text-gray-500" />
                        <span className="">{toFaDigits(equipment)}</span>
                    </div>

                    {/* Operator */}
                    <div className="flex items-center gap-2 text-xs">
                        <FiUser className="w-4 h-4 text-gray-500" />
                        <span>{operator}</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-xs ">
                        <IoLocationOutline className="w-4 h-4 text-gray-500" />
                        <span>{location}</span>
                    </div>

                    {/* Timestamp */}
                    <div className="flex items-center gap-2 text-xs">
                        <LuClock className="w-4 h-4 text-gray-500" />
                        <span>{formatLocalizedDate(timestamp)}</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AlertTabCard;
