import React from 'react'
import { User, FileText, Settings, Bell } from 'lucide-react'

export default function RecentActivity() {
  const activities = [
    {
      id: 1,
      user: 'John Smith',
      action: 'uploaded a new document',
      time: '2 hours ago',
      icon: FileText,
      color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
    },
    {
      id: 2,
      user: 'Sarah Johnson',
      action: 'updated profile settings',
      time: '4 hours ago',
      icon: Settings,
      color: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400'
    },
    {
      id: 3,
      user: 'Mike Davis',
      action: 'joined the team',
      time: '1 day ago',
      icon: User,
      color: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
    },
    {
      id: 4,
      user: 'Emma Wilson',
      action: 'sent a notification',
      time: '2 days ago',
      icon: Bell,
      color: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400'
    },
    {
      id: 5,
      user: 'Alex Brown',
      action: 'created a new project',
      time: '3 days ago',
      icon: FileText,
      color: 'bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
    }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Recent Activity
      </h3>
      <div className="space-y-4">
        {activities.map((activity) => {
          const IconComponent = activity.icon
          return (
            <div key={activity.id} className="flex items-start gap-4 pb-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0">
              <div className={`p-3 rounded-lg ${activity.color}`}>
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  <span className="font-semibold">{activity.user}</span> {activity.action}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {activity.time}
                </p>
              </div>
            </div>
          )
        })}
      </div>
      <button className="w-full mt-4 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 rounded-lg transition-colors">
        View All Activities
      </button>
    </div>
  )
}
