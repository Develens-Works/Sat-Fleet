import { toFaDigits } from "@/utils/format";
import { useTranslation } from "react-i18next";

// This enforces the types and makes the component usage predictable.
interface SimpleCardProps {
    cardstatus: string;
    cardName: string;
    color?: string;
}

export default function PointCard({ cardstatus, cardName, color }: SimpleCardProps) {
    const { t } = useTranslation();

    const status = cardstatus === t("filters.status.active") || cardstatus === t("filters.status.inactive");
    // --- Start of Fix ---

    // Base classes that are always applied
    const iconBaseClasses = "rounded-full";

    // Variables for dynamic classes and styles
    let iconDynamicClasses = "";
    let iconDynamicStyles = {}; // Use an object for inline styles

    if (status) {
        // Active or Inactive status
        iconDynamicClasses = "w-5 h-5"; // Static size class

        if (color) {
            // If a color prop IS provided, apply it as an inline style
            iconDynamicStyles = { "backgroundColor": color };
        } else {
            // If NO color prop is provided, use the default Tailwind class
            iconDynamicClasses += " bg-green-500";
        }
    } else {
        // Other statuses
        // These are all static, so Tailwind can find them
        iconDynamicClasses = "w-3 h-3 bg-[#6600ff]";
    }

    return (
        // Example layout using Tailwind CSS for illustration
        <div className="p-3 text-sm border border-gray-200 dark:border-gray-500 w-full rounded-lg  text-fg dark:bg-card dark:text-fg flex justify-between items-center space-x-4 space-x-reverse">
            {/* Icon Display: Apply both the classes and the dynamic style */}
            <div
                className={`${iconBaseClasses} ${iconDynamicClasses}`}
                style={iconDynamicStyles}
            ></div>

            {/* Content */}
            <div className="flex flex-col w-2/3 items-start">
                {/* Number Display */}
                <div className=" text-fg dark:text-fg">
                    {toFaDigits(cardName)}
                </div>
                {/* Name Display */}
                <div className={` mt-1 px-1 text-end text-gray-500 ${status ? "bg-[#dbfce7] rounded-xl text-green-700" : "dark:text-fg"}`}>
                    {cardstatus}
                </div>
            </div>
        </div>
    );
}
