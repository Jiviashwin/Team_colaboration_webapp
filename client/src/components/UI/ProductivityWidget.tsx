import React from 'react';
import { CheckCircle, Clock, TrendingUp } from 'lucide-react';

interface ProductivityWidgetProps {
  completedThisWeek: number;
  pendingTasks: number;
}

export default function ProductivityWidget({ completedThisWeek, pendingTasks }: ProductivityWidgetProps) {
  const totalTasks = completedThisWeek + pendingTasks;
  const completionRate = totalTasks > 0 ? (completedThisWeek / totalTasks) * 100 : 0;
  
  return (
    <div className="bg-dark-800 rounded-xl p-6 shadow-sm border border-dark-700 hover:shadow-lg hover:shadow-neon-500/10 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <TrendingUp className="w-5 h-5 text-neon-500 mr-2" />
          <h3 className="text-lg font-semibold text-dark-100">Team Productivity</h3>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 text-neon-500 mr-2" />
            <span className="text-dark-300">Completed This Week</span>
          </div>
          <span className="text-2xl font-bold text-neon-400">{completedThisWeek}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Clock className="w-5 h-5 text-orange-500 mr-2" />
            <span className="text-dark-300">Pending Tasks</span>
          </div>
          <span className="text-2xl font-bold text-orange-400">{pendingTasks}</span>
        </div>
        
        <div className="pt-4 border-t border-dark-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-dark-400">Completion Rate</span>
            <span className="text-sm font-medium text-dark-200">{completionRate.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-dark-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-neon-600 to-neon-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="text-center p-3 bg-dark-900 rounded-lg">
            <p className="text-lg font-bold text-neon-400">{Math.round(completedThisWeek / 7)}</p>
            <p className="text-xs text-dark-400">Daily Average</p>
          </div>
          <div className="text-center p-3 bg-dark-900 rounded-lg">
            <p className="text-lg font-bold text-accent-400">{totalTasks}</p>
            <p className="text-xs text-dark-400">Total Tasks</p>
          </div>
        </div>
      </div>
    </div>
  );
}