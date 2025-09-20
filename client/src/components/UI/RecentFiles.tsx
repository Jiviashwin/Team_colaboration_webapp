import React from 'react';
import { FileText, Image, Video, Archive, Download, Eye } from 'lucide-react';

const recentFiles = [
  {
    id: '1',
    name: 'campaign-banner.png',
    type: 'image',
    thumbnail: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&fit=crop',
    uploadedAt: '2 hours ago',
  },
  {
    id: '2',
    name: 'brand-guide.pdf',
    type: 'pdf',
    thumbnail: null,
    uploadedAt: '4 hours ago',
  },
  {
    id: '3',
    name: 'promo-video.mp4',
    type: 'video',
    thumbnail: 'https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&fit=crop',
    uploadedAt: '1 day ago',
  },
  {
    id: '4',
    name: 'assets.zip',
    type: 'archive',
    thumbnail: null,
    uploadedAt: '2 days ago',
  },
];

const getFileIcon = (type: string) => {
  switch (type) {
    case 'image': return Image;
    case 'pdf': return FileText;
    case 'video': return Video;
    case 'archive': return Archive;
    default: return FileText;
  }
};

export default function RecentFiles() {
  return (
    <div className="bg-dark-800 rounded-xl p-6 shadow-sm border border-dark-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-dark-100">Recent Files</h3>
        <button className="text-sm text-neon-400 hover:text-neon-300 font-medium">
          View All
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {recentFiles.map((file) => {
          const IconComponent = getFileIcon(file.type);
          
          return (
            <div
              key={file.id}
              className="group relative bg-dark-900 rounded-lg p-3 hover:bg-dark-700 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="aspect-video bg-dark-800 rounded-lg overflow-hidden mb-3 relative">
                {file.thumbnail ? (
                  <img 
                    src={file.thumbnail} 
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-dark-400" />
                  </div>
                )}
                
                {/* Hover Actions */}
                <div className="absolute inset-0 bg-dark-900/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                  <button className="p-2 bg-neon-600 text-white rounded-lg hover:bg-neon-500 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-accent-600 text-white rounded-lg hover:bg-accent-500 transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-dark-100 truncate mb-1">{file.name}</h4>
                <p className="text-xs text-dark-400">{file.uploadedAt}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}