import { toFaDigits } from '@/utils/format';
import React from 'react';

// 1. Define the interface for the component's props
interface ProgressBarProps {
    completed: number;
    total: number;
    name: string;
    color?: string;
}

// 2. Correct the export syntax and use React.FC (Functional Component) for typing
const ProgressBar: React.FC<ProgressBarProps> = ({ completed, total, name, color= "bg-black dark:bg-fg" }) => {
    // 1. Calculate percentage
    const percentage = Math.round((completed / total) * 100);

    return (
        <div className="mb-4">
            {/* Display Name and Percentage */}
            <div className="flex dark:text-fg justify-between text-sm  mb-1 text-gray-600">
                <p>{toFaDigits(name)}</p>
                <p>
                    {/* {completed}/{total} ({percentage}%) */}
                    {toFaDigits(completed)}/{toFaDigits(total)}
                </p>
            </div>
            {/* Progress Line */}
            <div className="w-full bg-card dark:bg-card rounded-full h-2.5">
                <div 
                    className={`h-2.5 rounded-full ${color} transition-all duration-500`} 
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

// 3. Export the component
export default ProgressBar;