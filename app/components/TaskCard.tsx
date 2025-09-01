"use client";

import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  variant?: 'compact' | 'detailed';
  onApply?: (taskId: string) => void;
}

export function TaskCard({ task, variant = 'compact', onApply }: TaskCardProps) {
  const timeAgo = new Date(task.timestampCreated).toLocaleDateString();
  
  return (
    <div className="task-card animate-fade-in">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-text mb-1">{task.title}</h3>
          <p className="text-sm text-muted mb-2">{task.location} • {timeAgo}</p>
        </div>
        <div className="text-right">
          <span className="text-lg font-bold text-primary">{task.compensation}</span>
          <div className={`inline-block px-2 py-1 rounded-sm text-xs font-medium ml-2 ${
            task.status === 'Open' ? 'bg-accent/20 text-accent' : 'bg-gray-200 text-gray-600'
          }`}>
            {task.status}
          </div>
        </div>
      </div>
      
      {variant === 'detailed' && (
        <p className="text-text mb-4 leading-relaxed">{task.description}</p>
      )}
      
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
            {task.poster?.displayName?.charAt(0) || 'U'}
          </div>
          <span className="text-sm text-muted">{task.poster?.displayName || 'Anonymous'}</span>
        </div>
        
        {task.status === 'Open' && onApply && (
          <button 
            onClick={() => onApply(task.taskId)}
            className="btn-primary text-sm px-4 py-2"
          >
            Apply
          </button>
        )}
      </div>
    </div>
  );
}
