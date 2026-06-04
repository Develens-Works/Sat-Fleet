import Toggle from '@/components/low-level/toggle'
import React from 'react'
import { useTranslation } from 'react-i18next';
import { IoIosNotificationsOutline, IoMdNotificationsOutline } from 'react-icons/io'
import { IoPhonePortraitOutline } from 'react-icons/io5';
import { MdOutlineMailOutline } from 'react-icons/md'

export default function Alert() {
    const { t } = useTranslation();

    return (
        <div className='text-start'>
            <div className='border border-gray-200 dark:border-gray-500 rounded-2xl  text-sm md:text-[1rem]  text-black dark:text-fg p-5'>
                <p className='w-full text-start mb-3 flex items-center gap-2'><IoMdNotificationsOutline size={25} /> {t("settings.notifications.title")}</p>

                <div className='flex items-center justify-between  border-gray-200 dark:border-gray-500 border-b'>
                    <div className='text-start py-3'>
                        <p className='text-sm  font-semibold flex items-center gap-2'><MdOutlineMailOutline size={25} /> {t("settings.notifications.email_title")}</p>
                        <p className='text-gray-500 text-sm '>{t("settings.notifications.email_desc")}</p>
                    </div>
                    <Toggle />
                </div>
                <div className='flex items-center justify-between  border-gray-200 dark:border-gray-500 border-b'>
                    <div className='text-start py-3'>
                        <p className='text-sm  font-semibold flex items-center gap-2'><IoPhonePortraitOutline size={25} /> {t("settings.notifications.sms_title")}</p>
                        <p className='text-gray-500 text-sm '>{t("settings.notifications.sms_desc")}</p>
                    </div>
                    <Toggle />
                </div>
                <div className='flex items-center justify-between  border-gray-200 dark:border-gray-500 border-b'>
                    <div className='text-start py-3'>
                        <p className='text-sm  font-semibold flex items-center gap-2'><IoIosNotificationsOutline size={25} /> {t("settings.notifications.push_title")}</p>
                        <p className='text-gray-500 text-sm '>{t("settings.notifications.push_desc")}</p>
                    </div>
                    <Toggle />
                </div>

                <div>
                    <p className='w-full text-start my-3 flex items-center gap-2'> {t("settings.notifications.types_title")}</p>

                    <div className='flex items-center justify-between'>
                        <div className='text-start py-3'>
                            <p className='text-sm  font-semibold flex items-center gap-2'> {t("settings.notifications.type_maintenance")}</p>
                        </div>
                        <Toggle />
                    </div>
                    <div className='flex items-center justify-between'>
                        <div className='text-start py-3'>
                            <p className='text-sm  font-semibold flex items-center gap-2'> {t("settings.notifications.type_system")}</p>
                        </div>
                        <Toggle />
                    </div>
                    <div className='flex items-center justify-between'>
                        <div className='text-start py-3'>
                            <p className='text-sm  font-semibold flex items-center gap-2'> {t("settings.notifications.periodic_options")}</p>
                        </div>
                        <Toggle />
                    </div>
                </div>
            </div>
        </div>
    )
}
