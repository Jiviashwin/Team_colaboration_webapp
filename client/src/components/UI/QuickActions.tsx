import React from 'react';
import { Plus, Upload, CheckSquare, Video, Palette, Users, Calendar, FileText } from 'lucide-react';

export default function QuickActions() {
  const actions = [
    { icon: Plus, label: 'Create Campaign', color: 'from-neon-600 to-neon-500', hoverColor: 'hover:shadow-neon-500/50' },
    { icon: Upload, label: 'Upload File', color: 'from-accent-600 to-accent-500', hoverColor: 'hover:shadow-accent-500/50' },
    { icon: CheckSquare, label: 'New Task', color: 'from-purple-600 to-purple-500', hoverColor: 'hover:shadow-purple-500/50' },
    { icon: Video, label: 'Start Meeting', color: 'from-orange-600 to-orange-500', hoverColor: 'hover:shadow-orange-500/50' },
    { icon: Palette, label: 'Design Studio', color: 'from-pink-600 to-pink-500', hoverColor: 'hover:shadow-pink-500/50' },
    { icon: Users, label: 'Invite Member', color: 'from-teal-600 to-teal-500', hoverColor: 'hover:shadow-teal-500/50' },
    { icon: Calendar, label: 'Schedule Event', color: 'from-indigo-600 to-indigo-500', hoverColor: 'hover:shadow-indigo-500/50' },
    { icon: FileText, label: 'Create Doc', color: 'from-emerald-600 to-emerald-500', hoverColor: 'hover:shadow-emerald-500/50' },
  ];

  return (
    <div className="bg-dark-800 rounded-xl p-6 shadow-sm border border-dark-700">
      <h3 className="text-lg font-semibold text-dark-100 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((action) => (
          <button
            key={action.label}
            className={`flex flex-col items-center p-4 bg-gradient-to-br ${action.color} rounded-lg hover:shadow-lg ${action.hoverColor} transition-all duration-300 hover:-translate-y-1 group`}
          >
            <action.icon className="w-6 h-6 text-white mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-xs text-white font-medium text-center">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}