import React from 'react'
import { DocumentCardProps, getFileIcon } from './documentCard';
import { FiDownload } from 'react-icons/fi';
import { CiMenuKebab } from 'react-icons/ci';
import { toFaDigits } from '@/utils/format';
import { useTranslation } from 'react-i18next';

export const DocumentList: React.FC<DocumentCardProps> = ({
  icon,
  title,
  description,
  date,
  author,
  size,
  tags,
}) => {
  const { colorClass, iconContent } = getFileIcon(icon);
  const { t } = useTranslation();

  return (
    <div className="overflow-hidden p-5 border dark:border-gray-500 border-gray-100 flex md:flex-row flex-col justify-between items-center bg-white dark:bg-card  p-4transition duration-300 ease-in-out hover:bg-gray-100 dark:hover:bg-bg">

      <div className={`text-2xl `}>
        {iconContent}
      </div>

      <div>
        {/* Header and Icon */}
        <div className="flex gap-3 items-center space-x-3">
          {/* <FileIcon type={icon} /> */}
          <h3 className="text-sm text-gray-800 dark:text-fg font-semibold">{toFaDigits(title)}</h3>
          <span className={`${colorClass} px-3 py-1 rounded-xl text-sm `}>{icon}</span>
        </div>

        {/* Metadata Section */}
        <div className="mt-3 flex  justify-evenly py-3 sm:pt-3 sm:pb-0 text-sm text-gray-500 dark:text-fg">
          <div className="">
            <p>
              {toFaDigits(date)}
            </p>
          </div>
          <div className=" ">
            <p>
              {author}
            </p>
          </div>
          <div className="">
            <p>
              {toFaDigits(size)}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <p className="w-full md:w-1/2 text-xs md:text-sm text-gray-500 dark:text-fg">{toFaDigits(description)}</p>


      <div className='flex justify-between w-full px-5 sm:w-auto'>
        {/* Optional: Add a sbtle download button or link */}
        <span className="cursor-default text-sm flex items-center gap-3 hover:bg-gray-200 hover:text-gray-800 p-2 rounded-lg transition duration-200">
          <FiDownload size={20} /> {t("card.download")}
        </span>

        <span className='hover:bg-gray-200 hover:text-gray-800 p-2 rounded-lg transition duration-200'><CiMenuKebab size={20} /></span>
      </div>

    </div>
  );
};

