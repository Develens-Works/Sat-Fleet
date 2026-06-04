import { useTranslation } from "react-i18next";
import { IoIosSearch } from "react-icons/io";

interface SearchProps {
    text: string;
    clsss?: string;
}

export default function Search({ text, clsss }: SearchProps) {
  const { i18n } = useTranslation();
    return (
        <div className={`text-fg ${clsss}`}>
            <div className="relative">
                <input
                    type="text"
                    className={`w-full bg-transparent placeholder:text-slate-400 text-fg text-sm ${i18n.language === "en" ? "pl-12" : "pr-12"} sm:pr-2 pl-28 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300  focus:shadow`}
                    placeholder={`${text} ...`} />
                <div className={`absolute top-1 ${i18n.language === "en" ? "right-1" : "left-1"}  flex items-center`}>
                    <button id="dropdownButton" className="rounded border border-transparent py-1 px-1.5 text-center flex items-center text-sm md:text-xl transition-all text-slate-600 dark:text-fg">
                        <IoIosSearch />
                    </button>
                </div>
            </div>
        </div>
    );
}
