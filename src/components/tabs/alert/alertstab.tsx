import AlertTabCard from '@/components/low-level/alerttabcard';
import Search from '@/components/low-level/search';
import CustomSelect from '@/components/low-level/select';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const alertItems = [
  {
    id: 1,
    title: "Low Fuel Level",
    level: "High",
    status: "Active",
    message: "Fuel level for Tractor MF-7726 has dropped below 20%",
    equipment: "Tractor MF-7726",
    location: "Maintenance Garage",
    operator: "David Wilson",
    timestamp: "2025/09/25 14:30",
  },
  {
    id: 2,
    title: "Scheduled Maintenance",
    level: "Medium",
    status: "Active",
    message: "Combine NH-CR8080 requires routine maintenance",
    equipment: "Combine NH-CR8080",
    location: "Field #3",
    operator: "John Anderson",
    timestamp: "2025/09/25 13:15",
  },
  {
    id: 3,
    title: "Sensor Failure",
    level: "Critical",
    status: "Active",
    message: "Temperature sensor failure detected in Planting Robot AR-2024",
    equipment: "Planting Robot AR-2024",
    location: "Field #2",
    operator: "Michael Carter",
    timestamp: "2025/09/25 12:45",
  },
  {
    id: 4,
    title: "High Performance",
    level: "Low",
    status: "Read",
    message: "Tractor JD-9620R is operating at over 95% efficiency",
    equipment: "Tractor JD-9620R",
    location: "Field #1",
    operator: "David Wilson",
    timestamp: "2025/09/25 11:20",
  },
  {
    id: 5,
    title: "Low Water Pressure",
    level: "High",
    status: "Resolved",
    message: "Water pressure dropped in Irrigation System IS-500",
    equipment: "Irrigation System IS-500",
    location: "Field #4",
    operator: "Robert Miller",
    timestamp: "2025/09/25 10:30",
  },
  {
    id: 6,
    title: "Rain Forecast",
    level: "Medium",
    status: "Active",
    message: "Rain expected within 24 hours - field operations temporarily paused",
    equipment: "All Equipment",
    location: "All Fields",
    operator: "System",
    timestamp: "2025/09/25 09:15",
  },
  {
    id: 7,
    title: "Engine Overheating",
    level: "Critical",
    status: "Resolved",
    message: "Engine temperature exceeded safe limits on Combine NH-TC5070",
    equipment: "Combine NH-TC5070",
    location: "Central Parking",
    operator: "John Anderson",
    timestamp: "2025/09/24 16:45",
  },
  {
    id: 8,
    title: "GPS Signal Lost",
    level: "High",
    status: "Active",
    message: "GPS connection lost for Drone XR-Pro during monitoring mission",
    equipment: "Drone XR-Pro",
    location: "North Sector",
    operator: "James Thompson",
    timestamp: "2025/09/24 15:10",
  },
  {
    id: 9,
    title: "Battery Low",
    level: "Medium",
    status: "Active",
    message: "Battery level for Seeder AG-450 is below 25%",
    equipment: "Seeder AG-450",
    location: "Field #5",
    operator: "Daniel Walker",
    timestamp: "2025/09/24 13:40",
  },
  {
    id: 10,
    title: "Task Completed",
    level: "Low",
    status: "Read",
    message: "Harvesting operation completed successfully in Sector C",
    equipment: "Harvester HX-900",
    location: "Sector C",
    operator: "William Scott",
    timestamp: "2025/09/24 12:00",
  },
  {
    id: 11,
    title: "Connectivity Issue",
    level: "Medium",
    status: "Resolved",
    message: "Temporary network issue detected in smart irrigation controls",
    equipment: "Irrigation Hub X2",
    location: "Greenhouse A",
    operator: "System",
    timestamp: "2025/09/24 10:20",
  },
  {
    id: 12,
    title: "Inspection Required",
    level: "High",
    status: "Active",
    message: "Excavator CAT-320 requires immediate safety inspection",
    equipment: "Excavator CAT-320",
    location: "Storage Area",
    operator: "Robert Miller",
    timestamp: "2025/09/24 08:50",
  },
];

export default function Alertstab() {
    const { t } = useTranslation();

    const statusItems = [
        { id: 0, name: t("filters.alerts.status.all") },
        { id: 1, name: t("filters.alerts.status.active") },
        { id: 2, name: t("filters.alerts.status.read") },
        { id: 3, name: t("filters.alerts.status.resolved") },
    ];

    const typeItems = [
        { id: 0, name: t("filters.alerts.type.all") },
        { id: 1, name: t("filters.alerts.type.error") },
        { id: 2, name: t("filters.alerts.type.warning") },
        { id: 3, name: t("filters.alerts.type.info") },
        { id: 4, name: t("filters.alerts.type.success") },
    ];

    const priorityItems = [
        { id: 0, name: t("filters.priority.all") },
        { id: 1, name: t("filters.priority.urgent") },
        { id: 2, name: t("filters.priority.high") },
        { id: 3, name: t("filters.priority.medium") },
        { id: 4, name: t("filters.priority.low") },
    ];

    // Separate state for each select
    const [selectedType, setSelectedType] = useState(typeItems[0]);
    const [selectedStatus, setSelectedStatus] = useState(statusItems[0]);
    const [selectedPriority, setSelectedPriority] = useState(priorityItems[0]);

    return (
        <div className='w-full'>
            <div className="border border-gray-200 dark:border-gray-600 rounded-3xl p-5">
                <div className="flex lg:flex-row flex-col items-center justify-between gap-5">
                    <Search
                        text={t("alerttabs.search_placeholder")}
                        clsss="w-full min-w-[200px] rounded-lg bg-card"
                    />

                    <CustomSelect
                        options={typeItems}
                        className="lg:w-1/5 w-full min-w-fit text-sm"
                        initialValueId={0}
                        onChange={setSelectedType}
                    />

                    <CustomSelect
                        options={statusItems}
                        className="lg:w-1/5 w-full min-w-fit text-sm"
                        initialValueId={0}
                        onChange={setSelectedStatus}
                    />

                    <CustomSelect
                        options={priorityItems}
                        className="lg:w-1/5 w-full min-w-fit text-sm"
                        initialValueId={0}
                        onChange={setSelectedPriority}
                    />
                </div>
            </div>

            {alertItems.map((item, i) => (
                <AlertTabCard key={i} alertitems={item} />
            ))}
        </div>
    );
}
