import { NavLink } from 'react-router-dom';
import {
  LayoutGrid,
  Car,
  UtensilsCrossed,
  Package,
  Users,
  BarChart3,
  Settings,
  MapPin,
  Activity,
} from 'lucide-react';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { path: '/city-overview', label: 'City Overview', icon: LayoutGrid },
  { path: '/transportation', label: 'Transportation', icon: Car },
  { path: '/restaurants', label: 'Restaurants', icon: UtensilsCrossed },
  { path: '/logistics', label: 'Logistics', icon: Package },
  { path: '/users', label: 'Users', icon: Users },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-bold text-gray-900 text-sm">AOneAll</span>
            <p className="text-xs text-gray-400">City Operations</p>
          </div>
        </div>
      </div>

      {/* City indicator */}
      <div className="px-4 py-3 mx-3 mt-3 bg-blue-50 rounded-xl">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-brand-primary" />
          <span className="text-xs font-medium text-brand-primary">New Alamein City</span>
          <span className="ml-auto w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                isActive
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
              )
            }
          >
            <Icon className="w-4.5 h-4.5" size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center">AOneAll v1.0.0</p>
      </div>
    </aside>
  );
}
