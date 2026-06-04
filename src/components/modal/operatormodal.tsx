import { FC, useState } from 'react';
import { HiOutlineX } from 'react-icons/hi';
import LabeledselectInput from '../low-level/labeledselectInput';
import { useTranslation } from 'react-i18next';
import { useForm, SubmitHandler } from 'react-hook-form'; // Import react-hook-form
import { useAppDispatch } from '@/app/store';  // Assuming you are using this for dispatch
import { registerOperator } from '@/redux/thunks/userFarmsThunks';
// import { registerOperator } from './path_to_your_thunk';  // Import the registerOperator thunk

interface OperatormodalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface OperatorFormData {
    fullName: string;
    email: string;
    role: string;
    workHistory: number;
    phone: string;
}

const Operatormodal: FC<OperatormodalProps> = ({ isOpen, onClose }) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    
    // Initialize the form
    const { register, handleSubmit, formState: { errors } } = useForm<OperatorFormData>();

    // 1. If modal is not open, return null
    if (!isOpen) return null;

    // const [role, setRole] = useState('');

    const roleitems = [
        { id: 1, name: t("roles.tractorOperator") },
        { id: 2, name: t("roles.combineOperator") },
        { id: 3, name: t("roles.irrigationTechnician") },
        { id: 4, name: t("roles.roboticsEngineer") },
        { id: 5, name: t("roles.farmSupervisor") },
    ];

    // On form submit
    const onSubmit: SubmitHandler<OperatorFormData> = (data) => {
        // Mapping the form data to the operatorData format
        const operatorData = {
            user_id: data.email, // or another field for user_id
            org_id: 'someOrgId', // You can get this dynamically or from context
        };

        // Dispatch the action to register the operator
        dispatch(registerOperator(operatorData));
    };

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
                        {t("operators.add_new")}
                    </h3>
                    <button onClick={onClose} className='text-xl text-fg hover:text-slate-700 dark:hover:text-slate-300'><HiOutlineX /></button>
                </div>

                {/* Main Content (Form) */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-5">

                    {/* Full Name */}
                    <div className="flex w-full flex-col gap-2 text-xs sm:text-sm">
                        <label htmlFor="fullName" className="text-fg">{t("settings.profile.full_name")}</label>
                        <input
                            id="fullName"
                            type="text"
                            placeholder={t("card.operator")}
                            className="p-1.5 border bg-card text-fg sm:text-sm border-gray-200 dark:border-gray-400 rounded-lg "
                            {...register("fullName", { required: "Full Name is required" })}
                        />
                        {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName.message}</p>}
                    </div>

                    {/* Email */}
                    

                    {/* Role Field */}
                    {/* <LabeledselectInput
                        label={t("settings.profile.role")}
                        id="role-input"
                        value={role}
                        items={roleitems}
                        onChange={(e) => setRole(e.target.value)}
                        {...register("role", { required: "Role is required" })}
                    /> */}
                    {/* {errors.role && <p className="text-red-500 text-xs">{errors.role.message}</p>} */}

                    {/* Work History */}
                    <div className="flex w-full flex-col gap-2 text-xs sm:text-sm">
                        <label htmlFor="workHistory" className="text-fg text-sm">{t("card.work_history")} ({t("card.year")})</label>
                        <input
                            id="workHistory"
                            type="number"
                            placeholder="5"
                            className="p-1.5 border bg-card text-fg sm:text-sm border-gray-200 dark:border-gray-400 rounded-lg "
                            {...register("workHistory", { required: "Work history is required" })}
                        />
                        {/* {errors.workHistory && <p className="text-red-500 text-xs">{errors.workHistory.message}</p>} */}
                    </div>

                    {/* Phone */}
                    <div className="flex w-full flex-col gap-2 text-xs sm:text-sm">
                        <label htmlFor="phone" className="text-fg">{t("settings.profile.phone")}</label>
                        <input
                            id="phone"
                            type="text"
                            placeholder="09123456789"
                            className="p-1.5 border bg-card text-fg sm:text-sm border-gray-200 dark:border-gray-400 rounded-lg "
                            {...register("phone", { required: "Phone number is required" })}
                        />
                        {/* {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>} */}
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end items-end gap-3 mt-auto border-gray-200">
                        <button
                            type="submit"
                            className="px-4 py-2 w-3/5 text-xs justify-center md:text-sm text-nowrap font-medium text-bg bg-fg rounded-lg hover:bg-bg hover:text-fg transition flex items-center gap-2"
                        >
                            {t("card.operator_registration")}
                        </button>
                        <button
                            onClick={onClose}
                            className="px-4 text-xs py-2 w-2/5 md:text-sm font-medium text-fg bg-bg rounded-lg hover:bg-fg hover:text-bg transition"
                        >
                            {t("irrigation.cancellation")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Operatormodal;
