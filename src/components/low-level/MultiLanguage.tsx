import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu } from "@headlessui/react";
import useWindowSize from '@/hooks/useWindowSize';
import { GrLanguage } from "react-icons/gr";

export type LanguageItem = {
  code: "fa" | "en" | "ar";
  lng: string;
};

export interface MultiLanguageProps {
  justIcon?: boolean;
}

function MultiLanguage({ justIcon = false }: MultiLanguageProps) {
  const size = useWindowSize();
  const { i18n } = useTranslation();

  // پیش‌فرض زبان فعلی
  const storedLang = localStorage.getItem("i18nextLng") as "fa" | "en" | "ar" | null;
  const [defaultLang, setDefaultLang] = useState<LanguageItem>({
    code: storedLang || "fa",
    lng: storedLang === "ar" ? "العربية" : storedLang === "en" ? "english" : "فارسی",
  });

  const languages: LanguageItem[] = [
    { code: "fa", lng: "فارسی" },
    { code: "en", lng: "english" },
    { code: "ar", lng: "العربية" },
  ];

  const changeLanguage = (lng: LanguageItem["code"]) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("i18nextLng", lng);
    const found = languages.find((item) => item.code === lng);
    if (found) setDefaultLang(found);

    // برای جهت صفحه
    if (lng === "fa" || lng === "ar") {
      document.body.dir = "rtl";
    } else {
      document.body.dir = "ltr";
    }
  };

  useEffect(() => {
    const found = languages.find((item) => item.code === storedLang);
    if (found) setDefaultLang(found);
  }, []);

  return (
    <Menu
      as="div"
      className={`steps-language px-2 relative h-full  border-bg dark:border-bg/10 cursor-pointer flex items-center justify-center sm:justify-start dark:text-slate-50`}
    >
      <Menu.Button
        className={`relative flex h-full text-fg items-center justify-center gap-2 duration-500text-[#8B99B2] mx-2`}
      >
        <GrLanguage size={22} />

        {size.width > 769 && !justIcon && (
          <p className=" hover:text-blue-600">
            {defaultLang.lng}
          </p>
        )}
      </Menu.Button>

      <Menu.Items
        className={`absolute z-[9999999] flex-col duration-500 rounded bg-card shadow-lg ring-1 ring-black ring-opacity-5 dark:bg-card  w-28 text-sm ${
          i18n.language === "en" ? "left-0" : "right-0"
        } ${justIcon ? "sm:top-[3.4rem] top-[3.9rem]" : "sm:top-[3.4rem] top-[3rem]"}`}
      >
        {languages.map((item) => (
          <Fragment key={item.code}>
            <Menu.Item>
              <div
                className="flex items-center justify-between gap-3 py-4 hover:bg-bg  duration-300"
                onClick={() => changeLanguage(item.code)}
              >
                <p className="w-full text-center">{item.lng}</p>
              </div>
            </Menu.Item>
            <hr className="opacity-50 w-2/3 mx-auto" />
          </Fragment>
        ))}
      </Menu.Items>
    </Menu>
  );
}

export default MultiLanguage;
