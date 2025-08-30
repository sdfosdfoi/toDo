import React from 'react';
import { Check, X } from 'lucide-react';
import { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div className="group flex items-center px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex items-center justify-center w-6 h-6 rounded-full border-2 mr-3 transition-all ${
          todo.completed
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-green-400'
        }`}
        data-testid="toggle-todo"
      >
        {todo.completed && <Check size={16} />}
      </button>
      
      <span
        className={`flex-1 text-lg ${
          todo.completed
            ? 'text-gray-500 line-through'
            : 'text-gray-800'
        } transition-colors`}
      >
        {todo.text}
      </span>
      
      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 ml-2 p-1 text-red-500 hover:text-red-700 transition-all"
        data-testid="delete-todo"
      >
        <X size={20} />
      </button>
    </div>
  );
};