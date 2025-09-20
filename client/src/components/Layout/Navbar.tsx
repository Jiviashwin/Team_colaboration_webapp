import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Settings, User, LogOut } from 'lucide-react';
import { useStore } from '../../store/useStore.ts';

export default function Navbar() {
  const { currentUser, notifications, markNotificationsRead } = useStore();
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="bg-dark-900 border-b border-dark-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search projects, tasks, or team members..."
              className="w-full pl-10 pr-4 py-2 bg-dark-800 border border-dark-600 text-dark-100 placeholder-dark-400 rounded-lg focus:ring-2 focus:ring-neon-500 focus:border-neon-500 transition-all"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                if (!showNotifications && notifications > 0) {
                  markNotificationsRead();
                }
              }}
              className="relative p-2 text-dark-300 hover:bg-dark-800 hover:text-neon-400 rounded-lg transition-colors"
            >
              <Bell className="w-6 h-6" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-neon-500 text-dark-900 text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse-neon">
                  {notifications}
                </span>
              )}
            </button>
            
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-dark-800 rounded-lg shadow-lg border border-dark-600 py-2 z-50">
                <div className="px-4 py-2 border-b border-dark-600">
                  <h3 className="text-sm font-semibold text-dark-100">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <div className="px-4 py-2 hover:bg-dark-700">
                    <p className="text-sm text-dark-100">New design uploaded to Summer Campaign</p>
                    <p className="text-xs text-dark-400">2 minutes ago</p>
                  </div>
                  <div className="px-4 py-2 hover:bg-dark-700">
                    <p className="text-sm text-dark-100">Task assigned: Review final designs</p>
                    <p className="text-xs text-dark-400">1 hour ago</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center space-x-3 p-2 text-dark-300 hover:bg-dark-800 hover:text-neon-400 rounded-lg transition-colors"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full"
              />
              <div className="text-left">
                <p className="text-sm font-medium text-dark-100">{currentUser.name}</p>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-neon-500 rounded-full mr-1 animate-pulse"></div>
                  <span className="text-xs text-dark-400">Online</span>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-dark-400" />
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-48 bg-dark-800 rounded-lg shadow-lg border border-dark-600 py-2 z-50">
                <div className="px-4 py-2 border-b border-dark-600">
                  <p className="text-sm font-semibold text-dark-100">{currentUser.name}</p>
                  <p className="text-xs text-dark-400">{currentUser.email}</p>
                </div>
                <button className="flex items-center w-full px-4 py-2 text-sm text-dark-300 hover:bg-dark-700 hover:text-neon-400">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </button>
                <button className="flex items-center w-full px-4 py-2 text-sm text-dark-300 hover:bg-dark-700 hover:text-neon-400">
                  <Settings className="w-4 h-4 mr-2" />
                  Account Settings
                </button>
                <hr className="my-2" />
                <button className="flex items-center w-full px-4 py-2 text-sm text-red-400 hover:bg-red-900/20">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}