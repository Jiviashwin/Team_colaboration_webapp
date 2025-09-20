import React from 'react';
import { Calendar, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

interface Task {
  id: string;
  title: string;
  assignee: {
    id: string;
    name: string;
    avatar: string;
  };
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Review' | 'Done';
}

interface TaskCardProps {
  task: Task;
  onDragStart: (taskId: string) => void;
}

export default function TaskCard({ task, onDragStart }: TaskCardProps) {
  const priorityColors = {
    High: 'bg-red-100 text-red-800 border-red-200',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Low: 'bg-green-100 text-green-800 border-green-200',
  };

  return (
    <div
      draggable
      onDragStart={() => onDragStart(task.id)}
      className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 cursor-grab hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-sm font-medium text-gray-900 leading-tight">{task.title}</h4>
        {task.priority === 'High' && (
          <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 ml-2" />
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <img
            src={task.assignee.avatar}
            alt={task.assignee.name}
            className="w-6 h-6 rounded-full mr-2"
          />
          <span className="text-xs text-gray-600">{task.assignee.name}</span>
        </div>
        
        <span className={`px-2 py-1 rounded text-xs font-medium border ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <div className="flex items-center mt-3 text-xs text-gray-500">
        <Calendar className="w-3 h-3 mr-1" />
        {format(new Date(task.dueDate), 'MMM dd')}
      </div>
    </div>
  );
}