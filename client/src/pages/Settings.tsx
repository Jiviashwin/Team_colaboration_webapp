import React from 'react';
import { User, Bell, Palette, Shield, Globe, HelpCircle } from 'lucide-react';
import { useStore } from '../store/useStore.ts';

export default function Settings() {
  const { currentUser, darkMode, setDarkMode } = useStore();

  const settingSections = [
    {
      title: 'Profile Settings',
      icon: User,
      items: [
        { label: 'Personal Information', description: 'Update your name, email, and profile picture' },
        { label: 'Account Security', description: 'Change password and enable two-factor authentication' },
        { label: 'Privacy Settings', description: 'Control who can see your activity and information' },
      ]
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { label: 'Email Notifications', description: 'Configure email alerts for projects and messages' },
        { label: 'Push Notifications', description: 'Manage desktop and mobile push notifications' },
        { label: 'Team Updates', description: 'Get notified about team member activity' },
      ]
    },
    {
      title: 'Appearance',
      icon: Palette,
      items: [
        { label: 'Theme', description: 'Choose between light and dark mode' },
        { label: 'Language', description: 'Select your preferred language' },
        { label: 'Timezone', description: 'Set your local timezone for accurate scheduling' },
      ]
    },
    {
      title: 'Workspace',
      icon: Globe,
      items: [
        { label: 'Team Management', description: 'Manage team members and permissions' },
        { label: 'Project Defaults', description: 'Set default settings for new projects' },
        { label: 'Integration Settings', description: 'Connect with external tools and services' },
      ]
    }
  ];

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account settings and preferences</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex items-center space-x-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-20 h-20 rounded-full"
          />
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900">{currentUser.name}</h2>
            <p className="text-gray-600 mb-2">{currentUser.role}</p>
            <p className="text-sm text-gray-500">{currentUser.email}</p>
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-teal-500 text-white rounded-lg hover:shadow-lg transition-all duration-200">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-8">
        {settingSections.map((section) => (
          <div key={section.title} className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center">
                <section.icon className="w-5 h-5 text-purple-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {section.items.map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{item.label}</h4>
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    </div>
                    <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                      Configure
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Dark Mode</p>
              <p className="text-xs text-gray-600">Toggle dark theme</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>
          
          <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Shield className="w-5 h-5 text-gray-600 mr-2" />
            <span className="text-sm font-medium text-gray-900">Security</span>
          </button>
          
          <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <HelpCircle className="w-5 h-5 text-gray-600 mr-2" />
            <span className="text-sm font-medium text-gray-900">Help Center</span>
          </button>
        </div>
      </div>
    </div>
  );
}