import { formatLocalizedDate, toFaDigits } from '@/utils/format';
import { t } from 'i18next';
import { FC, ReactNode } from 'react';
import { CiCalendar, CiLocationOn } from 'react-icons/ci';
import { FaRegTrashAlt } from 'react-icons/fa';
import { FiEdit } from 'react-icons/fi';
import { GiFarmTractor } from 'react-icons/gi';
import { IoMdTime } from 'react-icons/io';
import { IoPersonOutline } from 'react-icons/io5';

export type TaskStatus =
    | 'scheduled'
    | 'in_progress'
    | 'completed'
    | 'suspended'
    | 'started';

export type TaskPriority =
    | 'urgent'
    | 'high'
    | 'medium'
    | 'low';

export interface FarmTask {
    id: number;
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    machine: string;
    operator: string;
    farm: string;
    date: string;
    time: string;
    start: string;
    end: string;
    progress?: number;
}

interface TaskCardProps {
    task: FarmTask;
    className?: string;
}

interface DetailRowProps {
    Icon?: ReactNode;
    label?: string;
    value: string | number | undefined;
}

const TaskCard: FC<TaskCardProps> = ({ task, className }) => {
    const getStatusColor = (status: TaskStatus) => {
        switch (status) {
            case 'in_progress':
            case 'started':
                return 'bg-emerald-50 text-emerald-700 border-emerald-200';

            case 'completed':
                return 'bg-gray-50 text-gray-700 border-gray-200';

            case 'suspended':
                return 'bg-orange-50 text-orange-700 border-orange-200';

            case 'scheduled':
                return 'bg-blue-50 text-blue-700 border-blue-200';

            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    const getPriorityColor = (priority: TaskPriority) => {
        switch (priority) {
            case 'urgent':
                return 'bg-red-50 text-red-700 border-red-200';

            case 'high':
                return 'bg-orange-50 text-orange-700 border-orange-200';

            case 'medium':
                return 'bg-yellow-50 text-yellow-800 border-yellow-200';

            case 'low':
                return 'bg-green-50 text-green-700 border-green-200';

            default:
                return 'bg-gray-50 text-gray-600';
        }
    };

    const statusClasses = getStatusColor(task.status);
    const priorityClasses = getPriorityColor(task.priority);

    const DetailRow: FC<DetailRowProps> = ({ Icon, label, value }) => (
        <div className="flex items-center justify-between py-1 text-sm">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-300">
                {Icon && <span className="text-lg">{Icon}</span>}
                {label && <span>{label}</span>}
            </div>

            <span className="font-medium text-gray-800 dark:text-gray-100">
                {toFaDigits(value)}
            </span>
        </div>
    );

    return (
        <div
            className={`
                ${className}
                bg-white dark:bg-gray-900
                border border-gray-100 dark:border-gray-700
                rounded-2xl shadow-sm hover:shadow-md
                transition-all duration-300
                overflow-hidden
            `}
        >
            <div className="p-5 space-y-4">

                {/* HEADER */}
                <div className="flex justify-between gap-3">
                    <div>
                        <h2 className="text-base md:text-lg font-bold text-gray-900 dark:text-white">
                            {toFaDigits(task.title)}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            {task.description}
                        </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <span className={`px-2 py-1 text-xs rounded-full border ${priorityClasses}`}>
                            {task.priority}
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full border ${statusClasses}`}>
                            {task.status}
                        </span>
                    </div>
                </div>

                {/* DETAILS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <DetailRow Icon={<GiFarmTractor />} value={task.machine} />
                    <DetailRow Icon={<IoPersonOutline />} value={task.operator} />
                    <DetailRow Icon={<CiLocationOn />} value={task.farm} />
                    <DetailRow Icon={<CiCalendar />} value={formatLocalizedDate(task.date)} />
                    <DetailRow Icon={<IoMdTime />} value={task.time} />
                </div>

                {/* DATE RANGE */}
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>{formatLocalizedDate(task.start)}</span>
                    <span className="text-xs">→</span>
                    <span>{formatLocalizedDate(task.end)}</span>
                </div>

                {/* PROGRESS */}
                {task.status === 'in_progress' && task.progress !== undefined && (
                    <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">
                                {t("card.progress")}
                            </span>
                            <span className="font-medium text-emerald-600">
                                {toFaDigits(task.progress)}%
                            </span>
                        </div>

                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-emerald-500 transition-all duration-500"
                                style={{ width: `${task.progress}%` }}
                            />
                        </div>
                    </div>
                )}

                {/* ACTIONS */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">

                    <div className="flex gap-2">
                        {task.status === 'in_progress' && (
                            <button className="px-3 py-1 text-xs rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition">
                                {t("card.complete")}
                            </button>
                        )}

                        {task.status === 'scheduled' && (
                            <button className="px-3 py-1 text-xs rounded-lg bg-black text-white hover:bg-gray-800 transition">
                                {t("card.start")}
                            </button>
                        )}

                        {task.status === 'suspended' && (
                            <button className="px-3 py-1 text-xs rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition">
                                {t("card.resume")}
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-3 text-gray-500">
                        <FiEdit className="cursor-pointer hover:text-blue-600 transition" />
                        <FaRegTrashAlt className="cursor-pointer hover:text-red-600 transition" />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TaskCard;
