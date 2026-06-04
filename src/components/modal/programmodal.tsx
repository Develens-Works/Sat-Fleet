import { FC, useState } from 'react';
import { HiOutlineX } from 'react-icons/hi';
import LabeledselectInput from '../low-level/labeledselectInput';
import Timeinput from '../low-level/timeinput';
import { useTranslation } from 'react-i18next';

interface ProgrammodalProps {
    isOpen: boolean;
    onClose: () => void;
}

const operatorItems = [
  { id: 0, name: "Auto Assign" },
  { id: 1, name: "John Anderson" },
  { id: 2, name: "Michael Carter" },
  { id: 3, name: "David Wilson" },
  { id: 4, name: "James Thompson" },
  { id: 5, name: "Daniel Walker" },
  { id: 6, name: "Robert Miller" },
  { id: 7, name: "William Scott" },
];

const vehicleItems = [
  { id: 0, name: "Tractor JD-9620R" },
  { id: 1, name: "Combine NH-CR8080" },
  { id: 2, name: "Planting Robot AR-2024" },
  { id: 3, name: "Irrigation System IS-500" },
  { id: 4, name: "Seeder AG-450" },
  { id: 5, name: "Sprayer ST-880" },
  { id: 6, name: "Drone XR-Pro" },
  { id: 7, name: "Excavator CAT-320" },
];

const Programmodal: FC<ProgrammodalProps> = ({
    isOpen, onClose,
}) => {
    // 1. Call ALL hooks unconditionally first
    const { t } = useTranslation();
    const [time, setTime] = useState(''); // <--- Moved UP

    // 2. Then, you can use the state or props to conditionally render
    if (!isOpen) return null; // <--- Moved DOWN

    const timeitems = [
        { id: 1, name: t("filters.priority.urgent") },
        { id: 2, name: t("filters.priority.high") },
        { id: 2, name: t("filters.priority.medium") },
        { id: 2, name: t("filters.priority.low") },
    ];

    const items = [
        { id: 1, name: t("filters.farms.farm_n", { n: 1 }) },
        { id: 2, name: t("filters.farms.farm_n", { n: 2 }) },
        { id: 3, name: t("filters.farms.farm_n", { n: 3 }) },
        { id: 4, name: t("filters.farms.farm_n", { n: 4 }) },
    ];

    return (
        // Backdrop
        <div
            className="fixed w-full text-xs md:text-sm inset-0 z-[50000] bg-gray-900 bg-opacity-75 flex items-center justify-center p-4"
            onClick={onClose}
        >
            {/* Modal Content */}
            <div
                className="bg-bg dark:bg-card text-fg rounded-xl w-full md:max-w-[55%] xl:max-w-[35%] max-w-full h-fit shadow-2xl transform transition-all duration-300"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}
                <div className="p-5 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="md:text-lg text-sm font-bold flex items-center gap-1">
                        {t("scheduling.add_new_input")}
                    </h3>
                    <button onClick={onClose} className='text-xl text-fg hover:text-slate-700 dark:hover:text-slate-300'><HiOutlineX /></button>
                </div>

                {/* Main Content (Form) */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-5">

                    {/* Operation Title */}
                    <div className="flex w-full flex-col gap-2 text-xs sm:text-sm">
                        <label htmlFor="operationTitle" className="text-fg">{t("card.operation_title")}</label>
                        <input
                            id="operationTitle"
                            type="text"
                            placeholder={t("card.program_title")}
                            className="p-1.5 border bg-card text-fg sm:text-[0.9rem] border-gray-200 dark:border-gray-400 rounded-lg "
                        />
                    </div>

                    {/* Equipment, Operator, Location - Grouped Selects */}
                    <LabeledselectInput
                        label={t("irrigation.priority")}
                        id="priority-input"
                        value={time}
                        items={timeitems}
                        onChange={(e) => setTime(e.target.value)}
                    />
                    <LabeledselectInput
                        label={t("card.equipment")}
                        id="theme-input"
                        value={time}
                        items={vehicleItems}
                        onChange={(e) => setTime(e.target.value)}
                    />
                    <div>
                        <Timeinput />
                    </div>
                    <LabeledselectInput
                        label={t("card.operator")}
                        id="operator-input"
                        value={time}
                        items={operatorItems}
                        onChange={(e) => setTime(e.target.value)}
                    />

                    {/* Description */}
                    <div className="flex flex-col gap-1">
                        <label htmlFor="description" className="font-semibold text-xs text-gray-700 dark:text-gray-300">{t("irrigation.description")}</label>
                        <textarea
                            id="description"
                            rows={2}
                            placeholder={t("card.additional_explanations")}
                            className="p-2 border bg-card text-fg border-gray-200 dark:border-gray-400 rounded-lg "
                        />
                    </div>
                    <LabeledselectInput
                        label={t("card.position")}
                        id="theme-input"
                        value={time}
                        items={items}
                        onChange={(e) => setTime(e.target.value)}
                    />

                    <div className=" flex justify-end gap-3 mt-auto h-fit border-gray-200">
                        <button
                            onClick={() => { onClose(); }}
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
                </div>
            </div>
        </div>
    );
};

export default Programmodal;
