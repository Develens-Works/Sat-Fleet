import MapTracker from '@/components/high-level/MapTracker'
import LabeledselectInput from '@/components/low-level/labeledselectInput'
import Pointdetailscard from '@/components/low-level/pointdetailscard'
import Trackingcard from '@/components/low-level/trackingcard'
import { formatLocalizedDate, toFaDigits } from '@/utils/format'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaPause } from 'react-icons/fa'
import { GrRefresh } from 'react-icons/gr'
import { HiOutlineLightningBolt } from 'react-icons/hi'
import { IoLocationOutline } from 'react-icons/io5'
import { MdOutlineDateRange } from 'react-icons/md'
import { PiPathDuotone } from 'react-icons/pi'
import { TbRoute } from 'react-icons/tb'

export default function Tracking() {
  const { t } = useTranslation();
  const [select, setSelect] = useState(t("filters.equipment_all"));
  const [path, setPath] = useState(false);

  const items = [
    { id: 0, name: t("filters.equipment_all") },
    { id: 1, name: t("filters.type.tractor") },
    { id: 2, name: t("filters.type.combine") },
    { id: 3, name: t("filters.type.robot") },
  ];

  const selectionToPathIds: Record<number, number[]> = {
    0: [1, 3], // equipment_all
    1: [3],    // tractor
    2: [1],    // combine
    3: [],     // robot
  };

  return (
    <section className="overflow-y-scroll p-5 w-full h-[90vh]">
      <div className="flex justify-between items-center">
        <h3 className='md:text-lg text-sm dark:text-fg'>{t("tracking.title")}</h3>
        <div className='flex gap-2 flex-row'>
          <span className="flex items-center gap-2 border text-xs md:text-xs rounded-xl px-1 md:px-4 py-2 font-bold  bg-fg text-bg"><FaPause />{t("tracking.stop_tracking")}</span>
          <span className="flex items-center gap-2 border text-xs md:text-xs rounded-xl px-1 md:px-4 py-2 font-bold text-fg bg-bg dark:bg-nav"><GrRefresh /> {t("tracking.update")}</span>
        </div>
      </div>

      <div className="w-full lg:flex-row flex-col flex gap-5">
        <div className="border lg:w-2/3 w-full h-fit border-gray-200 dark:border-gray-500 rounded-3xl p-5 mt-5">
          <div className="flex md:flex-row flex-col items-center justify-between pb-5">
            <p className="text-sm md:text-[1rem] gap-2 flex items-center dark:text-fg"><IoLocationOutline /> {t("tracking.map")}</p>

            <div className='flex flex-col sm:flex-row gap-2 items-center'>
              <LabeledselectInput
                label=""
                id="region-input"
                value={select}
                containerClassName=''
                items={items}
                onChange={(e) => setSelect(e.target.value)}
              />
              {select &&
                <>
                  {path ?
                    <span onClick={() => setPath(!path)} className="flex items-center gap-2 border text-xs md:text-sm py-2 rounded-xl px-1 md:px-4 hover:bg-bg hover:text-fg cursor-default bg-fg text-bg"><TbRoute /> Hide the path</span>
                    : <span onClick={() => setPath(!path)} className="flex items-center gap-2 border text-xs md:text-sm py-2 rounded-xl px-1 md:px-4 hover:bg-fg hover:text-bg cursor-default bg-bg text-fg"><TbRoute /> Show route</span>
                  }
                </>
              }
            </div>
          </div>
          <div className="relative overflow-hidden w-full h-[50vh] border border-gray-200 dark:border-gray-500">
            <MapTracker
              showPathFor={
                path
                  ? selectionToPathIds[items.find(i => i.name === select)?.id ?? 0]
                  : []
              }
            />
          </div>

          {select && select !== t("filters.equipment_all") && <div className="border h-fit border-gray-200 dark:border-gray-500 rounded-3xl p-5 md:p-0 mt-5">
            <p className="md:text-[1rem] text-fg gap-2 text-sm flex items-center mb-5 md:m-0 md:p-5 md:pb-0 dark:text-fg"><PiPathDuotone /> {toFaDigits(select)}</p>
            <div className='md:p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 justify-between'>
              <Pointdetailscard
                location='15%, 20%'
                point='point 1'
                speed='8 km/h'
                time='08:00'
              />
              <Pointdetailscard
                location='15%, 20%'
                point='point 2'
                speed='8 km/h'
                time='08:00'
              />
              <Pointdetailscard
                location='15%, 20%'
                point='point 3'
                speed='8 km/h'
                time='08:00'
              />
              <Pointdetailscard
                location='15%, 20%'
                point='point 4'
                speed='8 km/h'
                time='08:00'
              />
            </div>
          </div>}
        </div>

        <div className='flex lg:mt-5 flex-col gap-4 lg:w-1/3 w-full '>
          <div className="border border-gray-200 dark:border-gray-500 rounded-3xl p-5">
            <div className="flex items-center justify-between pb-5">
              <p className="text-md md:text-[1rem] gap-2 flex items-center text-fg">{t("tracking.online_equipment")}</p>
            </div>

            <div className='flex flex-col gap-5'>

              <Trackingcard
                fuel='85'
                location='Field #1'
                speed='12'
                status='Active'
                title='Tractor JD-9620R'
                update='3'
              />

              <Trackingcard
                fuel='25'
                location='Field #2'
                speed='12'
                status='Active'
                title='Combine NH-CR8080'
                update='2'
              />

              <Trackingcard
                fuel='25'
                location='Field #3'
                speed='12'
                status='Scheduled'
                title='Planting Robot AR-2024'
                update='2'
              />

              <Trackingcard
                fuel='66'
                location='Field #4'
                speed='12'
                status='Inactive'
                title='Irrigation System IS-500'
                update='1'
              />

              {/* Added items */}

              <Trackingcard
                fuel='48'
                location='Field #5'
                speed='8'
                status='Active'
                title='Drone XR-Pro'
                update='4'
              />

              <Trackingcard
                fuel='72'
                location='Field #6'
                speed='10'
                status='Active'
                title='Sprayer ST-880'
                update='2'
              />

              <Trackingcard
                fuel='33'
                location='Field #7'
                speed='6'
                status='Maintenance'
                title='Excavator CAT-320'
                update='5'
              />

              <Trackingcard
                fuel='91'
                location='Central Farm'
                speed='14'
                status='Active'
                title='Harvester HX-900'
                update='1'
              />

              <Trackingcard
                fuel='18'
                location='Field #8'
                speed='0'
                status='Stopped'
                title='Seeder AG-450'
                update='6'
              />

            </div>
          </div>

          <div className="border border-gray-200 dark:border-gray-500 dark:text-fg rounded-3xl p-5">
            <p className=' text-md md:text-[1rem] mb-4 flex items-center gap-1 dark:text-fg'><HiOutlineLightningBolt size={25} /> {t("tracking.overview")}</p>

            <div className='text-sm md:text-sm flex justify-between items-center'>
              <p className='text-gray-600 dark:text-gray-400'>{t("tracking.active_equipment")}:</p>
              <p>{toFaDigits(2)}</p>
            </div>
            <div className='text-sm md:text-sm flex justify-between items-center'>
              <p className='text-gray-600 dark:text-gray-400'>{t("tracking.avg_speed")}:</p>
              <p>{toFaDigits(8)} {t("tracking.speed")}</p>
            </div>
            <div className='text-sm md:text-sm flex justify-between items-center'>
              <p className='text-gray-600 dark:text-gray-400'>{t("tracking.avg_fuel")}:</p>
              <p>{toFaDigits(81)}%</p>
            </div>
          </div>

          <div className="border border-gray-200 dark:border-gray-500 rounded-3xl p-5 dark:text-fg ">
            <p className='text-md md:text-[1rem] mb-5 flex items-center gap-1'><MdOutlineDateRange size={25} /> {t("tracking.time_filter")}</p>

            <div className='border border-gray-200 dark:border-gray-500  flex items-center gap-2 text-sm rounded-xl w-full p-2'><MdOutlineDateRange size={21} /> {formatLocalizedDate("2025/07/20")}</div>
            <div className='border text-center border-gray-200 dark:border-gray-500 text-sm rounded-xl w-full mt-3 p-2'>{t("tracking.today")}</div>
            <div className='border text-center border-gray-200 dark:border-gray-500 text-sm rounded-xl w-full mt-3 p-2'>{t("tracking.yesterday")}</div>
            <div className='border text-center border-gray-200 dark:border-gray-500 text-sm rounded-xl w-full mt-3 p-2'>{t("tracking.last_week")}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
