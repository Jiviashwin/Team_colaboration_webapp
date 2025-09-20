import React, { useState } from 'react';
import { Plus, Grid3X3, List, Filter } from 'lucide-react';
import { useStore } from '../store/useStore.ts';
import ProjectCard from '../components/UI/ProjectCard.tsx';

export default function Projects() {
  const { projects } = useStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed' | 'on-hold'>('all');

  const filteredProjects = projects.filter(project => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'active') return project.status === 'Active';
    if (filterStatus === 'completed') return project.status === 'Completed';
    if (filterStatus === 'on-hold') return project.status === 'On Hold';
    return true;
  });

  return (
    <div className="p-6 bg-dark-950 min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-100 mb-2">Projects</h1>
          <p className="text-dark-400">Manage your marketing campaigns and projects</p>
        </div>
        <button className="bg-gradient-to-r from-neon-600 to-accent-500 text-white px-4 py-2 rounded-lg flex items-center hover:shadow-lg hover:shadow-neon-500/50 transition-all duration-200">
          <Plus className="w-5 h-5 mr-2" />
          Create New Project
        </button>
      </div>

      {/* Filters and View Toggle */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <Filter className="w-5 h-5 text-dark-400 mr-2" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="bg-dark-800 border border-dark-600 text-dark-100 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-neon-500 focus:border-neon-500"
            >
              <option value="all">All Projects</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="on-hold">On Hold</option>
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-dark-800 p-1 rounded-lg border border-dark-700">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid' ? 'bg-neon-600 text-white shadow-sm' : 'text-dark-400 hover:text-neon-400'
            }`}
          >
            <Grid3X3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list' ? 'bg-neon-600 text-white shadow-sm' : 'text-dark-400 hover:text-neon-400'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Projects Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="bg-dark-800 rounded-xl shadow-sm border border-dark-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-900 border-b border-dark-700">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-dark-100">Project</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-dark-100">Progress</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-dark-100">Team</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-dark-100">Deadline</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-dark-100">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-dark-700 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <h3 className="text-sm font-medium text-dark-100">{project.name}</h3>
                        <p className="text-sm text-dark-400">{project.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-32">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-dark-300">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-dark-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-neon-600 to-accent-500 h-2 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex -space-x-2">
                        {project.members.slice(0, 3).map((member) => (
                          <img
                            key={member.id}
                            src={member.avatar}
                            alt={member.name}
                            className="w-8 h-8 rounded-full border-2 border-dark-800"
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-dark-300">
                      {new Date(project.deadline).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'Active' ? 'bg-neon-900/50 text-neon-400 border border-neon-500/30' :
                        project.status === 'Completed' ? 'bg-accent-900/50 text-accent-400 border border-accent-500/30' :
                        'bg-orange-900/50 text-orange-400 border border-orange-500/30'
                      }`}>
                        {project.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Grid3X3 className="w-12 h-12 text-dark-400" />
          </div>
          <h3 className="text-lg font-medium text-dark-100 mb-2">No projects found</h3>
          <p className="text-dark-400 mb-6">Get started by creating your first project.</p>
          <button className="bg-gradient-to-r from-neon-600 to-accent-500 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-neon-500/50 transition-all duration-200">
            Create New Project
          </button>
        </div>
      )}
    </div>
  );
}