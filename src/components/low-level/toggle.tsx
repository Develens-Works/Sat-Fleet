import React from 'react'

export default function Toggle() {
    return (
        <div>
            <label className="inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" value={""} />
                <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-slate-300 dark:peer-focus:ring-slate-800 rounded-full peer dark:bg-gray-500 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-200 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-slate-800 dark:peer-checked:bg-slate-700"></div>
            </label>
        </div>
    )
}
