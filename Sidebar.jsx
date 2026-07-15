// Location: frontend/src/components/Sidebar.jsx

import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../store/authStore.js';
import { BarChart3, TrendingUp, Network, Zap, Settings } from 'lucide-react';

function Sidebar() {
  const location = useLocation();
  const isSidebarOpen = useStore((state) => state.isSidebarOpen);

  const menuItems = [
    { path: '/dashboard', icon: BarChart3, label: 'Dashboard' },
    { path: '/analytics', icon: TrendingUp, label: 'Analytics' },
    { path: '/graph', icon: Network, label: 'Graph' },
    { path: '/trending', icon: Zap, label: 'Trending' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-gray-800 border-r border-cyan-500 border-opacity-20 transition-all duration-300 flex flex-col`}>
      <div className="p-6 flex items-center justify-center h-20 border-b border-cyan-500 border-opacity-20">
        {isSidebarOpen && (
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            TG
          </h2>
        )}
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map(({ path, icon: Icon, label }) => (
          <Link
            key={path}
            to={path}
            className={`flex items-center gap-4 px-4 py-3 rounded-lg transition ${
              location.pathname === path
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {isSidebarOpen && <span>{label}</span>}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-cyan-500 border-opacity-20 text-xs text-gray-400 text-center">
        {isSidebarOpen && 'v1.0.0'}
      </div>
    </aside>
  );
}

export default Sidebar;
