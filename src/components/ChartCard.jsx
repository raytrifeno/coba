import React from 'react'

export default function ChartCard({ title, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        {title}
      </h3>
      <div className="w-full h-80">
        {children}
      </div>
    </div>
  )
}
