import React, { useState, FC, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

interface TabItem {
    id: string;
    name: string;
}

interface TabComponentProps {
    tabData: TabItem[];
    onTabChange?: (tabId: string) => void;
}

const TabComponent: FC<TabComponentProps> = ({ tabData, onTabChange }) => {
    const { i18n } = useTranslation();

    const isRTL = useMemo(
        () => i18n.language === "fa" || i18n.language === "ar",
        [i18n.language]
    );

    const [activeTab, setActiveTab] = useState(tabData?.[0]?.id || '');

    const handleTabClick = (tabId: string) => {
        setActiveTab(tabId);
        onTabChange?.(tabId);
    };

    const activeIndex = tabData.findIndex(t => t.id === activeTab);

    return (
        <div className="w-full my-4">
            <div
                className="
                    relative
                    bg-gray-100 dark:bg-gray-800
                    p-1
                    rounded-2xl
                    flex
                    overflow-x-auto
                    no-scrollbar
                "
                dir={isRTL ? "rtl" : "ltr"}
            >
                {/* INDICATOR */}
                <div
                    className="
                        absolute top-1 bottom-1
                        bg-white dark:bg-gray-900
                        shadow-sm
                        rounded-xl
                        transition-all duration-300 ease-out
                    "
                    style={{
                        width: `${100 / tabData.length}%`,
                        transform: `translateX(${activeIndex * 100}%)`,
                    }}
                />

                {tabData.map((tab) => {
                    const isActive = tab.id === activeTab;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(tab.id)}
                            className={`
                                relative z-10
                                flex-1
                                px-4 py-2
                                text-sm md:text-base
                                rounded-xl
                                whitespace-nowrap
                                transition-all
                                duration-200
                                font-medium
                                ${
                                    isActive
                                        ? "text-gray-900 dark:text-white"
                                        : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                                }
                            `}
                        >
                            {tab.name}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default TabComponent;
