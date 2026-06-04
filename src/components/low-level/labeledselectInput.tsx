import React, { InputHTMLAttributes, useState } from 'react';
import CustomSelect from './select';

// در اینجا پراپ onChange را به صورت صریح تعریف می‌کنیم تا TypeScript بداند این تابع در کامپوننت وجود دارد.
// ما از InputHTMLAttributes استفاده کردیم، اما برای یک کامپوننت Select سفارشی، بهتر است پراپ‌های سفارشی را تعریف کنیم.
export interface LabeledInputProps {
    label: string;
    id: string;
    helperText?: string;
    items: any[];
    containerClassName?: string;
    className?: string;

    value: any;                 // بهتره any باشه چون تو داشبورد object میدی
    onChange: (value: any) => void;

    onLoadMore?: () => void;
    hasMore?: boolean;
    isLoadingMore?: boolean;
}

export const LabeledselectInput: React.FC<LabeledInputProps> = ({
    label,
    id,
    helperText,
    items,
    containerClassName = '',
    className = '',
    onChange, // دریافت صریح پراپ onChange
    value,    // دریافت صریح پراپ value
    hasMore,
    onLoadMore,
    isLoadingMore,
    ...rest
}) => {
    const isError = className.includes('border-red-500');
    // حذف useState داخلی
    // const [selected, setSelected] = useState(items[0]); 
    // کامپوننت شما حالا کاملا Controlled است و مقدار را از والد می‌گیرد (value).

    // ... (بقیه کدهای استایل و isError) ...

    return (
        <div className={`space-y-1 ${containerClassName}`}>
            {/* Label */}
            <label
                htmlFor={id}
                className="block text-start text-sm font-medium text-fg"
            >
                {label}
            </label>

            {/* Input Field - اصلاح در اینجا انجام می‌شود */}
            <CustomSelect
                options={items}
                className="w-full min-w-fit text-sm"
                initialValueId={0} // اگر CustomSelect از initialValueId استفاده می‌کند
                // ارسال تابع onChange دریافتی به CustomSelect
                onChange={(newValue) => {
                    // CustomSelect شما احتمالا یک مقدار ساده (newValue) را برمی‌گرداند، 
                    // نه یک Event کامل. بنابراین آن را به فرمت Event تبدیل می‌کنیم:
                    const mockEvent = {
                        target: {
                            value: newValue // یا هر پراپرتی دیگری که مقدار واقعی را نگه می‌دارد
                        }
                    };
                    onChange(mockEvent);
                }}
                isLoadingMore={isLoadingMore}
                onMenuScrollToBottom={() => {
                    if (hasMore && !isLoadingMore) onLoadMore?.();
                }}
            />

            {/* Helper/Error Text */}
            {helperText && (
                <p className={`text-xs ${isError ? 'text-red-600' : 'text-gray-500'}`}>
                    {helperText}
                </p>
            )}
        </div>
    );
};

export default LabeledselectInput;
