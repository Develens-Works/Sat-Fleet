// src/components/layout/MainLayout.tsx
import { Outlet, Link, useLocation } from 'react-router-dom';
import { GoHome, GoPeople } from "react-icons/go";
import { LuTruck, LuMapPin } from "react-icons/lu";
import { FiTool } from "react-icons/fi";
import { MdOutlineDateRange } from "react-icons/md";
import { FaRegChartBar } from "react-icons/fa";
import { IoWarningOutline, IoDocumentTextOutline, IoSettingsOutline } from "react-icons/io5";
import useWindowSize from '@/hooks/useWindowSize';
import { useTranslation } from 'react-i18next';
import { setFalse } from '@/redux/features/modal/toggleSlice';
import { useAppDispatch, useAppSelector } from '@/app/store';

// تعریف ساختار داده برای مسیرها (تمیزتر و ساده‌تر)
const navLinks = [
  { to: "", labelKey: "nav.dashboard", Icon: GoHome },
  { to: "fleet", labelKey: "nav.fleet", Icon: LuTruck },
  { to: "tracking", labelKey: "nav.tracking", Icon: LuMapPin },
  { to: "maintenance", labelKey: "nav.maintenance", Icon: FiTool },
  { to: "scheduling", labelKey: "nav.scheduling", Icon: MdOutlineDateRange },
  { to: "reports", labelKey: "nav.reports", Icon: FaRegChartBar },
  { to: "alerts", labelKey: "nav.alerts", Icon: IoWarningOutline },
  { to: "operators", labelKey: "nav.operators", Icon: GoPeople },
  { to: "documents", labelKey: "nav.documents", Icon: IoDocumentTextOutline },
  { to: "settings", labelKey: "nav.settings", Icon: IoSettingsOutline }
];

export default function Layout() {
  // 📌 استفاده از useLocation برای دریافت مسیر فعلی
  const location = useLocation();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  // تبدیل مسیر فعلی به مسیر ساده (مثلاً "/fleet" به "fleet" یا "/" به "")
  const parts = location.pathname.split("/"); // ["", "remote", "alerts"]
  const lastPart = parts.pop() || "";

  const size = useWindowSize();
  const isOn = useAppSelector((state) => state.crudModals.value);

  // کلاس‌های Tailwind
  const baseClasses = 'w-10/12 flex gap-2 items-center rounded py-2 px-5 lg:text-[1rem] text-sm text-start transition-colors duration-200';
  const inactiveClasses = 'bg-gray-50 text-gray-900 hover:bg-gray-200 dark:bg-nav dark:text-gray-400 dark:hover:bg-gray-700';
  const activeClasses = 'hover:bg-gray-200 bg-gray-100  '; // کلاس‌های فعال جدید و متمایز

  return (
    <div className="w-full h-screen text-black flex dark:bg-bg overflow-hidden">
      <nav className={`${isOn ? "w-[90%] transition-width duration-300 ease-in-out absolute z-[9999] sm:static h-full sm:w-[18%]" : "w-[18%] md:w-[8%] lg:w-[5%]"} transition-width duration-300 ease-in-out flex bg-nav dark:bg-nav flex-col items-center gap-1 pt-5  border-gray-200 dark:border-gray-700`}>
        {navLinks.map((item, index) => {
          const isActive = item.to === lastPart || (item.to === "" && (lastPart === "" || lastPart === "remote"));
          return (
            <Link
              key={index}
              to={item.to}
              onClick={(e) => {
                if (isActive) e.preventDefault();
                if (size.width < 479) dispatch(setFalse())
              }}
              className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses} lg:py-3 md:py-2 `}
            >
              <i><item.Icon size={20} /></i> {/* استفاده از کامپوننت آیکون */}
              {(isOn) && t(item.labelKey)}
              {/* {(size.width !== undefined && size.width > 479 && !isOn) && t(item.labelKey)} */}
            </Link>
          );
        })}
      </nav>

      {/* 📌 Outlet برای رندر کردن محتوای صفحه */}
      <div className={`page ${isOn ? "sm:w-[82%] transition-width duration-300 ease-in-out mr-auto" : "w-[82%] transition-width duration-300 ease-in-out md:w-[92%] lg:w-[95%]"} min-w-[82%] overflow-auto`}>
        <Outlet />
      </div>
    </div>
  );
}