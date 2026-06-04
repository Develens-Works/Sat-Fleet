import { toFaDigits } from "@/utils/format";
import { useTranslation } from "react-i18next";

interface Farm {
    id: number;
    name: string;
    area_value: number;
    area_unit: string;
    product_value: number;
    product_unit: string;
    efficiency_percent: number;
}

interface FarmDetailsCardProps {
    farm: Farm;
}

const FarmDetailsCard: React.FC<FarmDetailsCardProps> = ({ farm }) => {
    const { t } = useTranslation();
    const { name, area_value, area_unit, product_value, product_unit, efficiency_percent } = farm;

    return (
        // Added 'p-4' for internal padding
        <div className='flex w-full border bg-nav dark:bg-card border-gray-200 dark:border-gray-500 dark:text-fg rounded-xl flex-col justify-start p-4'>
            <p className='text-sm md:text-lg w-full text-start mb-3'>{toFaDigits(name)}</p>

            {/* FIX 1: Changed 'felx' to 'flex' */}
            <div className='w-full flex justify-between items-center'>
                <p className='text-gray-500 text-sm md:text-[1rem]'>{t("card.area")}:</p>
                <p className='text-sm md:text-[1rem]'>{toFaDigits(area_value)} {area_unit}</p>
            </div>

            {/* FIX 2: Changed 'felx' to 'flex' */}
            <div className='w-full flex justify-between items-center'>
                <p className='text-gray-500 text-sm md:text-[1rem]'>{t("card.product")}:</p>
                <p className='text-sm md:text-[1rem]'>{toFaDigits(product_value)} {product_unit}</p>
            </div>

            {/* FIX 3: Changed 'felx' to 'flex' */}
            <div className='w-full flex flex-wrap justify-between items-center mt-2'>
                {/* NOTE: When using 'flex-wrap' and 'justify-between' for the progress bar section, 
                  you need to ensure the "بهره‌وری" line and the progress bar itself are separated 
                  or structured to prevent the bar from wrapping incorrectly if the text is too wide.
                  
                  I'm wrapping the label and value in one line, and the progress bar below it. 
                */}

                {/* Label and Value line */}
                <div className='w-full flex justify-between items-center mb-1'>
                    <p className='text-gray-500 text-sm md:text-[1rem]'>{t("card.productivity")}:</p>
                    <p className='text-sm md:text-[1rem]'>{toFaDigits(efficiency_percent)}%</p>
                </div>

                {/* Progress Bar line (w-full ensures it takes the entire width below the label) */}
                <div className='flex items-center gap-2 w-full'>
                    <div className="w-full bg-gray-300 dark:bg-bg rounded-full h-2">
                        <div
                            className="h-2 rounded-full bg-gray-900 dark:bg-fg transition-all duration-500 ease-in-out"
                            style={{ width: `${efficiency_percent}%` }}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={efficiency_percent}
                            role="progressbar"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FarmDetailsCard;
