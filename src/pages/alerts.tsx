import TabComponent from '@/components/low-level/activetab'
import NavbarMain from '@/components/low-level/navbar';
import Alertsettingtab from '@/components/tabs/alert/alertsettingtab';
import Alertstab from '@/components/tabs/alert/alertstab';
import Staticstab from '@/components/tabs/alert/staticstab';
import useWindowSize from '@/hooks/useWindowSize';
import { toFaDigits } from '@/utils/format';
import { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { IoMdNotificationsOutline } from 'react-icons/io'
import { IoSettingsOutline } from 'react-icons/io5'

export default function Alerts() {
  const size = useWindowSize();
  const { t } = useTranslation();

  const tabData = [
    { id: 'alerts', name: t("alerts.alerts") },
    { id: 'statistics', name: t("alerts.statistics") },
    { id: 'setting', name: t("alerts.settings") },
  ];
  const [selectedTab, setSelectedTab] = useState(tabData[0].id);

  const handleMainTabChange = (tabId: string) => {
    setSelectedTab(tabId);
  };
  return (
    <section className="overflow-y-scroll p-5 w-full h-[90vh]">
      <div className="flex md:flex-row flex-col justify-between items-center dark:text-fg">
        <div>
          <h3 className='md:text-lg text-sm font-semibold'>{t("alerts.title")}</h3>
          <p>
            {
              toFaDigits(t("alerts.summary", {
                active: 4,
                urgent: 2
              }))
            }
          </p>
        </div>
        <div className='flex gap-2 md:flex-row flex-col'>
          <span className="flex items-center gap-2 border text-sm rounded-xl px-4 py-2 font-bold text-fg bg-bg dark:bg-nav"><IoSettingsOutline /> {t("alerts.settings")}</span>
          <span className="flex items-center gap-2 border text-sm rounded-xl px-4 py-2 font-bold  bg-fg text-bg"><IoMdNotificationsOutline /> {t("alerts.mark_all_read")}</span>
        </div>
      </div>

      {(size.width !== undefined && size.width > 479) ?
        <TabComponent tabData={tabData} onTabChange={handleMainTabChange} /> :
        <NavbarMain items={tabData} onTabChange={handleMainTabChange} />
      }

      <div className="pb-5 text-center text-xl text-gray-700">
        {selectedTab === "alerts" ? <Alertstab />
          : selectedTab === "statistics" ? <Staticstab />
            : <Alertsettingtab />
        }
      </div>
    </section>
  )
}
