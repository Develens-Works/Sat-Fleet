import { toFaDigits } from "@/utils/format";
import { t } from "i18next";

interface SimpleCardProps {
    point: string;
    time: string;
    location: string;
    speed: string;
    className?: string; // <--- اصلاح شد: تغییر نام به className
}

export default function Pointdetailscard({ 
    point, 
    time, 
    location, 
    speed, 
    className // <--- اصلاح شد: تغییر نام به className
}: SimpleCardProps) {
    return (
        // اعمال استایل‌های پایه برای کارت و استفاده از className ورودی
        <div className={`flex md:flex-row flex-col w-full p-4 border border-gray-200 rounded-xl bg-white dark:bg-card dark:border-gray-700 ${className}`}>
            
            {/* ستون اول: نمایش Point */}
            <div className=" md:text-[1rem] w-1/2 lg:w-fit text-nowrap text-gray-700 dark:text-gray-200 ml-4 text-sm pl-4 sm:p-0 border-gray-200 dark:border-gray-600 ">
                {toFaDigits(point)}
            </div>
            
            {/* ستون دوم: جزئیات */}
            <div className="flex flex-col text-sm space-y-1">
                <p className=" text-gray-900 dark:text-white">{time}</p>
                <div className="text-gray-600 dark:text-gray-400 flex">
                    <span className=" ml-1">{t("card.position")}:</span> 
                    <p>{toFaDigits(location)}</p>
                </div>
                <div className="text-gray-600 dark:text-gray-400 flex ">
                    <span className=" ml-1">{t("card.speed")}:</span> 
                    <p>{toFaDigits(speed)}</p>
                </div>
            </div>
        </div>
    )
}