import React from 'react'
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  FileText,
  LogOut,
  ChevronDown
} from 'lucide-react'

export default function Sidebar({ isOpen }) {
  const [expandedMenu, setExpandedMenu] = React.useState(null)

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '#' },
    {
      icon: BarChart3,
      label: 'Analytics',
      href: '#',
      submenu: [
        { label: 'Overview', href: '#' },
        { label: 'Reports', href: '#' },
        { label: 'Exports', href: '#' }
      ]
    },
    { icon: Users, label: 'Users', href: '#' },
    { icon: FileText, label: 'Documents', href: '#' },
    { icon: Settings, label: 'Settings', href: '#' }
  ]

  const toggleSubmenu = (label) => {
    setExpandedMenu(expandedMenu === label ? null : label)
  }

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setExpandedMenu(null)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-transform duration-300 z-40 pt-20 lg:translate-x-0 lg:relative lg:pt-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full overflow-y-auto">
          {/* Sidebar Header */}
          <div className="px-6 py-4 hidden lg:block">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-900 dark:text-white">Admin Panel</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">v1.0</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="px-4 py-6 space-y-2">
            {menuItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => item.submenu && toggleSubmenu(item.label)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-blue-500 transition-colors" />
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                  {item.submenu && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        expandedMenu === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Submenu */}
                {item.submenu && expandedMenu === item.label && (
                  <div className="ml-4 mt-2 space-y-1 border-l-2 border-gray-300 dark:border-gray-700 pl-4">
                    {item.submenu.map((subitem) => (
                      <a
                        key={subitem.label}
                        href={subitem.href}
                        className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                      >
                        {subitem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-medium">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
