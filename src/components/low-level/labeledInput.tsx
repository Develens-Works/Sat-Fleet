import { toFaDigits } from '@/utils/format';
import React, { InputHTMLAttributes } from 'react';

// Extend standard HTML input attributes for maximum flexibility
export interface LabeledInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    id: string; // The ID is crucial for connecting the label and input
    helperText?: string;
    containerClassName?: string;
}

export const LabeledInput: React.FC<LabeledInputProps> = ({
    label,
    id,
    helperText,
    containerClassName = '',
    className = '',
    type = 'text',
    ...rest
}) => {
    // Determine if the input has an error state (e.g., via a 'data-error' prop or specific className)
    const isError = className.includes('border-red-500');

    const defaultInputStyle = `
    w-full
    rounded-lg 
    border 
    border-gray-200 
    dark:border-gray-500 
    bg-gray-100 
    p-3 
    text-sm 
    text-gray-900 
    dark:text-fg
    dark:bg-card
    transition-all 
    duration-200
    focus:border-indigo-500 
    focus:ring-indigo-500
    ${isError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
  `;

    return (
        <div className={`space-y-1 ${containerClassName}`}>
            {/* Label */}
            <label
                htmlFor={id}
                className="block font-semibold text-start text-sm  text-gray-700 dark:text-fg"
            >
                {label}
            </label>

            {/* Input Field */}
            <input
                id={id}
                type={type}
                className={`${defaultInputStyle} ${className}`}
                {...rest} // Spread remaining props like value, onChange, placeholder, required, etc.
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

export default LabeledInput;
