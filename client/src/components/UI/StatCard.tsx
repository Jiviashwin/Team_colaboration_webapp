import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  gradient?: string;
}

export default function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  change, 
  changeType = 'neutral',
  gradient = 'from-purple-600 to-teal-500'
}: StatCardProps) {
  const changeColor = {
    positive: 'text-neon-400',
    negative: 'text-red-400',
    neutral: 'text-dark-400'
  }[changeType];

  return (
    <div className="bg-dark-800 rounded-xl p-6 shadow-sm border border-dark-700 hover:shadow-lg hover:shadow-neon-500/10 transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-dark-400 mb-1">{title}</p>
          <p className="text-3xl font-bold text-dark-100 mb-2">{value}</p>
          {change && (
            <p className={`text-sm ${changeColor}`}>{change}</p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-gradient-to-br ${gradient} shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}