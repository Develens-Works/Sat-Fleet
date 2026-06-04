import { FC, useState } from 'react';
import { HiOutlineX } from 'react-icons/hi';
import LabeledselectInput from '../low-level/labeledselectInput';
import Timeinput from '../low-level/timeinput';
import { useTranslation } from 'react-i18next';
import { registerFleet } from '@/redux/thunks/userFarmsThunks';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '@/app/store';

interface FleetmodalProps {
    isOpen: boolean;
    onClose: () => void;
}

const operatorItems = [
    { id: 0, name: "Auto Assignment" },

    { id: 1, name: "John Miller" },
    { id: 2, name: "David Carter" },
    { id: 3, name: "Michael Brown" },
    { id: 4, name: "James Wilson" },
    { id: 5, name: "Robert Taylor" },
    { id: 6, name: "William Anderson" },
    { id: 7, name: "Daniel Thomas" },
    { id: 8, name: "Matthew Jackson" },
    { id: 9, name: "Andrew White" },
    { id: 10, name: "Christopher Harris" },
    { id: 11, name: "Joshua Martin" },
    { id: 12, name: "Ryan Thompson" },
    { id: 13, name: "Kevin Martinez" },
    { id: 14, name: "Brian Clark" },
    { id: 15, name: "Jason Lewis" },
    { id: 16, name: "Eric Walker" },
    { id: 17, name: "Justin Hall" },
    { id: 18, name: "Scott Allen" },
    { id: 19, name: "Steven Young" },
    { id: 20, name: "Mark King" },
];

const Fleetmodal: FC<FleetmodalProps> = ({
    isOpen, onClose,
}) => {
    const { t } = useTranslation();
    const [name, setName] = useState('');
    const [orgId, setOrgId] = useState('');
    const [deviceId, setDeviceId] = useState('');
    const [operatorId, setOperatorId] = useState('');
    const [sensorData, setSensorData] = useState({});
    const [planningStatus, setPlanningStatus] = useState('');
    const [maintenanceStatus, setMaintenanceStatus] = useState('');
    const { handleSubmit, register, setValue, formState: { errors } } = useForm();
    const dispatch = useAppDispatch();
    const onSubmit = (data: any) => {
        // اینجا می‌توانید `registerFleet` را برای ارسال داده‌ها به ریداکس استفاده کنید
        // به جای `data` می‌توانید داده‌های فرم را به `registerFleet` ارسال کنید
        // اگر می‌خواهید درخواست API را ارسال کنید، اینجا انجام دهید
        dispatch(registerFleet(data));  // فرض کنید dispatch از `useAppDispatch` استفاده می‌شود
    };

    // 1. Call ALL hooks unconditionally first
    if (!isOpen) return null;

    const timeitems = [
        { id: 1, name: t("filters.priority.urgent") },
        { id: 2, name: t("filters.priority.high") },
        { id: 3, name: t("filters.priority.medium") },
        { id: 4, name: t("filters.priority.low") },
    ];

    const items = [
        { id: 1, name: t("filters.farms.farm_n", { n: 1 }) },
        { id: 2, name: t("filters.farms.farm_n", { n: 2 }) },
        { id: 3, name: t("filters.farms.farm_n", { n: 3 }) },
        { id: 4, name: t("filters.farms.farm_n", { n: 4 }) },
    ];

    return (
        <div
            className="fixed w-full text-xs md:text-sm inset-0 z-[50000] bg-gray-900 bg-opacity-75 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-bg dark:bg-card text-fg rounded-xl w-full md:max-w-[55%] xl:max-w-[35%] max-w-full h-fit shadow-2xl transform transition-all duration-300"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}
                <div className="p-5 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="md:text-lg text-sm font-bold flex items-center gap-1">
                        {t("fleet.add_new")}
                    </h3>
                    <button onClick={onClose} className='text-xl text-fg hover:text-slate-700 dark:hover:text-slate-300'><HiOutlineX /></button>
                </div>

                {/* Main Content (Form) */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-5">

                    {/* Name Field */}
                    <div className="flex w-full flex-col gap-2 text-xs sm:text-sm">
                        <label htmlFor="name" className="text-fg">{t("fleet.name")}</label>
                        <input
                            id="name"
                            type="text"
                            placeholder={t("fleet.name_placeholder")}
                            className="p-1.5 border bg-card text-fg sm:text-[0.9rem] border-gray-200 dark:border-gray-400 rounded-lg "
                            {...register("name", { required: "Name is required" })}
                        />
                        {/* {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>} */}
                    </div>

                    {/* Org ID Field */}
                    <div className="flex w-full flex-col gap-2 text-xs sm:text-sm">
                        <label htmlFor="orgId" className="text-fg">{t("fleet.org_id")}</label>
                        <input
                            id="orgId"
                            type="text"
                            placeholder={t("fleet.org_id_placeholder")}
                            className="p-1.5 border bg-card text-fg sm:text-[0.9rem] border-gray-200 dark:border-gray-400 rounded-lg "
                            {...register("orgId", { required: "Organization ID is required" })}
                        />
                        {/* {errors.orgId && <p className="text-red-500 text-xs">{errors.orgId.message}</p>} */}
                    </div>

                    {/* Device ID Field */}
                    <div className="flex w-full flex-col gap-2 text-xs sm:text-sm">
                        <label htmlFor="deviceId" className="text-fg">{t("fleet.device_id")}</label>
                        <input
                            id="deviceId"
                            type="text"
                            placeholder={t("fleet.device_id_placeholder")}
                            className="p-1.5 border bg-card text-fg sm:text-[0.9rem] border-gray-200 dark:border-gray-400 rounded-lg "
                            {...register("deviceId", { required: "Device ID is required" })}
                        />
                        {/* {errors.deviceId && <p className="text-red-500 text-xs">{errors.deviceId.message}</p>} */}
                    </div>

                    {/* Operator Field */}
                    <LabeledselectInput
                        label={t("fleet.operator")}
                        id="operator-input"
                        value=""
                        items={operatorItems}
                        onChange={(e) => setOperatorId(e.target.value)}
                    />

                    {/* Sensor Data Field (textarea for JSON) */}
                    <div className="flex flex-col gap-1">
                        <label htmlFor="sensorData" className="font-semibold text-xs text-gray-700 dark:text-gray-300">{t("fleet.sensor_data")}</label>
                        <textarea
                            id="sensorData"
                            rows={2}
                            placeholder={t("fleet.sensor_data_placeholder")}
                            className="p-2 border bg-card text-fg border-gray-200 dark:border-gray-400 rounded-lg "
                            {...register("sensorData", { required: "Sensor data is required" })}
                        />
                        {/* {errors.sensorData && <p className="text-red-500 text-xs">{errors.sensorData.message}</p>} */}
                    </div>

                    {/* Planning Status Field */}
                    <LabeledselectInput
                        label={t("fleet.planning_status")}
                        id="planningStatus-input"
                        value=""
                        items={timeitems}
                        onChange={(e) => setPlanningStatus(e.target.value)}
                    />

                    {/* Maintenance Status Field */}
                    <LabeledselectInput
                        label={t("fleet.maintenance_status")}
                        id="maintenanceStatus-input"
                        value=""
                        items={timeitems}
                        onChange={(e) => setMaintenanceStatus(e.target.value)}
                    />

                    <div className="flex justify-end gap-3 mt-auto h-fit border-gray-200">
                        <button
                            type="submit"
                            className="px-4 py-2 text-nowrap w-3/5 text-xs justify-center md:text-sm font-medium text-bg bg-fg rounded-lg hover:bg-bg hover:text-fg transition flex items-center gap-2"
                        >
                            {t("scheduling.save_program")}
                        </button>
                        <button
                            onClick={onClose}
                            className="px-4 text-xs py-2 w-2/5  md:text-sm font-medium text-fg bg-bg rounded-lg hover:bg-fg hover:text-bg transition"
                        >
                            {t("irrigation.cancellation")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Fleetmodal;
