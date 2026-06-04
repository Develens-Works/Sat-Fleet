import React from 'react'
import Toggle from '../../low-level/toggle'
import { RiErrorWarningLine } from 'react-icons/ri'
import { useTranslation } from 'react-i18next';

export default function Alertsettingtab() {
    const { t } = useTranslation();

    return (
        <div className='text-start py-3'>
            <div className='border border-gray-200 dark:bg-card dark:text-fg dark:border-gray-500 rounded-2xl mt-5 md:text-[1rem] text-sm text-black p-5'>
                <p className='w-full text-start mb-3'>{t("alerttabs.notifications.title")}</p>

                <div className='flex items-center justify-between '>
                    <div className='text-start py-3'>
                        <p>{t("alerttabs.notifications.enable_notifications")}</p>
                        <p className='text-gray-500 dark:text-gray-400 md:text-sm text-xs'>{t("alerttabs.notifications.receive_in_app")}</p>
                    </div>
                    <Toggle />
                </div>
                <div className='flex items-center justify-between '>
                    <div className='text-start py-3'>
                        <p>{t("alerttabs.notifications.email_title")}</p>
                        <p className='text-gray-500 dark:text-gray-400 md:text-sm text-xs'>{t("alerttabs.notifications.email_desc")}</p>
                    </div>
                    <Toggle />
                </div>
                <div className='flex items-center justify-between '>
                    <div className='text-start py-3'>
                        <p>{t("alerttabs.notifications.sms_title")}</p>
                        <p className='text-gray-500 dark:text-gray-400 md:text-sm text-xs'>{t("alerttabs.notifications.sms_desc")}</p>
                    </div>
                    <Toggle />
                </div>
                <div className='flex items-center justify-between '>
                    <div className='text-start py-3'>
                        <p>{t("alerttabs.notifications.sound_title")}</p>
                        <p className='text-gray-500 dark:text-gray-400 md:text-sm text-xs'>{t("alerttabs.notifications.sound_desc")}</p>
                    </div>
                    <Toggle />
                </div>
                <div className='flex items-center justify-between '>
                    <div className='text-start py-3'>
                        <p>{t("alerttabs.notifications.auto_refresh_title")}</p>
                        <p className='text-gray-500 dark:text-gray-400 md:text-sm text-xs'>{t("alerttabs.notifications.auto_refresh_desc")}</p>
                    </div>
                    <Toggle />
                </div>
            </div>

            <div className='border border-gray-200 dark:bg-card dark:text-fg dark:border-gray-500 rounded-2xl mt-5 text-sm md:text-[1rem] text-black p-5'>
                <p className='w-full text-start mb-3'>{t("alerttabs.rules.title")}</p>
                <div className='border border-gray-200 dark:border-gray-500 rounded-2xl mt-5 flex items-center gap-2 p-2'>
                    <RiErrorWarningLine />  <p className='md:text-sm text-xs text-gray-500  dark:text-gray-400'>{t("alerttabs.rules.description")}</p>
                </div>
                <div className='border border-gray-200 dark:border-gray-500 rounded-2xl mt-5 text-sm  text-black dark:text-fg flex items-center justify-center gap-2 p-2'>
                    {t("alerttabs.rules.manage")}
                </div>
            </div>
        </div>
    )
}
