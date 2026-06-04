import i18n from '@/i18n';
import { toFaDigits } from '@/utils/format';
import React, { useState, useRef, useEffect, FC } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { IoCheckmark } from 'react-icons/io5';

interface Option { id: string | number; name: string; }

interface CustomSelectProps {
    options: Option[];
    className: string;
    initialValueId: number;
    onChange: (selectedOption: any) => void;

    onMenuScrollToBottom?: () => void;
    isLoadingMore?: boolean;
}

const CustomSelect: FC<CustomSelectProps> = ({ options, className, initialValueId, onChange, onMenuScrollToBottom, isLoadingMore }) => {
    const [isOpen, setIsOpen] = useState(false);

    const initialSelection = options.find(o => o.id === initialValueId) || options[0];
    const [selectedOption, setSelectedOption] = useState<Option>(initialSelection);

    useEffect(() => {
        setSelectedOption(initialSelection);
    }, [i18n.language, initialValueId, options.length]);

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSelect = (option: Option) => {
        setSelectedOption(option);
        setIsOpen(false);
        onChange(option);
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const el = e.currentTarget;
        const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 16;
        if (nearBottom) onMenuScrollToBottom?.();
    };

    return (
        <div className={className} ref={containerRef}>

            <div className="relative">
                <button
                    type="button"
                    className="relative bg-card text-fg border-0 dark:bg-card dark:text-fg w-full flex justify-start cursor-default rounded-lg py-1.5 pl-3 pr-3  ring-1 ring-inset ring-gray-300 focus:outline-none focus:ring-2 sm:leading-6"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                >
                    <span className="pointer-events-none  inset-y-0  flex items-center pl-2">
                        <FaChevronDown className="h-3 w-3 text-gray-400" aria-hidden="true" />
                    </span>
                    <span className="flex items-center px-2">
                        {/* <img src={selectedOption.avatar} alt="" className="h-5 w-5 flex-shrink-0 rounded-full ml-3" /> */}
                        <span className="truncate block">{toFaDigits(selectedOption.name)}</span>
                    </span>
                </button>

                {/* منوی گزینه‌ها */}
                {isOpen && (
                    <ul
                        className="absolute min-w-fit shadow-lg z-[9999] mt-1 max-h-60 w-full overflow-auto rounded-md bg-gray-50 text-fg dark:bg-card dark:text-fg py-1  ring-1 ring-black ring-opacity-5 focus:outline-none"
                        role="listbox"
                        onScroll={(e: any) => handleScroll(e)}
                    >
                        {options.map((option, i) => (
                            <li
                                key={i}
                                className={`relative w-full flex justify-between cursor-default select-none py-2 px-5  
                                    hover:bg-gray-200 dark:hover:bg-gray-400 hover:text-gray-700
                                `}
                                onClick={() => handleSelect(option)}
                                role="option"
                                aria-selected={selectedOption.id === option.id}
                            >

                                <div className="flex justify-start w-full items-center">
                                    {/* <img src={option.avatar} alt="" className="h-5 w-5 flex-shrink-0 rounded-full ml-3" /> */}
                                    <span
                                        className={`block truncate ${selectedOption.id === option.id ? 'font-normal' : 'font-normal'}`}
                                    >
                                        {toFaDigits(option.name)}
                                    </span>
                                </div>

                                {selectedOption.id === option.id ? (
                                    <span
                                        className=" inset-y-0 right-0 flex items-center px-3"
                                        style={{ color: 'white' }}
                                    >
                                        <IoCheckmark size={22} className=" text-gray-500 dark:text-fg" aria-hidden="true" />
                                    </span>
                                ) : null}
                            </li>
                        ))}
                        {isLoadingMore && <li className="p-2 text-xs">Loading...</li>}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default CustomSelect;
