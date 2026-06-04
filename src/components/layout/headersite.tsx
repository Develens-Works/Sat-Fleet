import profile from "@/assets/images/farmer-photo.jpeg";
import { IoMdNotificationsOutline } from "react-icons/io";
import Search from "../low-level/search";
import MyToggle from "../ui/ToggleDark";
import { toFaDigits } from "@/utils/format";
import { RiMenuFill } from "react-icons/ri";
import { toggle } from "@/redux/features/modal/toggleSlice";
import MultiLanguage from "../low-level/MultiLanguage";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { Edit } from "iconsax-react";
import { useEffect, useRef, useState } from "react";
import { toggleAuthModal } from "@/redux/features/components/AuthModalSlice";
import useAccount from "@/redux/thunks/userAuthThunks";
import { clearProfile } from "@/redux/features/auth/auth.profile";

export default function Headersite() {
    const { getDetails } = useAccount();
    const dispatch = useAppDispatch();
    const { t } = useTranslation();
    const [usermenu, setUsermenu] = useState(false);
    const [organ, setOrgan] = useState("");
    const menuRef = useRef<HTMLDivElement | null>(null);

    // ✅ گرفتن استیت پروفایل
    const profileState = useAppSelector((state: any) => state.userProfile);

    useEffect(() => {
        const token = localStorage.getItem("_auth");
        if (token && !profileState?.id) {
            dispatch(getDetails());
        }
    }, [dispatch, profileState?.id, getDetails]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setUsermenu(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        // ✅ توکن‌ها را پاک کن تا fetch دوباره اتفاق نیفتد
        localStorage.removeItem("_auth");
        localStorage.removeItem("_refresh");

        dispatch(clearProfile());
        dispatch(toggleAuthModal(true));
        setUsermenu(false);
    };

    return (
        <div className="flex  dark:border-gray-500 bg-bg text-fg dark:text-fg items-center md:px-8 px-2 sm:px-2 border-b-2 justify-between">
            <div className="flex gap-3 items-center">
                <i className="cursor-pointer sm:flex" onClick={() => dispatch(toggle())}><RiMenuFill size={22} /></i>
                <div className="bg-fg text-bg dark:bg-fg dark:text-bg px-3 font-semibold rounded-xl text-xl py-1">F</div>
                <h1 className="lg:text-2xl text-lg hidden md:flex text-fg dark:text-fg font-semibold">{organ ? `${t("header")} ${organ}` : t("header_none")}</h1>
            </div>
            <div className="flex gap-5 sm:gap-1 items-center">
                <Search clsss="w-full min-w-[00px] md:flex justify-between hidden rounded-md bg-nav" text={t("header-search")} />
                <MultiLanguage />

                <button className="py-2 mr-7 px-1 relative border-2 border-transparent  text-fg  dark:text-fg rounded-xl hover:bg-accent/20 focus:outline-none  transition duration-150 ease-in-out" aria-label="Cart">
                    <IoMdNotificationsOutline size={25} />

                    <span className="absolute inset-0 object-right-top -mr-7">
                        <div className="inline-flex items-center px-1.5 py-0.5 border-2 border-white dark:border-gray-200 rounded-full text-xs font-semibold leading-4 bg-red-600  text-gray-100 dark:bg-bg dark:text-fg">
                            {toFaDigits(3)}
                        </div>
                    </span>
                </button>
                <MyToggle width={"w-50"} />
                <div className="w-14" ref={menuRef}>
                    <img className="rounded-full cursor-pointer" src={profile} alt="profile" onClick={() => setUsermenu(!usermenu)} />
                    {usermenu && <div className="absolute z-10 left-5 dark:border-gray-500 bg-card p-2 rounded-lg border text-fg dark:text-fg w-fit">
                        {profileState?.phone_number && <div className="flex items-center gap-5">
                            <img className="rounded-full w-12 h-12" src={profile} alt="profile" />
                            <div className="text-xs">
                                <p className="text-nowrap">{t("profile_buttons.name")}: {profileState.first_name} {profileState.last_name}</p>
                                <p>{t("profile_buttons.phone_number")}: {profileState?.phone_number}</p>
                            </div>
                            <div className="w-fit cursor-pointer">
                                <Edit
                                    size="2rem"
                                    color="#8B99B2"
                                />
                            </div>
                        </div>}
                        <div className="w-full flex justify-evenly text-sm">
                            <p className="p-2 cursor-pointer">{t("supports_button.support")}</p>
                            <p className="p-2 cursor-pointer" onClick={handleLogout}>
                                {profileState?.phone_number ? t("settings.security.logout") : t("profile_buttons.login")}
                            </p>
                        </div>
                    </div>}
                </div>
            </div>
        </div>
    )
}
