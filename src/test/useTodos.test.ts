import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useTodos } from '../hooks/useTodos';

describe('useTodos hook', () => {
  it('adds todo correctly', () => {
    const { result } = renderHook(() => useTodos());
    
    act(() => {
      result.current.addTodo('Тестовая задача');
    });
    
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe('Тестовая задача');
    expect(result.current.todos[0].completed).toBe(false);
    expect(result.current.activeCount).toBe(1);
  });

  it('does not add empty todo', () => {
    const { result } = renderHook(() => useTodos());
    
    act(() => {
      result.current.addTodo('   ');
    });
    
    expect(result.current.todos).toHaveLength(0);
  });

  it('toggles todo completion', () => {
    const { result } = renderHook(() => useTodos());
    
    act(() => {
      result.current.addTodo('Тестовая задача');
    });
    
    const todoId = result.current.todos[0].id;
    
    act(() => {
      result.current.toggleTodo(todoId);
    });
    
    expect(result.current.todos[0].completed).toBe(true);
    expect(result.current.activeCount).toBe(0);
    expect(result.current.completedCount).toBe(1);
  });

  it('filters todos correctly', () => {
    const { result } = renderHook(() => useTodos());
    
    act(() => {
      result.current.addTodo('Активная задача');
      result.current.addTodo('Выполненная задача');
    });
    
    // Выполняем вторую задачу
    const secondTodoId = result.current.todos[1].id;
    act(() => {
      result.current.toggleTodo(secondTodoId);
    });
    
    // Фильтр активных
    act(() => {
      result.current.setFilter('active');
    });
    
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe('Активная задача');
    
    // Фильтр выполненных
    act(() => {
      result.current.setFilter('completed');
    });
    
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe('Выполненная задача');
  });

  it('clears completed todos', () => {
    const { result } = renderHook(() => useTodos());
    
    act(() => {
      result.current.addTodo('Активная задача');
      result.current.addTodo('Выполненная задача');
    });
    
    // Выполняем вторую задачу
    const secondTodoId = result.current.todos[1].id;
    act(() => {
      result.current.toggleTodo(secondTodoId);
    });
    
    act(() => {
      result.current.clearCompleted();
    });
    
    expect(result.current.totalCount).toBe(1);
    expect(result.current.todos[0].text).toBe('Активная задача');
  });

  it('deletes todo', () => {
    const { result } = renderHook(() => useTodos());
    
    act(() => {
      result.current.addTodo('Удаляемая задача');
    });
    
    const todoId = result.current.todos[0].id;
    
    act(() => {
      result.current.deleteTodo(todoId);
    });
    
    expect(result.current.todos).toHaveLength(0);
    expect(result.current.totalCount).toBe(0);
  });
});