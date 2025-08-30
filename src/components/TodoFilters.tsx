import React from 'react';
import { FilterType } from '../types/todo';

interface TodoFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export const TodoFilters: React.FC<TodoFiltersProps> = ({
  currentFilter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}) => {
  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'Все' },
    { key: 'active', label: 'Активные' },
    { key: 'completed', label: 'Выполненные' },
  ];

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 text-sm">
      <span className="text-gray-600">
        {activeCount} {activeCount === 1 ? 'задача' : activeCount < 5 ? 'задачи' : 'задач'} осталось
      </span>
      
      <div className="flex space-x-1">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`px-3 py-1 rounded transition-colors ${
              currentFilter === key
                ? 'bg-gray-100 text-gray-800'
                : 'text-gray-600 hover:text-gray-800'
            }`}
            data-testid={`filter-${key}`}
          >
            {label}
          </button>
        ))}
      </div>
      
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-gray-600 hover:text-red-600 transition-colors"
          data-testid="clear-completed"
        >
          Очистить выполненные
        </button>
      )}
    </div>
  );
};