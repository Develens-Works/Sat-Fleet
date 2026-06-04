import useTheme from "@/hooks/useTheme";
import { MdOutlineWbSunny } from "react-icons/md";
import { PiMoonThin } from "react-icons/pi";

interface Item {
    width: string;
}

export default function MyToggle({ width }: Item) {
  const { theme, handleThemeToggle } = useTheme();
//   const { t } = useTranslation();
  return (
    <>
      {theme === "dark" ? (
        <button
          onClick={handleThemeToggle}
          className={`relative z-30 flex justify-center ${
            width ? width : "w-full"
          }`}
          data-tooltip-id="my-tooltip"
          data-tooltip-content={"روز"}
          data-tooltip-place="bottom"
        >
          <MdOutlineWbSunny
            size={"2rem"}
            className="text-[#8B99B2] hover:text-yellow-500"
            fontVariant="Bold"
          />
        </button>
      ) : (
        <button
          onClick={handleThemeToggle}
          className={`relative z-30 flex justify-center ${
            width ? width : "w-full"
          }`}
          data-tooltip-id="my-tooltip"
          data-tooltip-content={"شب"}
          data-tooltip-place="bottom"
        >
          <PiMoonThin
            size={"2rem"}
            className="text-[#8B99B2] hover:text-gray-300"
            fontVariant="Bold"
          />
        </button>
      )}

      {/* <Switch
        checked={theme === 'dark'}
        onChange={handleThemeToggle}
        className={`${theme == 'dark' ? "bg-black" : "bg-gray-200"
          } relative inline-flex h-6 w-11 items-center rounded-full`}
      >
        <span className="sr-only">Enable notifications</span>
        <span
          className={`${theme == 'dark' ? "translate-x-6" : "translate-x-1"
            } inline-block h-4 w-4 transform rounded-full bg-white transition`}
        />
      </Switch > */}
    </>
  );
}
