import TabComponent from '@/components/low-level/activetab';
import NavbarMain from '@/components/low-level/navbar';
import Alert from '@/components/tabs/setting/alert';
import Apparent from '@/components/tabs/setting/apparent';
import Profile from '@/components/tabs/setting/profile';
import Security from '@/components/tabs/setting/security';
import System from '@/components/tabs/setting/system';
import Users from '@/components/tabs/setting/users';
import useWindowSize from '@/hooks/useWindowSize';
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { LuSave } from 'react-icons/lu'

export default function Settings() {
  const size = useWindowSize();
  const { t } = useTranslation();

  const tabData = [
    { id: 'profile', name: t("filters.setting.tabs.profile") },
    { id: 'alert', name: t("filters.setting.tabs.announcements") },
    { id: 'security', name: t("filters.setting.tabs.security") },
    { id: 'system', name: t("filters.setting.tabs.system") },
    { id: 'apparent', name: t("filters.setting.tabs.appearance") },
    { id: 'users', name: t("filters.setting.tabs.users") },
  ];
  const [selectedTab, setSelectedTab] = useState(tabData[0].id);

  const handleMainTabChange = (tabId: string) => {
    setSelectedTab(tabId);
  };

  return (
    <div className='flex flex-col p-5 justify-center'>
      <div className="flex w-full justify-between items-center mb-5">
        <h3 className='md:text-lg text-sm dark:text-fg'>{t("settings.title")}</h3>
        <span className="flex items-center gap-2 border md:text-sm  text-xs rounded-xl px-4 py-2 font-bold bg-fg text-bg"><LuSave /> {t("settings.save_changes")}</span>
      </div>

      <div>
        {(size.width !== undefined && size.width > 479) ?
          <TabComponent tabData={tabData} onTabChange={handleMainTabChange} /> :
          <NavbarMain items={tabData} onTabChange={handleMainTabChange} />
        }
      </div>

      <div className="py-5 text-center text-xl text-gray-700">
        {selectedTab === "profile" ? <Profile />
          : selectedTab === "alert" ? <Alert />
            : selectedTab === "security" ? <Security />
              : selectedTab === "system" ? <System />
                : selectedTab === "apparent" ? <Apparent />
                  : <Users />
        }
      </div>
    </div>
  )
}
