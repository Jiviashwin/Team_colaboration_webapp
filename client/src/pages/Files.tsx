import React, { useState } from 'react';
import { Upload, Search, Filter, Grid3X3, List, Download, Eye, Trash2, FolderOpen } from 'lucide-react';

const mockFiles = [
  {
    id: '1',
    name: 'summer-campaign-banner.png',
    type: 'image',
    size: '2.4 MB',
    uploadedBy: 'Sarah Johnson',
    uploadedAt: '2024-01-15T10:30:00Z',
    thumbnail: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
  },
  {
    id: '2',
    name: 'brand-guidelines.pdf',
    type: 'pdf',
    size: '8.7 MB',
    uploadedBy: 'Mike Chen',
    uploadedAt: '2024-01-14T15:20:00Z',
    thumbnail: null,
  },
  {
    id: '3',
    name: 'product-photos.zip',
    type: 'archive',
    size: '156 MB',
    uploadedBy: 'Emma Rodriguez',
    uploadedAt: '2024-01-13T09:45:00Z',
    thumbnail: null,
  },
  {
    id: '4',
    name: 'campaign-video.mp4',
    type: 'video',
    size: '89.2 MB',
    uploadedBy: 'Alex Thompson',
    uploadedAt: '2024-01-12T14:10:00Z',
    thumbnail: 'https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
  },
];

export default function Files() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredFiles = mockFiles.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || file.type === filter;
    return matchesSearch && matchesFilter;
  });

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return '🖼️';
      case 'pdf': return '📄';
      case 'video': return '🎥';
      case 'archive': return '📦';
      default: return '📄';
    }
  };

  const formatFileSize = (size: string) => size;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Files</h1>
          <p className="text-gray-600">Manage your project files and assets</p>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-teal-500 text-white px-4 py-2 rounded-lg flex items-center hover:shadow-lg transition-all duration-200">
          <Upload className="w-5 h-5 mr-2" />
          Upload Files
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4 flex-1 max-w-2xl">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="all">All Types</option>
            <option value="image">Images</option>
            <option value="pdf">PDFs</option>
            <option value="video">Videos</option>
            <option value="archive">Archives</option>
          </select>
        </div>

        <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Grid3X3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Files Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredFiles.map((file) => (
            <div key={file.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-video bg-gray-100 rounded-t-xl overflow-hidden">
                {file.thumbnail ? (
                  <img 
                    src={file.thumbnail} 
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-4xl">{getFileIcon(file.type)}</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-900 truncate mb-2">{file.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{formatFileSize(file.size)}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {formatDate(file.uploadedAt)}
                  </span>
                  <div className="flex items-center space-x-1">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Download className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Name</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Type</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Size</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Uploaded By</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Date</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredFiles.map((file) => (
                  <tr key={file.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{getFileIcon(file.type)}</span>
                        <span className="text-sm font-medium text-gray-900">{file.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 capitalize">{file.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{formatFileSize(file.size)}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{file.uploadedBy}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{formatDate(file.uploadedAt)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Download className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredFiles.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FolderOpen className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No files found</h3>
          <p className="text-gray-600 mb-6">Upload your first file to get started.</p>
          <button className="bg-gradient-to-r from-purple-600 to-teal-500 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-200">
            Upload Files
          </button>
        </div>
      )}
    </div>
  );
}