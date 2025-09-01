"use client";

import { TaskCategory } from '../types';

interface FilterBarProps {
  selectedCategory: TaskCategory | 'all';
  onCategoryChange: (category: TaskCategory | 'all') => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const categories = [
  { value: 'all', label: 'All' },
  { value: 'household', label: 'Household' },
  { value: 'errands', label: 'Errands' },
  { value: 'tech', label: 'Tech' },
  { value: 'creative', label: 'Creative' },
  { value: 'tutoring', label: 'Tutoring' },
  { value: 'other', label: 'Other' },
];

export function FilterBar({ selectedCategory, onCategoryChange, searchTerm, onSearchChange }: FilterBarProps) {
  return (
    <div className="space-y-4">
      <div>
        <input
          type="text"
          className="input-field w-full"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => onCategoryChange(category.value as TaskCategory | 'all')}
            className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              selectedCategory === category.value
                ? 'bg-primary text-white'
                : 'bg-surface text-text hover:bg-surface/80 border border-gray-200'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
}
