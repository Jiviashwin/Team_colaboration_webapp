import React from 'react';
import { TrendingUp, Eye, MousePointer, Target } from 'lucide-react';

interface CampaignChartProps {
  data: {
    impressions: number[];
    clicks: number[];
    conversions: number[];
    labels: string[];
  };
}

export default function CampaignChart({ data }: CampaignChartProps) {
  const maxValue = Math.max(...data.impressions, ...data.clicks.map(c => c * 10), ...data.conversions.map(c => c * 100));
  
  return (
    <div className="bg-dark-800 rounded-xl p-6 shadow-sm border border-dark-700 hover:shadow-lg hover:shadow-neon-500/10 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <TrendingUp className="w-5 h-5 text-neon-500 mr-2" />
          <h3 className="text-lg font-semibold text-dark-100">Campaign Performance</h3>
        </div>
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-neon-500 rounded-full mr-1"></div>
            <span className="text-dark-400">Impressions</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-accent-500 rounded-full mr-1"></div>
            <span className="text-dark-400">Clicks</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-500 rounded-full mr-1"></div>
            <span className="text-dark-400">Conversions</span>
          </div>
        </div>
      </div>
      
      <div className="relative h-48">
        <div className="flex items-end justify-between h-full space-x-2">
          {data.labels.map((label, index) => (
            <div key={label} className="flex-1 flex flex-col items-center">
              <div className="relative w-full flex items-end justify-center space-x-1 h-40">
                {/* Impressions Bar */}
                <div 
                  className="w-2 bg-gradient-to-t from-neon-600 to-neon-400 rounded-t-sm transition-all duration-500 hover:shadow-lg hover:shadow-neon-500/50"
                  style={{ height: `${(data.impressions[index] / maxValue) * 100}%` }}
                  title={`Impressions: ${data.impressions[index].toLocaleString()}`}
                ></div>
                
                {/* Clicks Bar */}
                <div 
                  className="w-2 bg-gradient-to-t from-accent-600 to-accent-400 rounded-t-sm transition-all duration-500 hover:shadow-lg hover:shadow-accent-500/50"
                  style={{ height: `${(data.clicks[index] * 10 / maxValue) * 100}%` }}
                  title={`Clicks: ${data.clicks[index].toLocaleString()}`}
                ></div>
                
                {/* Conversions Bar */}
                <div 
                  className="w-2 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-sm transition-all duration-500 hover:shadow-lg hover:shadow-purple-500/50"
                  style={{ height: `${(data.conversions[index] * 100 / maxValue) * 100}%` }}
                  title={`Conversions: ${data.conversions[index]}`}
                ></div>
              </div>
              <span className="text-xs text-dark-400 mt-2">{label}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-dark-700">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Eye className="w-4 h-4 text-neon-500 mr-1" />
          </div>
          <p className="text-lg font-bold text-dark-100">{data.impressions[data.impressions.length - 1].toLocaleString()}</p>
          <p className="text-xs text-dark-400">Today's Impressions</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <MousePointer className="w-4 h-4 text-accent-500 mr-1" />
          </div>
          <p className="text-lg font-bold text-dark-100">{data.clicks[data.clicks.length - 1].toLocaleString()}</p>
          <p className="text-xs text-dark-400">Today's Clicks</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Target className="w-4 h-4 text-purple-500 mr-1" />
          </div>
          <p className="text-lg font-bold text-dark-100">{data.conversions[data.conversions.length - 1]}</p>
          <p className="text-xs text-dark-400">Today's Conversions</p>
        </div>
      </div>
    </div>
  );
}