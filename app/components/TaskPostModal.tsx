"use client";

import { useState } from 'react';
import { ActionButton } from './ActionButton';

interface TaskPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: any) => void;
}

export function TaskPostModal({ isOpen, onClose, onSubmit }: TaskPostModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    compensation: '',
    location: '',
    category: 'other'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      title: '',
      description: '',
      compensation: '',
      location: '',
      category: 'other'
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md animate-slide-up">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-text">Post a Task</h2>
          <button 
            onClick={onClose}
            className="text-muted hover:text-text text-2xl"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Title</label>
            <input
              type="text"
              className="input-field w-full"
              placeholder="What needs to be done?"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text mb-2">Description</label>
            <textarea
              className="input-field w-full h-24 resize-none"
              placeholder="Provide more details..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">Compensation</label>
              <input
                type="text"
                className="input-field w-full"
                placeholder="$50"
                value={formData.compensation}
                onChange={(e) => setFormData({...formData, compensation: e.target.value})}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text mb-2">Location</label>
              <input
                type="text"
                className="input-field w-full"
                placeholder="Downtown"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <ActionButton variant="secondary" onClick={onClose}>
              Cancel
            </ActionButton>
            <ActionButton type="submit">
              Post Task
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
}
