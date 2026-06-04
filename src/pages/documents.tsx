import { DocumentCard, DocumentCardProps } from '@/components/low-level/documentCard';
import { DocumentList } from '@/components/low-level/documentList';
import Search from '@/components/low-level/search'
import CustomSelect from '@/components/low-level/select'
import { toFaDigits } from '@/utils/format';
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { FaRegStar } from 'react-icons/fa';
import { FiFolder } from 'react-icons/fi';
import { LuUpload } from 'react-icons/lu'

const category = [
  { count: 8, name: 'all' },
  { count: 1, name: 'guide' },
  { count: 1, name: 'report' },
  { count: 1, name: 'insurance' },
  { count: 1, name: 'planning' },
  { count: 1, name: 'map' },
  { count: 1, name: 'safety' },
  { count: 1, name: 'warehouse' },
  { count: 1, name: 'contract' },
];

export default function Documents() {
  const { t } = useTranslation();

  const items = [
    { id: 0, name: t("filters.table.date") },
    { id: 1, name: t("filters.table.name") },
    { id: 2, name: t("filters.table.size") },
  ];

  const [selectedUser, setSelectedUser] = useState(items[0]);
  const [selectedcategory, setSelectedcategory] = useState('all');

  const [style, setStyle] = useState("شبکه");

  const exampleData: DocumentCardProps[] = [
    {
      icon: 'Word',
      title: 'Periodic Maintenance Schedule',
      description: 'Scheduling plan for periodic maintenance of all equipment',
      date: '2025/09/10',
      author: 'John Miller',
      size: '890 KB',
      tags: ['maintenance', 'planning'],
      filter: 'planning',
    },
    {
      icon: 'Excel',
      title: 'Spare Parts Inventory',
      description: 'Complete list of spare parts available in the warehouse',
      date: '2025/09/05',
      author: 'David Thompson',
      size: '750 KB',
      tags: ['parts', 'inventory'],
      filter: 'warehouse',
    },
    {
      icon: 'Excel',
      title: 'September 2025 Performance Report',
      description: 'Detailed performance report of agricultural machinery for September',
      date: '2025/09/01',
      author: 'Michael Anderson',
      size: '1.8 MB',
      tags: ['report', 'performance'],
      filter: 'report',
    },
    {
      icon: 'PDF',
      title: 'Combine Purchase Agreement',
      description: 'Purchase contract for NH-CR8080 combine with terms and warranty',
      date: '2025/08/22',
      author: 'Emily Carter',
      size: '2.1 MB',
      tags: ['contract', 'purchase'],
      filter: 'contract',
      star: true,
    },
    {
      icon: 'PDF',
      title: 'Tractor JD-9620R User Manual',
      description: 'Complete maintenance and operation guide for John Deere 9620R',
      date: '2025/08/15',
      author: 'Robert Wilson',
      size: '2.5 MB',
      tags: ['tractor', 'manual'],
      filter: 'guide',
      star: true,
    },
    {
      icon: 'PDF',
      title: 'Equipment Insurance Documents',
      description: 'Insurance policies and documentation for agricultural equipment',
      date: '2025/07/20',
      author: 'Sarah Johnson',
      size: '3.2 MB',
      tags: ['insurance', 'equipment'],
      filter: 'insurance',
      star: true,
    },
    {
      icon: 'AutoCAD',
      title: 'Farm Layout Map',
      description: 'Detailed layout maps of all farms with dimensions and coordinates',
      date: '2025/06/15',
      author: 'James Bennett',
      size: '5.1 MB',
      tags: ['map', 'farm'],
      filter: 'map',
      star: true,
    },
    {
      icon: 'PDF',
      title: 'Safety Guidelines Manual',
      description: 'Operational safety guidelines for agricultural machinery',
      date: '2025/05/30',
      author: 'Laura Mitchell',
      size: '1.2 MB',
      tags: ['safety', 'guidelines'],
      filter: 'safety',
    },
  ];

  const filteredTasks = exampleData.filter(task => {
    // 1. Check if the category filter is set to 'همه دسته‌ها' (All Categories)
    if (selectedcategory === 'all') {
      return true;
    }

    // 2. Check if the document's tags array includes the selected category/tag.
    // We assume 'selectedcategory' holds a single tag string (e.g., 'تعمیرات').
    const matchesCategory = task.filter === selectedcategory;
    // const matchesCategory = task.tags.includes(selectedcategory);

    return matchesCategory;
  });

  return (
    <section className="overflow-y-scroll h-[90vh] dark:text-fg">
      <div className="flex justify-between items-center p-5 pb-0">
        <h3 className='md:text-lg text-sm'>{t("documents.title")}</h3>
        <span className="flex items-center gap-2 border md:text-sm text-xs rounded-xl px-4 py-2 font-bold bg-fg text-bg"><LuUpload /> {t("documents.upload_new")}</span>
      </div>

      <div className='p-5 flex lg:flex-row flex-col gap-5'>
        <div className='lg:w-1/4 w-full'>
          <div className=' border p-5 border-gray-200 dark:border-gray-500 rounded-xl'>
            <p className='text-md flex gap-2 items-center'><FiFolder /> {t("documents.category")}</p>

            {category.map((item: any, index: number) => (
              <div key={index} onClick={() => setSelectedcategory(item.name)} className={`flex text-sm justify-between items-center px-4  py-2 rounded-xl cursor-default ${selectedcategory === item.name ? "bg-gray-800 text-gray-50" : "hover:bg-gray-200 hover:text-gray-800"}`}>
                <p>{t(`documents.categories.${item.name}`)}</p>
                <span className='border border-gray-500 px-2 rounded-lg text-sm bg-gray-50 text-black font-semibold'>{toFaDigits(item.count)}</span>
              </div>
            ))}
          </div>
          <div className='border p-5 mt-5 border-gray-200 dark:border-gray-500 rounded-xl'>
            <p className='text-sm md:text-[1rem] flex gap-2 items-center'>
              <FaRegStar />
              {t("documents.important_docs")}
            </p>

            <p className='text-sm my-8 flex items-center gap-2'>
              <span className='text-lg'>📄</span>
              Tractor JD-9620R User Manual
            </p>

            <p className='text-sm my-8 flex items-center gap-2'>
              <span className='text-lg'>📄</span>
              Equipment Insurance Documents
            </p>

            <p className='text-sm my-8 flex items-center gap-2'>
              <span className='text-lg'>📐</span>
              Farm Layout Map
            </p>

            <p className='text-sm my-8 flex items-center gap-2'>
              <span className='text-lg'>📄</span>
              Combine Purchase Agreement
            </p>
          </div>
        </div>

        <div className='lg:w-3/4 w-full'>
          <div className="flex md:flex-nowrap flex-wrap items-center justify-between gap-5 border p-5 border-gray-200 dark:border-gray-500  rounded-xl">
            <Search text={t("documents.search_placeholder")} clsss="w-full min-w-[200px] rounded-md bg-card" />

            <CustomSelect
              options={items}
              className="md:w-2/5 w-full min-w-fit text-sm"
              initialValueId={0}
              onChange={setSelectedUser}
            />

            <span
              onClick={() => setStyle("grid")}
              className={`border cursor-pointer text-sm border-gray-200 px-3 py-2 rounded-xl transition ${style === "grid" ? "bg-black text-white" : ""
                }`}
            >
              {t("documents.network")}
            </span>

            <span
              onClick={() => setStyle("list")}
              className={`border cursor-pointer text-sm border-gray-200 px-3 py-2 rounded-xl transition ${style === "list" ? "bg-black text-white" : ""
                }`}
            >
              {t("documents.list")}
            </span>
          </div>

          <div className={`${style === "شبکه" ? 'grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5' : 'border border-gray-200 dark:border-gray-500 rounded-xl overflow-hidden'} my-5`}>
            {filteredTasks.map((item: DocumentCardProps, index: number) => (
              <React.Fragment key={index}> {/* Always use a key when mapping */}
                {style === "شبکه" ? (
                  <DocumentCard {...item} />
                ) : (
                  <DocumentList {...item} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
