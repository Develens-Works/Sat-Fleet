import React from "react";
import { useTranslation } from "react-i18next";
import { FiUser } from "react-icons/fi";
import { IoWarningOutline } from "react-icons/io5";

type UserStatus = "online" | "offline" | "away";

interface User {
    id: number;
    name: string;
    role: string;
    status: UserStatus;
    lastSeen?: number;
}

const users: User[] = [
    { id: 1, name: "John Miller", role: "Tractor Operator", status: "online" },
    { id: 2, name: "David Carter", role: "Harvester Operator", status: "away", lastSeen: 15 },
    { id: 3, name: "Michael Brown", role: "Field Technician", status: "offline", lastSeen: 120 },
    { id: 4, name: "James Wilson", role: "Irrigation Specialist", status: "online" },
    { id: 5, name: "Robert Taylor", role: "Drone Operator", status: "online" },
    { id: 6, name: "William Anderson", role: "Maintenance Engineer", status: "offline", lastSeen: 240 },
    { id: 7, name: "Daniel Thomas", role: "Farm Supervisor", status: "away", lastSeen: 45 },
    { id: 8, name: "Matthew Jackson", role: "Combine Operator", status: "online" },
    { id: 9, name: "Andrew White", role: "Logistics Coordinator", status: "offline", lastSeen: 300 },
    { id: 10, name: "Christopher Harris", role: "Sensor Technician", status: "online" },
    { id: 11, name: "Joshua Martin", role: "Seeder Operator", status: "online" },
    { id: 12, name: "Ryan Thompson", role: "Field Analyst", status: "away", lastSeen: 60 },
    { id: 13, name: "Kevin Martinez", role: "Equipment Manager", status: "online" },
    { id: 14, name: "Brian Clark", role: "Sprayer Operator", status: "offline", lastSeen: 90 },
    { id: 15, name: "Jason Lewis", role: "Farm Technician", status: "online" },
];

const statusConfig: Record<UserStatus, { label: string; color: string }> = {
    online: { label: "Online", color: "bg-green-500" },
    offline: { label: "Offline", color: "bg-gray-400" },
    away: { label: "Away", color: "bg-orange-500" },
};

export default function Users() {
    const { t } = useTranslation();

    return (
        <div className="text-start py-3">

            <div className="border border-gray-200 dark:border-gray-500 rounded-2xl mt-5 text-sm md:text-[1rem] text-black dark:text-fg p-5">

                {/* Header */}
                <p className="w-full text-start mb-3 flex items-center gap-2">
                    <FiUser size={25} />
                    {t("settings.user_mgmt.title")}
                </p>

                {/* Access section */}
                <div className="flex md:flex-row flex-col items-center justify-between">
                    <div className="text-start py-3">
                        <p className="font-semibold flex items-center gap-2">
                            {t("settings.user_mgmt.access_mgmt")}
                        </p>
                        <p className="text-gray-500 text-sm">
                            {t("settings.user_mgmt.access_desc")}
                        </p>
                    </div>

                    <span className="px-3 py-1 text-sm bg-bg border border-gray-200 dark:border-gray-500 font-semibold rounded-xl">
                        {t("settings.user_mgmt.role_mgmt")}
                    </span>
                </div>

                <hr className="my-4" />

                {/* Users list title */}
                <p className="mb-3 flex items-center gap-2">
                    {t("settings.user_mgmt.recent_users")}
                </p>

                {/* Users */}
                <div className="flex flex-col gap-2">

    {users.map((user) => {
        const status = statusConfig[user.status];

        return (
            <div
                key={user.id}
                className="
                    group
                    flex items-center justify-between
                    gap-4
                    px-4 py-3
                    rounded-xl
                    border border-gray-100 dark:border-gray-800
                    bg-white dark:bg-gray-900
                    hover:bg-gray-50 dark:hover:bg-gray-800
                    transition-all duration-200
                "
            >

                {/* LEFT SECTION */}
                <div className="flex items-center gap-3 min-w-0">

                    {/* Avatar */}
                    <div
                        className="
                            relative
                            w-10 h-10
                            rounded-full
                            bg-gradient-to-br from-indigo-500 via-blue-500 to-sky-500
                            flex items-center justify-center
                            text-white font-semibold
                            shadow-sm
                            shrink-0
                        "
                    >
                        {user.name.charAt(0).toUpperCase()}

                        {/* online dot (optional feel) */}
                        {user.status === "online" && (
                            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" />
                        )}
                    </div>

                    {/* TEXT */}
                    <div className="flex flex-col min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                            {user.name}
                        </p>

                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                            {user.role}
                        </p>
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div className="flex items-center gap-3 shrink-0">

                    {/* STATUS BADGE */}
                    <div
                        className={`
                            flex items-center gap-2
                            px-2.5 py-1
                            rounded-full
                            text-xs font-medium
                            border
                            ${status.color || "bg-gray-100 text-gray-600 border-gray-200"}
                        `}
                    >
                        <span className={`w-2 h-2 rounded-full ${status.color}`} />
                        <span className="capitalize">
                            {user.status === "offline" && user.lastSeen
                                ? `${user.lastSeen}m ago`
                                : status.label}
                        </span>
                    </div>

                    {/* ACTION (optional UI feel) */}
                    <button
                        className="
                            opacity-0 group-hover:opacity-100
                            transition
                            text-xs
                            px-2 py-1
                            rounded-lg
                            bg-gray-100 dark:bg-gray-800
                            text-gray-600 dark:text-gray-300
                            hover:bg-gray-200 dark:hover:bg-gray-700
                        "
                    >
                        View
                    </button>

                </div>

            </div>
        );
    })}

</div>

            </div>

            {/* Warning */}
            <span className="md:text-sm text-xs flex items-center gap-2 border border-gray-200 text-gray-500 dark:text-fg dark:border-gray-500 rounded-xl mt-5 p-5">
                <IoWarningOutline />
                {t("settings.user_mgmt.warning")}
            </span>

        </div>
    );
}