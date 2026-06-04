import Imagecard from "@/components/low-level/imagecard";
import Search from "@/components/low-level/search";
import { FaPlus } from "react-icons/fa";

import truck1 from "@/assets/images/robot.jpg"
import truck2 from "@/assets/images/tractor_jd.png"
import truck3 from "@/assets/images/combine.jpg"
import LabeledselectInput from "@/components/low-level/labeledselectInput";
import { useState } from "react";
import { t } from "i18next";
import { useTranslation } from "react-i18next";
import Fleetmodal from "@/components/modal/fleetmodal";

export default function Fleet() {
  const [status, setStatus] = useState('');
  const [item, setItem] = useState('');
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const items = [
    { id: 0, name: t("filters.type.all") },
    { id: 1, name: t("filters.type.tractor") },
    { id: 2, name: t("filters.type.combine") },
    { id: 3, name: t("filters.type.robot") },
    { id: 4, name: t("filters.type.irrigation") }
  ];
  const statusitems = [
    { id: 0, name: t("filters.status.all") },
    { id: 1, name: t("filters.status.active") },
    { id: 2, name: t("filters.status.ready") },
    { id: 3, name: t("filters.status.maintenance") },
    { id: 4, name: t("filters.status.inactive") },
    { id: 5, name: t("filters.status.scheduled") }
  ];

  return (
    <section className="overflow-y-scroll h-[90vh]">
      <div className="flex text-fg justify-between items-center p-5">
        <h3 className='md:text-lg text-sm'>{t("fleet.management")}</h3>
        <span
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 border md:text-sm text-xs rounded-xl px-4 py-2 font-bold cursor-pointer bg-fg text-bg"
        >
          <FaPlus />
          {t("fleet.add_new_equipment")}
        </span>
      </div>

      <div className="border border-gray-200 dark:border-gray-500 rounded-3xl p-5 mx-5">
        <div className="flex-col flex md:flex-row items-center justify-between gap-5">
          <Search text={t("fleet.search")} clsss="w-full min-w-[200px] lg:w-1/2 rounded-md  bg-card" />

          <LabeledselectInput
            label=""
            id="region-input"
            containerClassName='w-1/2 md:w-1/4 lg:w-1/5'
            value={status}
            items={statusitems}
            onChange={(e) => setStatus(e.target.value)}
          />

          <LabeledselectInput
            label=""
            id="region-input"
            containerClassName='w-1/2 md:w-1/4 lg:w-1/5'
            value={item}
            items={items}
            onChange={(e) => setItem(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 w-full gap-5 p-5">

        <Imagecard
          className="w-full"
          status="Active"
          title="Tractor JD-9620R"
          image={truck2}
          model="New Holland CR8080"
          location="Field #1"
          fuelrange="85%"
          lastrepair="2025/08/15"
          time="753"
          operator="Ali Ahmadi"
          onViewDetails={() => console.log("View details clicked")}
          onEdit={() => console.log("Edit clicked")}
          onDelete={() => console.log("Delete clicked")}
        />

        <Imagecard
          className="w-full"
          status="Active"
          title="Combine NH-CR8080"
          image={truck3}
          model="John Deere 9620R"
          location="Field #2"
          fuelrange="92%"
          lastrepair="2025/08/15"
          time="783"
          operator="Ali Ahmadi"
          onViewDetails={() => console.log("View details clicked")}
          onEdit={() => console.log("Edit clicked")}
          onDelete={() => console.log("Delete clicked")}
        />

        <Imagecard
          className="w-full"
          status="Scheduled"
          title="Planting Robot AR-2024"
          image={truck1}
          model="AgriRobot 2024"
          location="Field #3"
          fuelrange="67%"
          lastrepair="2025/08/15"
          time="1254"
          operator="Ali Ahmadi"
          onViewDetails={() => console.log("View details clicked")}
          onEdit={() => console.log("Edit clicked")}
          onDelete={() => console.log("Delete clicked")}
        />

        <Imagecard
          className="w-full"
          status="Inactive"
          title="Combine NH-CR8080"
          image={truck3}
          model="John Deere 9620R"
          location="Field #2"
          fuelrange="92%"
          lastrepair="2025/08/15"
          time="245"
          operator="Ali Ahmadi"
          onViewDetails={() => console.log("View details clicked")}
          onEdit={() => console.log("Edit clicked")}
          onDelete={() => console.log("Delete clicked")}
        />

        <Imagecard
          className="w-full"
          status="Maintenance"
          title="Planting Robot AR-2024"
          image={truck1}
          model="AgriRobot 2024"
          location="Field #3"
          fuelrange="67%"
          lastrepair="2025/08/15"
          time="1688"
          operator="Ali Ahmadi"
          onViewDetails={() => console.log("View details clicked")}
          onEdit={() => console.log("Edit clicked")}
          onDelete={() => console.log("Delete clicked")}
        />

        <Imagecard
          className="w-full"
          status="Ready"
          title="Tractor JD-9620R"
          image={truck2}
          model="New Holland CR8080"
          location="Field #1"
          fuelrange="85%"
          lastrepair="2025/08/15"
          time="954"
          operator="Ali Ahmadi"
          onViewDetails={() => console.log("View details clicked")}
          onEdit={() => console.log("Edit clicked")}
          onDelete={() => console.log("Delete clicked")}
        />

      </div>

      <Fleetmodal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  )
}
