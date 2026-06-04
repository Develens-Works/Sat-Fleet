import LabeledselectInput from '@/components/low-level/labeledselectInput';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IoColorPaletteOutline } from 'react-icons/io5';

// 1. توابع نگاشت (Mapping Functions)

// تابع نگاشت اندازه فونت
const getFontClasses = (font: string) => {
    switch (font) {
        case 'کوچک':
            // برای متن توضیحی
            return { title: 'text-base', description: 'text-sm' };
        case 'متوسط':
            // برای متن توضیحی
            return { title: 'text-[1rem]', description: 'text-base' };
        case 'بزرگ':
            // برای متن توضیحی
            return { title: 'text-xl', description: 'text-[1rem]' };
        default:
            return { title: 'text-[1rem]', description: 'text-base' };
    }
}

// تابع نگاشت رنگ اصلی
const getColorClasses = (color: string) => {
    switch (color) {
        case 'آبی':
            return {
                main: 'text-blue-600',
                background: 'bg-blue-600',
                border: 'border-blue-600'
            };
        case 'سبز':
            return {
                main: 'text-green-600',
                background: 'bg-green-600',
                border: 'border-green-600'
            };
        case 'بنفش':
            return {
                main: 'text-purple-600',
                background: 'bg-purple-600',
                border: 'border-purple-600'
            };
        case 'نارنجی':
            return {
                main: 'text-orange-600',
                background: 'bg-orange-600',
                border: 'border-orange-600'
            };
        default:
            return { main: 'text-gray-900', background: 'bg-gray-900', border: 'border-gray-900' };
    }
}

// تابع نگاشت حالت تم
const getThemeClasses = (theme: string) => {
    // این یک پیاده‌سازی ساده برای پیش‌نمایش است.
    // در عمل برای تم‌ها از کلاس والد و پلاگین Tailwind Dark Mode استفاده می‌شود.
    switch (theme) {
        case 'روشن':
            return {
                wrapper: 'bg-white border-gray-200 dark:border-gray-500 text-gray-900',
                description: 'text-gray-500'
            };
        case 'تیره':
            return {
                wrapper: 'bg-gray-800 border-gray-700 text-white',
                description: 'text-gray-400'
            };
        default: // سیستم
            return {
                wrapper: 'bg-white border-gray-200 dark:border-gray-500 text-gray-900',
                description: 'text-gray-500'
            };
    }
}

export default function Apparent() {
    const { t } = useTranslation();

    const themeitems = [
        { id: 0, name: t("appearance.theme.light") },
        { id: 1, name: t("appearance.theme.dark") },
        { id: 2, name: t("appearance.theme.system") },
    ];
    const coloritems = [
        { id: 0, name: t("appearance.color.blue") },
        { id: 1, name: t("appearance.color.green") },
        { id: 2, name: t("appearance.color.purple") },
        { id: 3, name: t("appearance.color.orange") },
    ];
    const fontitems = [
        { id: 0, name: t("appearance.font_size.small") },
        { id: 1, name: t("appearance.font_size.medium") },
        { id: 2, name: t("appearance.font_size.large") },
    ];

    const [theme, setTheme] = useState(themeitems[0].name);
    const [color, setColor] = useState(coloritems[0].name);
    const [font, setFont] = useState(fontitems[0].name);

    // 2. فراخوانی توابع برای گرفتن کلاس‌ها
    const themeClasses = getThemeClasses(theme);
    const colorClasses = getColorClasses(color);
    const fontClasses = getFontClasses(font);

    return (
        <div className='text-start py-3'>
            <div className='border border-gray-200 dark:border-gray-500 rounded-2xl mt-5 text-sm md:text-[1rem] text-black dark:text-fg p-5'>
                <p className='w-full  text-start mb-3 flex items-center gap-2'><IoColorPaletteOutline size={25} /> {t("settings.appearance.title")}</p>


                <div className='w-full grid grid-cols-1 gap-5 mt-5'>
                    <LabeledselectInput
                        label={t("settings.appearance.theme_mode")}
                        id="theme-input"
                        value={theme}
                        items={themeitems}
                        onChange={(e) => setTheme(e.target.value)}
                    />
                    <LabeledselectInput
                        label={t("settings.appearance.primary_color")}
                        id="color-input"
                        value={color}
                        items={coloritems}
                        onChange={(e) => {
                            setColor(e.target.value);
                        }}

                    />
                    <LabeledselectInput
                        label={t("settings.appearance.font_size")}
                        id="font-input"
                        value={font}
                        items={fontitems}
                        onChange={(e) => setFont(e.target.value)}

                    />
                </div>
                <div className={`mt-5 pt-5 border-t border-gray-200 dark:border-gray-500`}>
                    <p className='w-full  text-start mb-3 flex items-center gap-2'>{t("settings.appearance.preview")}</p>

                    <div className={`border  border-gray-200 dark:border-gray-500 flex flex-col gap-5 rounded-xl p-5  ${themeClasses.wrapper}`}>
                        <div className='flex justify-between items-center '>
                            <div>
                                <p>{t("settings.appearance.sample_title")}</p>
                                <p className={`${fontClasses.description}  ${colorClasses.main}`}>{t("settings.appearance.sample_text")}</p>
                            </div>
                            <span className={`w-8 h-8 rounded-full ${colorClasses.background}`}></span>
                        </div>

                        <span className='py-2 w-fit rounded-xl cursor-default px-4 bg-gray-900 text-white '>{t("settings.appearance.sample_button")}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
