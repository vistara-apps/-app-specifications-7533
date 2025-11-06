import React from 'react'
import { 
  Home, 
  TrendingUp, 
  Shield, 
  Users, 
  Search,
  Settings,
  Bell,
  Wallet
} from 'lucide-react'

const Sidebar = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'trending', icon: TrendingUp, label: 'Trending' },
    { id: 'risk', icon: Shield, label: 'Risk Analysis' },
    { id: 'community', icon: Users, label: 'Community' },
    { id: 'search', icon: Search, label: 'Search' },
  ]

  const bottomItems = [
    { id: 'wallet', icon: Wallet, label: 'Wallet' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <div className="w-16 lg:w-64 bg-surface border-r border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="p-4 lg:p-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <span className="hidden lg:block text-xl font-semibold">MemeCoin Scout</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-2 lg:p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden lg:block">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Bottom Navigation */}
      <div className="p-2 lg:p-4 border-t border-gray-800">
        <div className="space-y-2">
          {bottomItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
              >
                <Icon className="w-5 h-5" />
                <span className="hidden lg:block">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Sidebar