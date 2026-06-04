import ProgressBar from '@/components/low-level/progressBar';
import SimpleCard from '@/components/low-level/simplecard';
import { toFaDigits } from '@/utils/format';
import { useTranslation } from 'react-i18next';
import { IoMdCheckmarkCircleOutline, IoMdNotificationsOutline } from 'react-icons/io'
import { IoWarningOutline } from 'react-icons/io5'
import { RxLightningBolt } from 'react-icons/rx'

const maintenanceStatus = [
    { name: 'Error', completed: 2, total: 8, color: "bg-red-500" },
    { name: 'Warning', completed: 2, total: 8, color: "bg-orange-500" },
    { name: 'Info', completed: 2, total: 8, color: "bg-blue-500" },
    { name: 'Success', completed: 1, total: 8, color: "bg-green-500" },
];

export default function Staticstab() {
    const { t } = useTranslation();

    return (
        <div>
            <div className="grid lg:grid-cols-4 grid-cols-1 md:grid-cols-2 gap-5 justify-between">
                <SimpleCard
                    cardCount="7"
                    cardName={t("alerttabs.metrics.total")}
                    cardIcon={<IoMdNotificationsOutline color="blue" size={35} />}
                />
                <SimpleCard
                    cardCount="4"
                    cardName={t("alerttabs.metrics.active")}
                    cardIcon={<IoWarningOutline color="red" size={35} />}
                />
                <SimpleCard
                    cardCount="1"
                    cardName={t("alerttabs.metrics.urgent")}
                    cardIcon={<RxLightningBolt color="orange" size={35} />}
                />
                <SimpleCard
                    cardCount="2"
                    cardName={t("alerttabs.metrics.resolved_today")}
                    cardIcon={<IoMdCheckmarkCircleOutline color="green" size={35} />}
                />
            </div>

            <div className='flex gap-5 lg:flex-row flex-col'>
                <div className='border lg:w-1/2 w-full dark:text-fg border-gray-200 dark:border-gray-500 rounded-2xl mt-5 text-sm md:text-[1rem]'>
                    <p className='w-full text-fg text-start p-5'>
                        {t("alerttabs.lists.recent_by_equipment")}
                    </p>

                    <div className='flex justify-between text-sm p-2 mx-5 mb-3 rounded-lg border border-gray-200'>
                        <p>Tractor MF-7726</p>
                        <span className='border rounded-lg flex items-center border-gray-200 px-2 text-sm font-semibold'>
                            4
                        </span>
                    </div>

                    <div className='flex justify-between text-sm p-2 mx-5 mb-3 rounded-lg border border-gray-200'>
                        <p>Combine NH-CR8080</p>
                        <span className='border rounded-lg flex items-center border-gray-200 px-2 text-sm font-semibold'>
                            3
                        </span>
                    </div>

                    <div className='flex justify-between text-sm p-2 mx-5 mb-3 rounded-lg border border-gray-200'>
                        <p>Planting Robot AR-2024</p>
                        <span className='border rounded-lg flex items-center border-gray-200 px-2 text-sm font-semibold'>
                            2
                        </span>
                    </div>

                    <div className='flex justify-between text-sm p-2 mx-5 mb-3 rounded-lg border border-gray-200'>
                        <p>Tractor JD-9620R</p>
                        <span className='border rounded-lg flex items-center border-gray-200 px-2 text-sm font-semibold'>
                            5
                        </span>
                    </div>

                    <div className='flex justify-between text-sm p-2 mx-5 mb-3 rounded-lg border border-gray-200'>
                        <p>Irrigation System IS-500</p>
                        <span className='border rounded-lg flex items-center border-gray-200 px-2 text-sm font-semibold'>
                            2
                        </span>
                    </div>

                    <div className='flex justify-between text-sm p-2 mx-5 mb-3 rounded-lg border border-gray-200'>
                        <p>Seeder AG-450</p>
                        <span className='border rounded-lg flex items-center border-gray-200 px-2 text-sm font-semibold'>
                            1
                        </span>
                    </div>

                    <div className='flex justify-between text-sm p-2 mx-5 mb-3 rounded-lg border border-gray-200'>
                        <p>Drone XR-Pro</p>
                        <span className='border rounded-lg flex items-center border-gray-200 px-2 text-sm font-semibold'>
                            3
                        </span>
                    </div>

                    <div className='flex justify-between text-sm p-2 mx-5 mb-3 rounded-lg border border-gray-200'>
                        <p>Excavator CAT-320</p>
                        <span className='border rounded-lg flex items-center border-gray-200 px-2 text-sm font-semibold'>
                            2
                        </span>
                    </div>
                </div>

                <div className='border lg:w-1/2 w-full border-gray-200 dark:border-gray-500 rounded-2xl mt-5 text-sm md:text-[1rem]'>
                    <p className='w-full text-fg  text-start p-5  dark:text-fg'>{t("alerttabs.lists.distribution_by_type")}</p>

                    <div className=' px-5'>
                        {/* Iterate over the data and render a progress bar for each item */}
                        {maintenanceStatus.map((item, i) => (
                            <ProgressBar
                                key={i}
                                name={item.name}
                                completed={item.completed}
                                total={item.total}
                                color={item.color}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
