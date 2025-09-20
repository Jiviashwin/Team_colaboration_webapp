import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderOpen,
  CheckSquare,
  MessageSquare,
  Palette,
  FileText,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../../store/useStore.ts';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Projects', href: '/projects', icon: FolderOpen },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Messages', href: '/messages', icon: MessageSquare },
  { name: 'Creative Studio', href: '/studio', icon: Palette },
  { name: 'Files', href: '/files', icon: FileText },
  { name: 'Team Members', href: '/team', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const location = useLocation();
  const { sidebarCollapsed, setSidebarCollapsed } = useStore();

  return (
    <div
      className={`${
        sidebarCollapsed ? 'w-16' : 'w-64'
      } bg-dark-900 border-r border-dark-700 flex flex-col transition-all duration-300 ease-in-out relative`}
    >
      {/* Logo and Toggle */}
      <div className="flex items-center justify-between p-4 border-b border-dark-700">
        {!sidebarCollapsed && (
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-neon-500 to-accent-500 rounded-lg flex items-center justify-center animate-pulse-neon">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <span className="ml-2 text-xl font-bold bg-gradient-to-r from-neon-400 to-accent-400 bg-clip-text text-transparent animate-glow">
              CreativeHub
            </span>
          </div>
        )}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-1 rounded-md hover:bg-dark-800 transition-colors"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-5 h-5 text-dark-400" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-dark-400" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`${
                isActive
                  ? 'bg-gradient-to-r from-neon-600 to-accent-600 text-white shadow-lg shadow-neon-500/25'
                  : 'text-dark-300 hover:bg-dark-800 hover:text-neon-400'
              } group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                sidebarCollapsed ? 'justify-center' : ''
              }`}
              title={sidebarCollapsed ? item.name : ''}
            >
              <item.icon
                className={`${
                  isActive ? 'text-white' : 'text-dark-400 group-hover:text-neon-400'
                } ${sidebarCollapsed ? 'w-6 h-6' : 'mr-3 w-5 h-5'} transition-colors`}
              />
              {!sidebarCollapsed && item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-dark-700">
        <button
          className={`w-full flex items-center px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-900/20 hover:text-red-300 rounded-lg transition-colors ${
            sidebarCollapsed ? 'justify-center' : ''
          }`}
          title={sidebarCollapsed ? 'Logout' : ''}
        >
          <LogOut className={`${sidebarCollapsed ? 'w-6 h-6' : 'mr-3 w-5 h-5'}`} />
          {!sidebarCollapsed && 'Logout'}
        </button>
      </div>
    </div>
  );
}