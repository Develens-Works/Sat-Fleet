import { MdKeyboardArrowLeft } from "react-icons/md";
import { useState } from "react";
import { t } from "i18next";

interface MenuItem {
    id: string;
    name: string;
}

interface NavbarMainProps {
    items: MenuItem[];
    onTabChange?: (tabId: string) => void;
}

const NavbarMain = ({ items, onTabChange }: NavbarMainProps) => {
    const defaultTabId = items?.[0]?.id || '';
    const [activeTab, setActiveTab] = useState(defaultTabId);

    const handleTabClick = (tabId: string) => {
        setActiveTab(tabId);
        onTabChange?.(tabId);
    };

    return (
        <nav className="w-full sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">

            <div className="flex items-center justify-between px-4 py-3">

                {/* LEFT TITLE */}
                <div className="flex items-center gap-2 text-sm text-sky-500 font-medium whitespace-nowrap">
                    <span>{t("card.menu")}</span>
                    <MdKeyboardArrowLeft size={16} />
                </div>

                {/* TABS */}
                <div className="relative flex-1 ml-4">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar bg-gray-100 dark:bg-gray-800 p-1 rounded-2xl">

                        {/* SLIDING INDICATOR */}
                        <div
                            className="
                                absolute top-1 bottom-1
                                bg-white dark:bg-gray-900
                                shadow-sm
                                rounded-xl
                                transition-all duration-300 ease-out
                            "
                            style={{
                                width: `${100 / items.length}%`,
                                transform: `translateX(${items.findIndex(i => i.id === activeTab) * 100}%)`,
                            }}
                        />

                        {items.map((item) => {
                            const isActive = item.id === activeTab;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => handleTabClick(item.id)}
                                    className={`
                                        relative z-10
                                        flex-1
                                        px-4 py-2
                                        text-sm
                                        rounded-xl
                                        whitespace-nowrap
                                        transition-all
                                        font-medium
                                        ${
                                            isActive
                                                ? "text-gray-900 dark:text-white"
                                                : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
                                        }
                                    `}
                                >
                                    {item.name}
                                </button>
                            );
                        })}
                    </div>
                </div>

            </div>
        </nav>
    );
};

export default NavbarMain;
