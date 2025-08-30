import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('Todo App', () => {
  it('renders todo application', () => {
    render(<App />);
    expect(screen.getByText('todos')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Что нужно сделать?')).toBeInTheDocument();
  });

  it('adds a new todo', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    await user.type(input, 'Тестовая задача');
    await user.keyboard('{Enter}');
    
    expect(screen.getByText('Тестовая задача')).toBeInTheDocument();
    expect(screen.getByText('1 задача осталось')).toBeInTheDocument();
  });

  it('toggles todo completion', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Добавляем задачу
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    await user.type(input, 'Тестовая задача');
    await user.keyboard('{Enter}');
    
    // Отмечаем как выполненную
    const toggleButton = screen.getByTestId('toggle-todo');
    await user.click(toggleButton);
    
    expect(screen.getByText('0 задач осталось')).toBeInTheDocument();
  });

  it('filters todos correctly', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Добавляем задачи
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    await user.type(input, 'Активная задача');
    await user.keyboard('{Enter}');
    await user.type(input, 'Выполненная задача');
    await user.keyboard('{Enter}');
    
    // Отмечаем вторую задачу как выполненную
    const toggleButtons = screen.getAllByTestId('toggle-todo');
    await user.click(toggleButtons[1]);
    
    // Фильтр "Активные"
    await user.click(screen.getByTestId('filter-active'));
    expect(screen.getByText('Активная задача')).toBeInTheDocument();
    expect(screen.queryByText('Выполненная задача')).not.toBeInTheDocument();
    
    // Фильтр "Выполненные"
    await user.click(screen.getByTestId('filter-completed'));
    expect(screen.queryByText('Активная задача')).not.toBeInTheDocument();
    expect(screen.getByText('Выполненная задача')).toBeInTheDocument();
  });

  it('clears completed todos', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Добавляем и выполняем задачу
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    await user.type(input, 'Выполненная задача');
    await user.keyboard('{Enter}');
    
    const toggleButton = screen.getByTestId('toggle-todo');
    await user.click(toggleButton);
    
    // Очищаем выполненные
    await user.click(screen.getByTestId('clear-completed'));
    
    expect(screen.queryByText('Выполненная задача')).not.toBeInTheDocument();
    expect(screen.getByText('Задач пока нет')).toBeInTheDocument();
  });

  it('deletes todo', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Добавляем задачу
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    await user.type(input, 'Удаляемая задача');
    await user.keyboard('{Enter}');
    
    // Наводим на задачу и удаляем
    const todoItem = screen.getByText('Удаляемая задача').closest('div');
    fireEvent.mouseEnter(todoItem!);
    
    const deleteButton = screen.getByTestId('delete-todo');
    await user.click(deleteButton);
    
    expect(screen.queryByText('Удаляемая задача')).not.toBeInTheDocument();
  });

  it('shows correct counter for multiple todos', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    
    // Добавляем 3 задачи
    await user.type(input, 'Задача 1');
    await user.keyboard('{Enter}');
    await user.type(input, 'Задача 2');
    await user.keyboard('{Enter}');
    await user.type(input, 'Задача 3');
    await user.keyboard('{Enter}');
    
    expect(screen.getByText('3 задачи осталось')).toBeInTheDocument();
    
    // Выполняем одну задачу
    const toggleButtons = screen.getAllByTestId('toggle-todo');
    await user.click(toggleButtons[0]);
    
    expect(screen.getByText('2 задачи осталось')).toBeInTheDocument();
  });
});