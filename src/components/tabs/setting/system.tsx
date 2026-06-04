import LabeledInput from '@/components/low-level/labeledInput';
import LabeledselectInput from '@/components/low-level/labeledselectInput';
import Toggle from '@/components/low-level/toggle';
import { toFaDigits } from '@/utils/format';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GoDatabase } from 'react-icons/go';

export default function System() {
    const { t } = useTranslation();

    const timesitems = [
        { id: 0, name: t("filters.period.hourly") },
        { id: 1, name: t("filters.period.daily") },
        { id: 2, name: t("filters.period.weekly") },
        { id: 3, name: t("filters.period.monthly") },
    ];

    const [time, setTime] = useState(timesitems[1].name);
    const [curentpass, setCurrentpass] = useState('');

    return (
        <div className='text-start py-3'>
            <div className='border border-gray-200 dark:border-gray-500 rounded-2xl mt-5 text-[1rem] text-black dark:text-fg p-5'>
                <p className='w-full text-sm md:text-[1rem] text-start mb-3 flex items-center gap-2'><GoDatabase size={25} /> {t("settings.system.title")}</p>

                <div className='flex items-center justify-between  border-gray-200 dark:border-gray-500 border-b'>
                    <div className='text-start py-3'>
                        <p className=' text-sm font-semibold flex items-center gap-2'>{t("settings.system.auto_backup")}</p>
                        <p className='text-gray-500 text-sm '>{t("settings.system.auto_backup_desc")}</p>
                    </div>
                    <Toggle />
                </div>

                <div className='w-full grid grid-cols-1 gap-5 mt-5'>
                    <LabeledselectInput
                        label={t("settings.system.backup_period")}
                        id="time-input"
                        value={time}
                        items={timesitems}
                        onChange={(e) => setTime(e.target.value)}

                    />
                    <LabeledInput
                        label={t("settings.system.data_retention_days")}
                        id="curentpass-input"
                        type="number"
                        placeholder={toFaDigits('365')}
                        value={toFaDigits(curentpass)}
                        onChange={(e) => setCurrentpass(e.target.value)}

                    />
                </div>

                <div className='border-y border-gray-200 dark:border-gray-500 my-5'>
                    <div className='flex items-center justify-between'>
                        <div className='text-start py-3'>
                            <p className=' text-sm font-semibold flex items-center gap-2'>{t("settings.system.maintenance_mode")}</p>
                            <p className='text-gray-500 text-sm '>{t("settings.system.maintenance_mode_desc")}</p>
                        </div>
                        <Toggle />
                    </div>

                    <div className='flex items-center justify-between  '>
                        <div className='text-start py-3'>
                            <p className='text-sm font-semibold flex items-center gap-2'>{t("settings.system.debug_mode")}</p>
                            <p className='text-gray-500 text-sm '>{t("settings.system.debug_mode_desc")}</p>
                        </div>
                        <Toggle />
                    </div>
                </div>

                <div className=' border-gray-200 dark:border-gray-500 rounded-2xl mt-5 text-sm md:text-[1rem] text-black dark:text-fg p-5'>
                    <p className='w-full text-start mb-3 flex items-center gap-2'>{t("settings.system.system_status")}</p>

                    <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
                        <div className="border border-gray-200 dark:border-gray-500 rounded-xl flex items-center flex-col justify-center p-3">
                            <p className=' text-gray-500 flex items-center gap-2 text-sm md:text-[1rem]'>{t("settings.system.memory_usage")}</p>
                            <p className=' flex md:text-xl text-md'>{toFaDigits("68%")}</p>
                        </div>
                        <div className="border border-gray-200 dark:border-gray-500 rounded-xl flex items-center flex-col justify-center p-3">
                            <p className=' text-gray-500 flex items-center gap-2 text-sm md:text-[1rem]'>{t("settings.system.disk_space")}</p>
                            <p className=' flex md:text-xl text-md'>{toFaDigits("45%")}</p>
                        </div>
                        <div className="border border-gray-200 dark:border-gray-500 rounded-xl flex items-center flex-col justify-center p-3">
                            <p className=' text-gray-500 flex items-center gap-2 text-sm md:text-[1rem]'>{t("settings.system.online_users")}</p>
                            <p className=' flex md:text-xl text-md'>{toFaDigits("12")}</p>
                        </div>
                        <div className="border border-gray-200 dark:border-gray-500 rounded-xl flex items-center flex-col justify-center p-3">
                            <p className=' text-gray-500 flex items-center gap-2 text-sm md:text-[1rem]'>{t("settings.system.uptime")}</p>
                            <p className=' flex md:text-xl text-md'>{toFaDigits("99.9%")}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
