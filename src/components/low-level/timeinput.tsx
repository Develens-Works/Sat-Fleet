import { useTranslation } from "react-i18next";

export default function Timeinput() {
    const { t } = useTranslation();

    return (
        <form className=" mx-auto grid grid-cols-2 gap-4">
            <div>
                <label htmlFor="start-time" className="block mb-1 font-medium text-gray-900 dark:text-white">{t("scheduling.start_time")}</label>
                <div className="relative">
                    <input type="time" id="start-time" className="bg-gray-50 border leading-none border-gray-200 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-1.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                </div>
            </div>
            <div>
                <label htmlFor="end-time" className="block mb-1 font-medium text-gray-900 dark:text-white">{t("scheduling.end_time")}</label>
                <div className="relative">
                    <input type="time" id="end-time" className="bg-gray-50 border leading-none border-gray-200 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-1.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                </div>
            </div>
        </form>
    )
}
