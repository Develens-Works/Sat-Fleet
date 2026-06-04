import SimpleCard from "@/components/low-level/simplecard";
import MapTracker from "@/components/high-level/MapTracker";
import { HiArrowTrendingUp } from "react-icons/hi2";
import { LuTruck } from "react-icons/lu";
import { TbActivityHeartbeat } from "react-icons/tb";
import { IoPersonAdd, IoPersonRemove, IoWarningOutline } from "react-icons/io5";
import truck1 from "@/assets/images/robot.jpg"
import truck2 from "@/assets/images/tractor_jd.png"
import truck3 from "@/assets/images/combine.jpg"

import L from 'leaflet';
import marker2x from 'leaflet/dist/images/marker-icon-2x.png';
import marker from 'leaflet/dist/images/marker-icon.png';
import shadow from 'leaflet/dist/images/marker-shadow.png';
import PointCard from "@/components/low-level/pointcard";
import { IoLocationOutline } from "react-icons/io5";
import { GoPeople, GoPulse } from "react-icons/go";
import RecentAlerts, { AlertItem } from "@/components/low-level/alertcard";
import ActiveEquipmentCard from "@/components/low-level/activeequipmentcard";
import LabeledselectInput from "@/components/low-level/labeledselectInput";
import { useEffect, useRef, useState } from "react";
import { formatLocalizedNumber } from "@/utils/format";
import { useTranslation } from "react-i18next";
import { MdOutlinePersonAddDisabled } from "react-icons/md";
import { BsPeopleFill } from "react-icons/bs";
import { FiTool } from "react-icons/fi";
import { fetchFarms } from "@/redux/thunks/userFarmsThunks";
import { useAppDispatch, useAppSelector } from "@/app/store";
import useAccount from "@/redux/thunks/userAuthThunks";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: marker2x,
  iconUrl: marker,
  shadowUrl: shadow,
});

const alerts: AlertItem[] = [
  {
    id: 'a1',
    kind: 'maintenance',
    title: 'Maintenance Required',
    timeAgo: '2 hours ago',
    message: 'Tractor MF-7726 requires an oil replacement',
  },
  {
    id: 'a2',
    kind: 'fuel',
    title: 'Low Fuel Level',
    timeAgo: '30 minutes ago',
    message: 'Combine NH-CR8080 fuel level dropped below 15%',
  },
  {
    id: 'a3',
    kind: 'success',
    title: 'Operation Completed',
    timeAgo: '1 hour ago',
    message: 'Field #4 planting completed successfully',
  },
  {
    id: 'a4',
    kind: 'warning',
    title: 'Weather Alert',
    timeAgo: '45 minutes ago',
    message: 'Heavy rain expected in the northern farm area',
  },
  {
    id: 'a5',
    kind: 'maintenance',
    title: 'Inspection Needed',
    timeAgo: '3 hours ago',
    message: 'Harvester JD-S780 requires engine inspection',
  },
  {
    id: 'a6',
    kind: 'success',
    title: 'Irrigation Completed',
    timeAgo: '20 minutes ago',
    message: 'Irrigation cycle finished for greenhouse section B',
  },
  {
    id: 'a7',
    kind: 'fuel',
    title: 'Fuel Refilled',
    timeAgo: '4 hours ago',
    message: 'Tractor Case IH Magnum has been refueled',
  },
  {
    id: 'a8',
    kind: 'warning',
    title: 'High Temperature',
    timeAgo: '10 minutes ago',
    message: 'Engine temperature exceeded safe limits on Tractor X120',
  },
  {
    id: 'a9',
    kind: 'success',
    title: 'Harvest Finished',
    timeAgo: '5 hours ago',
    message: 'Corn harvesting completed in sector C',
  },
  {
    id: 'a10',
    kind: 'maintenance',
    title: 'Battery Check',
    timeAgo: '6 hours ago',
    message: 'Battery health check recommended for Seeder AG-900',
  },
  {
    id: 'a11',
    kind: 'warning',
    title: 'Water Level Low',
    timeAgo: '15 minutes ago',
    message: 'Reservoir water level is below the recommended threshold',
  },
  {
    id: 'a12',
    kind: 'success',
    title: 'Task Assigned',
    timeAgo: '8 minutes ago',
    message: 'Field monitoring task assigned to Operator #12',
  },
];


export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { getDetails } = useAccount();

  const userFarms = useAppSelector((state) => state.userFarms);
  const [selectedFarm, setSelectedFarm] = useState<any | null>(null);
  const [region, setRegion] = useState<any>(null);

  const firstFetchRef = useRef(false);

  useEffect(() => {
    if (firstFetchRef.current || userFarms?.farms?.length > 0) return;
    firstFetchRef.current = true;

    dispatch(fetchFarms(1));
  }, [dispatch, getDetails]);

  const loadMoreFarms = () => {
    if (userFarms.farmingFieldsLoading || !userFarms.hasMore) return;

    dispatch(fetchFarms(userFarms.pageIndex));
  };

  useEffect(() => {
    if (!region) {
      setSelectedFarm(null);
      return;
    }

    const farm = userFarms.farms.find((f: any) => f.id === region.id);
    setSelectedFarm(farm || null);
  }, [region, userFarms.farms]);

  const items = [{ id: 0, name: t("filters.farms.all") }];

  return (
    <section className="overflow-y-scroll h-[90vh] p-5">
      <div className="flex justify-between items-center mb-5">
        <h3 className='md:text-[1rem] dark:text-fg text-sm'>{t("dashboard.title")}</h3>
        <span className="flex dark:text-gray-100 items-center gap-2 font-semibold text-xs border rounded-lg px-3 p-1 border-gray-200 dark:border-gray-500"><HiArrowTrendingUp /> {t("dashboard.option")}</span>
      </div>

      <div className=" border-gray-200 dark:border-gray-500 rounded-3xl mt-3">
        {/* <p className="w-full ">{t("nav.fleet")}</p> */}
        <div className="grid my-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 justify-between">
          <SimpleCard
            cardCount="24"
            cardName={t("dashboard.whole-fleet")}
            cardIcon={<LuTruck color="blue" size={35} />}
          />
          <SimpleCard
            cardCount="18"
            cardName={t("dashboard.active")}
            cardIcon={<GoPulse color="green" size={35} />}
          />
          <SimpleCard
            cardCount="3"
            cardName={t("filters.alerts.operator.inactive")}
            cardIcon={<IoWarningOutline color="red" size={35} />}
          />
          <SimpleCard
            cardCount="3"
            cardName={t("dashboard.under-repair")}
            cardIcon={<FiTool color="#f56a00" size={35} />}
          />
        </div>
      </div>

      <div className="border-t my-5 border-gray-200 dark:border-gray-500"></div>

      <div className="  rounded-3xl mt-5">
        {/* <p className="w-full">{t("dashboard.personnel")}</p> */}
        <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 justify-between">
          <SimpleCard
            cardCount="11"
            cardName={t("dashboard.whole-personnel")}
            cardIcon={<BsPeopleFill color="#4F46E5" size={35} />}
          />
          <SimpleCard
            cardCount="8"
            cardName={t("filters.alerts.operator.active")}
            cardIcon={<IoPersonAdd color="#10B981" size={35} />}
          />
          <SimpleCard
            cardCount="2"
            cardName={t("filters.alerts.operator.inactive")}
            cardIcon={<MdOutlinePersonAddDisabled color="#6B7280" size={35} />}
          />
          <SimpleCard
            cardCount="1"
            cardName={t("filters.alerts.operator.vacation")}
            cardIcon={<IoPersonRemove color="#F59E0B" size={35} />}
          />
        </div>
      </div>

      <div className="border border-gray-200 dark:border-gray-500 rounded-3xl p-5 mt-5">
        <div className="flex md:flex-row flex-col w-full items-center justify-between pb-2">
          <p className="md:text-[1rem] text-md gap-2 dark:text-fg flex items-center"><IoLocationOutline /> {t("dashboard.live_farm")}</p>

          <LabeledselectInput
            label=""
            id="region-input"
            containerClassName="lg:w-1/6 w-fit"
            value={region}
            items={userFarms?.farms?.length === 0 ? items : userFarms?.farms}
            onChange={(e) => setRegion(e.target.value)}
            onLoadMore={loadMoreFarms}
            hasMore={userFarms.hasMore}
            isLoadingMore={userFarms.farmingFieldsLoading}
          />
        </div>
        <div className="flex gap-5 justify-between ">
          <div className="relative overflow-hidden w-2/3 h-fit border border-gray-200 dark:border-gray-500">
            <MapTracker
              showPathFor={[]}
              selectedFarm={selectedFarm}
            />
          </div>

          <div className=" flex flex-col w-1/3 justify-center gap-5 mt-5">
            <div className="py-2  px-5 flex flex-col text-md gap-3  md:text-[1rem] border bg-bg text-fg dark:bg-bg dark:text-fg border-gray-200 dark:border-gray-500 rounded-3xl">
              <p className="flex items-center gap-3"> {t("dashboard.statistics")}</p>
              <div className="w-full flex justify-between items-center text-sm">
                <p className="text-gray-500 dark:text-gray-400">{t("dashboard.active-equipment")}:</p>
                <p>{formatLocalizedNumber(2)}</p>
              </div>
              <div className="w-full flex justify-between items-center text-sm">
                <p className="text-gray-500 dark:text-gray-400">{t("dashboard.present-personnel")}:</p>
                <p>{formatLocalizedNumber(2)}</p>
              </div>
              <div className="w-full flex justify-between items-center text-sm">
                <p className="text-gray-500 dark:text-gray-400">{t("dashboard.overall-status")}:</p>
                <span className="border border-gray-200 dark:border-gray-500 px-3 rounded-2xl">{t("dashboard.active")}</span>
              </div>

            </div>
            <div className="py-2 px-5 flex flex-col gap-1  md:text-[1rem] bg-bg text-fg dark:bg-bg dark:text-fg text-sm border border-gray-200 dark:border-gray-500 rounded-3xl">
              <p>{t("dashboard.equipment")}</p>

              <PointCard
                cardName="Tractor JD-9620R"
                cardstatus={t("dashboard.active")}
                color="#ff8000"
              />

              <PointCard
                cardName="Fertilizer Spreader PF-300"
                cardstatus={t("dashboard.active")}
                color="#2b8a3e"
              />
            </div>

            <div className="px-5 py-2 flex flex-col gap-1 md:text-[1rem]  text-md border bg-bg text-fg dark:bg-bg dark:text-fg border-gray-200 dark:border-gray-500 rounded-3xl">
              <p className="flex items-center gap-3">
                <GoPeople />
                {t("dashboard.personnel")}
              </p>

              <PointCard
                cardName="Ali Ahmadi"
                cardstatus="Tractor Operator"
              />

              <PointCard
                cardName="Mohammad Rezaei"
                cardstatus="Field Supervisor"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 w-full lg:flex-row flex-col">
        <div className="border flex flex-col text-fg gap-3 lg:w-1/2 w-full border-gray-200 dark:border-gray-500 rounded-3xl p-5 mt-5">
          <p className="md:text-[1rem] gap-2 flex items-center text-md"><TbActivityHeartbeat size={25} /> {t("dashboard.active-equipment")}</p>

          <ActiveEquipmentCard
            status="Active"
            title="Tractor JD-9620R"
            image={truck2}
            type="Tractor"
            location="Field #1"
            fuelrange="85%"
          />

          <ActiveEquipmentCard
            status="Active"
            title="Combine NH-CR8080"
            image={truck3}
            type="Harvester"
            location="Field #2"
            fuelrange="92%"
          />

          <ActiveEquipmentCard
            status="Scheduled"
            title="Planting Robot AR-2024"
            image={truck1}
            type="Robot"
            location="Field #3"
            fuelrange="67%"
          />

          <ActiveEquipmentCard
            status="Active"
            title="Seeder AG-450"
            image={truck2}
            type="Seeder"
            location="Field #5"
            fuelrange="74%"
          />

          <ActiveEquipmentCard
            status="In Service"
            title="Sprayer ST-880"
            image={truck3}
            type="Sprayer"
            location="Greenhouse A"
            fuelrange="58%"
          />

          <ActiveEquipmentCard
            status="Maintenance"
            title="Excavator CAT-320"
            image={truck1}
            type="Excavator"
            location="Storage Zone"
            fuelrange="41%"
          />

          <ActiveEquipmentCard
            status="Active"
            title="Drone XR-Pro"
            image={truck2}
            type="Drone"
            location="North Sector"
            fuelrange="89%"
          />

          <ActiveEquipmentCard
            status="Scheduled"
            title="Irrigation Unit IR-500"
            image={truck3}
            type="Irrigation"
            location="Field #7"
            fuelrange="63%"
          />

        </div>
        <div className="border lg:w-1/2 w-full text-fg  border-gray-200 dark:border-gray-500 rounded-3xl p-5 mt-5">
          <p className="md:text-[1rem] gap-2 flex text-md items-center"><IoWarningOutline size={25} /> {t("dashboard.alerts")} </p>

          <RecentAlerts items={alerts} />
        </div>
      </div>
    </section>
  );
}
