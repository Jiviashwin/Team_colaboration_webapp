import React from 'react';
import { Calendar, Users } from 'lucide-react';
import { format } from 'date-fns';

interface Project {
  id: string;
  name: string;
  progress: number;
  members: Array<{
    id: string;
    name: string;
    avatar: string;
  }>;
  deadline: string;
  status: 'Active' | 'Completed' | 'On Hold';
  description: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const statusColors = {
    Active: 'bg-neon-900/50 text-neon-400 border border-neon-500/30',
    Completed: 'bg-accent-900/50 text-accent-400 border border-accent-500/30',
    'On Hold': 'bg-orange-900/50 text-orange-400 border border-orange-500/30',
  };

  const progressColor = project.progress >= 75 ? 'bg-neon-500' : 
                       project.progress >= 50 ? 'bg-orange-500' : 'bg-red-500';

  return (
    <div className="bg-dark-800 rounded-xl p-6 shadow-sm border border-dark-700 hover:shadow-lg hover:shadow-neon-500/10 transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-dark-100 mb-2">{project.name}</h3>
          <p className="text-sm text-dark-400 mb-3">{project.description}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[project.status]}`}>
          {project.status}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-dark-300">Progress</span>
          <span className="text-sm text-dark-400">{project.progress}%</span>
        </div>
        <div className="w-full bg-dark-700 rounded-full h-2">
          <div 
            className={`${progressColor} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Team Members */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Users className="w-4 h-4 text-dark-400 mr-2" />
          <div className="flex -space-x-2">
            {project.members.slice(0, 3).map((member) => (
              <img
                key={member.id}
                src={member.avatar}
                alt={member.name}
                className="w-8 h-8 rounded-full border-2 border-dark-800"
                title={member.name}
              />
            ))}
            {project.members.length > 3 && (
              <div className="w-8 h-8 rounded-full bg-dark-600 border-2 border-dark-800 flex items-center justify-center">
                <span className="text-xs font-medium text-dark-300">
                  +{project.members.length - 3}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center text-sm text-dark-400">
          <Calendar className="w-4 h-4 mr-1 text-dark-400" />
          {format(new Date(project.deadline), 'MMM dd')}
        </div>
      </div>
    </div>
  );
}