import React from 'react'

export default function SimpleChart({ data, title }) {
  const maxValue = Math.max(...data.map(d => d.value))

  return (
    <div className="w-full h-full flex flex-col justify-end gap-4">
      <div className="flex justify-between items-end gap-4 h-64">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="relative w-full h-full flex items-end justify-center">
              <div
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all hover:from-blue-600 hover:to-blue-500 cursor-pointer"
                style={{ height: `${(item.value / maxValue) * 100}%` }}
                title={`${item.label}: ${item.value}`}
              ></div>
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
              {item.label}
            </span>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>0</span>
        <span>{maxValue}</span>
      </div>
    </div>
  )
}
