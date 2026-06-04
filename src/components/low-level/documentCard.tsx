import { formatLocalizedDate, toFaDigits } from '@/utils/format';
import React from 'react';
import { CiCalendar, CiMenuKebab } from 'react-icons/ci';
import { FaStar } from 'react-icons/fa';
import { GoPerson } from 'react-icons/go';

// 1. Define the TypeScript interface for the document data
export interface DocumentCardProps {
  icon: 'Word' | 'Excel' | 'PDF' | 'AutoCAD'; // Simplified icon types for example
  title: string;
  description: string;
  date: string;
  author: string;
  size: string;
  star?: boolean;
  filter?: string;
  tags: string[];
}

// 2. Corrected getFileIcon function (TypeScript needs an explicit object return type)
export const getFileIcon = (type: DocumentCardProps['icon'] | string): { colorClass: string; iconContent: string } => {
  let colorClass = '';
  let iconContent = '';

  switch (type) {
    case 'Word':
      // Tailwind classes for custom colors: text-[Color] bg-[Color]
      colorClass = 'text-[#1947bf] bg-[#dbeafe]';
      iconContent = '📝';
      break;
    case 'Excel':
      colorClass = 'text-[#016671] bg-[#dbfce7]';
      iconContent = '📊';
      break;
    case 'PDF':
      colorClass = 'text-[#9f0712] bg-[#ffe2e2]';
      iconContent = '📄';
      break;
    case 'AutoCAD':
      colorClass = 'text-[#6e36cc] bg-[#f3e8ff]';
      iconContent = '📐';
      break;
    default:
      colorClass = 'text-gray-500 bg-gray-100'; // Added a background for consistency
      iconContent = '?';
  }

  // Return an object with explicit keys
  return { colorClass, iconContent };
};

// 3. The main Document Card component
export const DocumentCard: React.FC<DocumentCardProps> = ({
  icon,
  title,
  description,
  date,
  author,
  size,
  tags,
  star = false,
}) => {
  const { colorClass, iconContent } = getFileIcon(icon);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 dark:border-gray-500 bg-white dark:bg-card p-5 transition duration-200 ease-in-out hover:shadow-lg">
      <nav className='flex justify-between items-center'>
        <div className='flex justify-between gap-3 items-center'>
          <div className={`text-2xl `}>
            {iconContent}
          </div>

          <span className={`${colorClass} px-2 rounded-xl text-sm font-semibold`}>{icon}</span>
        </div>

        <div className='flex gap-1 justify-between items-center'>
          {star && <FaStar color='orange' />}
          <span className='hover:bg-gray-200 hover:text-gray-800 p-2 rounded-lg transition duration-200'><CiMenuKebab /></span>
        </div>

      </nav>
      {/* Header and Icon */}
      <div className="flex items-center space-x-3">
        <h3 className="text-[1rem] text-gray-800 dark:text-fg">{toFaDigits(title)}</h3>
      </div>

      {/* Main Content */}
      <p className="mt-2 text-xs text-gray-500 dark:text-fg line-clamp-2">{toFaDigits(description)}</p>

      {/* Metadata Section */}
      <div className="mt-3 flex flex-wrap justify-between  border-gray-100 pt-3 text-xs text-gray-500 dark:text-fg">
        <div className="space-y-2 w-full">
          <span className='flex items-center gap-1'>
            <CiCalendar />
            {formatLocalizedDate(date)}
          </span>
          <span className='flex items-center gap-1'>
            <GoPerson />
            {author}
          </span>
          <div className="flex gap-3 w-full justify-between items-center">
            <span className='w-fit flex items-center gap-1'>
              <p className=" text-gray-500 dark:text-fg">size: </p>
              {toFaDigits(size)}
            </span>

            {/* Tags Section */}
            <div className="flex gap-2 ">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="border dark:text-fg text-xs px-1 font-semibold rounded-xl border-gray-200 text-gray-900"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
