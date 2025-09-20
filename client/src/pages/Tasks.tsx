import React, { useState } from 'react';
import { useStore } from '../store/useStore.ts';
import TaskCard from '../components/UI/TaskCard.tsx';

const columns = [
  { id: 'To Do', title: 'To Do', color: 'bg-gray-100' },
  { id: 'In Progress', title: 'In Progress', color: 'bg-blue-100' },
  { id: 'Review', title: 'Review', color: 'bg-yellow-100' },
  { id: 'Done', title: 'Done', color: 'bg-green-100' },
] as const;

export default function Tasks() {
  const { tasks, moveTask } = useStore();
  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newStatus: typeof tasks[0]['status']) => {
    e.preventDefault();
    if (draggedTask) {
      moveTask(draggedTask, newStatus);
      setDraggedTask(null);
    }
  };

  const getTasksByStatus = (status: typeof tasks[0]['status']) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <div className="p-6 h-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Task Board</h1>
        <p className="text-gray-600">Organize and track your team's work</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full">
        {columns.map((column) => (
          <div key={column.id} className="flex flex-col">
            <div className={`${column.color} rounded-lg p-4 mb-4`}>
              <h3 className="text-sm font-semibold text-gray-800 mb-2">{column.title}</h3>
              <span className="text-xs text-gray-600">
                {getTasksByStatus(column.id).length} tasks
              </span>
            </div>
            
            <div
              className="flex-1 space-y-3 min-h-[400px]"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              {getTasksByStatus(column.id).map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDragStart={handleDragStart}
                />
              ))}
              
              {getTasksByStatus(column.id).length === 0 && (
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center text-gray-400">
                  Drop tasks here
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}