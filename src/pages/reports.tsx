import TabComponent from '@/components/low-level/activetab';
import CustomSelect from '@/components/low-level/select'
import SimpleCard from '@/components/low-level/simplecard';
import Equipmenttabtab from '@/components/tabs/report/equipmenttab';
import Financetab from '@/components/tabs/report/financetab';
import Maintenancetab from '@/components/tabs/report/maintenancetab';
import Productivitytab from '@/components/tabs/report/productivitytab';
import React, { useState } from 'react'
import { AiOutlineTool } from 'react-icons/ai';
import { CiCalendar } from 'react-icons/ci';
import { FaGasPump } from 'react-icons/fa';
import { GoPulse } from 'react-icons/go';
import { LuClock, LuDownload } from 'react-icons/lu';
import { RiGasStationLine } from 'react-icons/ri';
import { Chart } from 'chart.js';
import useWindowSize from '@/hooks/useWindowSize';
import NavbarMain from '@/components/low-level/navbar';
import { useTranslation } from 'react-i18next';
Chart.defaults.locale = 'fa-IR';

export default function Reports() {
  const size = useWindowSize();
  const { t } = useTranslation();

  const reportCards = (t: any) => [
    {
      id: 1,
      cardCount: "1865",
      cardName: t("reports.total_work_hours"),
      desc: "+12% compared to last month",
      icon: <LuClock color="blue" size={35} />,
    },
    {
      id: 2,
      cardCount: "14100",
      cardName: t("reports.fuel_consumption"),
      desc: "-8% compared to last month",
      icon: <RiGasStationLine color="red" size={35} />,
    },
    {
      id: 3,
      cardCount: "14.4M",
      cardName: t("reports.repair_cost"),
      desc: "+5% compared to last month",
      icon: <AiOutlineTool color="green" size={35} />,
    },
    {
      id: 4,
      cardCount: "88%",
      cardName: t("reports.avg_efficiency"),
      desc: "+3% compared to last month",
      icon: <GoPulse color="purple" size={35} />,
    },
  ];

  const items = [
    { id: 0, name: t("filters.alerts.period.daily") },
    { id: 1, name: t("filters.alerts.period.weekly") },
    { id: 2, name: t("filters.alerts.period.monthly") },
    { id: 3, name: t("filters.alerts.period.yearly") },
  ];

  const tabData = [
    { id: "equipment_performance", name: t("filters.reports.tabs.equipment_performance") },
    { id: "maintenance", name: t("filters.reports.tabs.maintenance") },
    { id: "farm_productivity", name: t("filters.reports.tabs.farm_productivity") },
    { id: "financial_report", name: t("filters.reports.tabs.financial_report") },
  ];
  const [selectedUser, setSelectedUser] = useState(items[2]);
  const [selectedTab, setSelectedTab] = useState(tabData[0].id);

  const handleMainTabChange = (tabId: string) => {
    setSelectedTab(tabId);
  };

  return (
    <section className="overflow-y-scroll dark:text-fg p-5 h-[90vh]">
      <div className="flex md:flex-row flex-col gap-2 justify-between items-center pb-5">
        <h3 className='text-sm md:text-[1rem]'>{t("reports.title")}</h3>

        <div className='flex items-center gap-2 lg:w-1/3 w-2/3 md:flex-row flex-col'>
          <CustomSelect
            options={items}
            className="w-full md:w-1/3 min-w-fit  text-sm "
            initialValueId={0}
            onChange={setSelectedUser}
          />
          <span className="w-full md:w-1/3 min-w-fit flex items-center gap-2 border text-xs rounded-xl px-4 py-2 font-bold text-fg bg-bg dark:bg-nav"><CiCalendar /> {t("reports.select_date")}</span>
          <span className="w-full md:w-1/3 min-w-fit flex items-center gap-2 border text-xs rounded-xl px-4 py-2 font-bold bg-fg text-bg"><LuDownload /> {t("reports.download")}</span>
        </div>
      </div>

      <div className="grid xl:grid-cols-4 grid-cols-1 md:grid-cols-2 gap-5">

        {reportCards(t).map((item) => (
          <SimpleCard
            key={item.id}
            cardCount={item.cardCount}
            cardName={item.cardName}
            desc={item.desc}
            cardIcon={item.icon}
          />
        ))}

      </div>

      {(size.width !== undefined && size.width > 479) ?
        <TabComponent tabData={tabData} onTabChange={handleMainTabChange} /> :
        <NavbarMain items={tabData} onTabChange={handleMainTabChange} />
      }

      <div className="py-5 text-center text-xl text-gray-700">
        {selectedTab === "financial_report" ? <Financetab />
          : selectedTab === "farm_productivity" ? <Productivitytab />
            : selectedTab === "maintenance" ? <Maintenancetab />
              : <Equipmenttabtab />
        }
      </div>
    </section>
  )
}
