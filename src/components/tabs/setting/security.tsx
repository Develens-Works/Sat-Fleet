import LabeledInput from '@/components/low-level/labeledInput';
import { toFaDigits } from '@/utils/format';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiCheckCircle, FiKey } from 'react-icons/fi';
import { IoShieldOutline } from 'react-icons/io5';

export default function Security() {
    const { t } = useTranslation();

    const [curentpass, setCurrentpass] = useState('');
    const [newpass, setNewpass] = useState('');
    const [newpass2, setNewpass2] = useState('');

    return (
        <div>
            <div className='p-5 border text-sm border-gray-200 dark:border-gray-500 rounded-xl'>
                <p className='flex items-center gap-2 text-sm md:text-[1rem] text-black dark:text-fg'><IoShieldOutline /> {t("settings.tabs.security")}</p>

                <div className='w-full grid grid-cols-1 gap-5 mt-5'>
                    <LabeledInput
                        label={t("settings.security.current_password")}
                        id="curentpass-input"
                        type="curentpass"
                        value={toFaDigits(curentpass)}
                        onChange={(e) => setCurrentpass(e.target.value)}
                        required
                    />
                    <LabeledInput
                        label={t("settings.security.new_password")}
                        id="newpass-input"
                        type="newpass"
                        value={toFaDigits(newpass)}
                        onChange={(e) => setNewpass(e.target.value)}
                        required
                    />
                    <LabeledInput
                        label={t("settings.security.repeat_password")}
                        id="newpass2-input"
                        type="newpass2"
                        value={toFaDigits(newpass2)}
                        onChange={(e) => setNewpass2(e.target.value)}
                        required
                    />

                    <span className='p-2 text-sm px-4 bg-black dark:bg-card cursor-default text-white w-fit rounded-xl md:text-[1rem]'>{t("settings.security.change_password")}</span>
                </div>

                <div className='md:p-5 p-1 text-sm border-y text-start border-gray-200 dark:border-gray-500  mt-5'>
                    <p className='flex items-center gap-2 text-sm md:text-[1rem] text-black dark:text-fg'> {t("settings.security.twofa_title")}</p>
                    <p className='flex items-center gap-2 text-sm md:text-sm text-gray-500'>{t("settings.security.twofa_desc")}</p>

                    <span className='p-2 px-4 text-sm text-black dark:text-fg dark:bg-card bg-white w-fit border border-gray-900 rounded-xl md:text-[1rem] flex items-center gap-2 my-5'><FiKey /> {t("settings.security.enable_2fa")}</span>
                </div>

                <div className='md:p-5 p-1 text-start border-gray-200 dark:border-gray-500 '>
                    <p className='flex items-center gap-2 text-sm md:text-[1rem] text-black mb-5 dark:text-fg'>{t("settings.security.change_password")}</p>

                    <div className='flex md:flex-row flex-col items-center justify-between  border-gray-200 dark:border-gray-500 border rounded-xl px-5'>
                        <div className='text-start py-3'>
                            <p className='text-[1rem] flex items-center text-black gap-2 dark:text-fg'>Chrome — Windows</p>
                            <p className='text-gray-500 text-sm'>{t("settings.security.last_activity", { when: t("now", { defaultValue: "now" }) })}</p>
                        </div>
                        <p className='text-sm flex items-center gap-2 text-green-600'><FiCheckCircle /> {t("settings.security.this_session")}</p>
                    </div>
                    <div className='flex md:flex-row flex-col items-center justify-between  border-gray-200 dark:border-gray-500 border rounded-xl px-5 mt-2'>
                        <div className='text-start py-3'>
                            <p className='text-[1rem] flex items-center text-black gap-2 dark:text-fg'>Firefox — Linux</p>
                            <p className='text-gray-500 text-sm'>{t("settings.security.last_activity", { when: "2 hours ago" })}</p>
                        </div>
                        <span className='px-3 py-1 text-black dark:text-fg dark:bg-card bg-white w-fit border border-gray-700 font-bold rounded-xl text-[1rem] flex items-center gap-2'>{t("settings.security.logout")}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
