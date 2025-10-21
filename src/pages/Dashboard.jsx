import React, { useState } from 'react'
import { BarChart3, Users, ShoppingCart, DollarSign } from 'lucide-react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import SimpleChart from '../components/SimpleChart'
import RecentActivity from '../components/RecentActivity'

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const chartData = [
    { label: 'Jan', value: 4000 },
    { label: 'Feb', value: 3000 },
    { label: 'Mar', value: 2000 },
    { label: 'Apr', value: 2780 },
    { label: 'May', value: 1890 },
    { label: 'Jun', value: 2390 },
  ]

  const topProductsData = [
    { label: 'Product A', value: 8500 },
    { label: 'Product B', value: 7200 },
    { label: 'Product C', value: 6800 },
    { label: 'Product D', value: 5900 },
    { label: 'Product E', value: 4200 },
  ]

  return (
    <div className="bg-gray-100 dark:bg-gray-950 min-h-screen">
      <Header toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} />
        
        <main className="flex-1">
          <div className="p-6 lg:p-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome back, Admin! 👋
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Here's what happening in your business today
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Total Revenue"
                value="$45,231"
                change={12.5}
                icon={DollarSign}
                bgColor="bg-green-100 dark:bg-green-900/20"
                textColor="text-green-600 dark:text-green-400"
              />
              <StatCard
                title="Total Orders"
                value="1,234"
                change={8.2}
                icon={ShoppingCart}
                bgColor="bg-blue-100 dark:bg-blue-900/20"
                textColor="text-blue-600 dark:text-blue-400"
              />
              <StatCard
                title="Active Users"
                value="5,842"
                change={-2.4}
                icon={Users}
                bgColor="bg-purple-100 dark:bg-purple-900/20"
                textColor="text-purple-600 dark:text-purple-400"
              />
              <StatCard
                title="Conversions"
                value="3.24%"
                change={5.1}
                icon={BarChart3}
                bgColor="bg-orange-100 dark:bg-orange-900/20"
                textColor="text-orange-600 dark:text-orange-400"
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2">
                <ChartCard title="Revenue Overview">
                  <SimpleChart data={chartData} title="Revenue" />
                </ChartCard>
              </div>
              <ChartCard title="Top Products">
                <SimpleChart data={topProductsData} title="Top Products" />
              </ChartCard>
            </div>

            {/* Activity Section */}
            <div className="mb-8">
              <RecentActivity />
            </div>

            {/* Quick Stats Table */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Top Customers
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                        Customer Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                        Total Spent
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {[
                      { name: 'Alice Johnson', email: 'alice@example.com', spent: '$12,500', status: 'Active' },
                      { name: 'Bob Williams', email: 'bob@example.com', spent: '$9,800', status: 'Active' },
                      { name: 'Carol Davis', email: 'carol@example.com', spent: '$7,650', status: 'Inactive' },
                      { name: 'David Brown', email: 'david@example.com', spent: '$6,200', status: 'Active' },
                      { name: 'Emma Wilson', email: 'emma@example.com', spent: '$5,900', status: 'Active' },
                    ].map((customer, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                          {customer.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {customer.email}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                          {customer.spent}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              customer.status === 'Active'
                                ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                            }`}
                          >
                            {customer.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
