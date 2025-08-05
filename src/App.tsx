import React, { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import { taskService, Task } from './services/taskService';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import './App.css';

function App() {
  const { currentUser, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [showSignup, setShowSignup] = useState(false);
  const [loading, setLoading] = useState(false);

  // Subscribe to real-time task updates
  useEffect(() => {
    if (currentUser) {
      const unsubscribe = taskService.subscribeToTasks((tasks) => {
        setTasks(tasks);
      });

      return () => unsubscribe();
    }
  }, [currentUser]);

  const addTask = async () => {
    if (inputValue.trim() && currentUser) {
      setLoading(true);
      try {
        await taskService.addTask({
          text: inputValue.trim(),
          completed: false,
          createdBy: currentUser.uid,
          createdByEmail: currentUser.email || 'Unknown'
        });
        setInputValue('');
      } catch (error) {
        console.error('Error adding task:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleTask = async (taskId: string, completed: boolean) => {
    try {
      await taskService.toggleTask(taskId, completed);
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      await taskService.deleteTask(taskId);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const clearAllTasks = async () => {
    if (window.confirm('Are you sure you want to clear all tasks?')) {
      try {
        const deletePromises = tasks.map(task => taskService.deleteTask(task.id!));
        await Promise.all(deletePromises);
      } catch (error) {
        console.error('Error clearing tasks:', error);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  // Show authentication screens if not logged in
  if (!currentUser) {
    return showSignup ? (
      <Signup onSwitchToLogin={() => setShowSignup(false)} />
    ) : (
      <Login onSwitchToSignup={() => setShowSignup(true)} />
    );
  }

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <div className="header-top">
            <h1>✨ Family Task Manager</h1>
            <div className="user-info">
              <span className="user-email">{currentUser.email}</span>
              <button onClick={handleLogout} className="logout-button">
                Logout
              </button>
            </div>
          </div>
          <p>Organize your family's day together</p>
        </header>
        
        <div className="input-section">
          <input
            type="text"
            value={inputValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            className="task-input"
            disabled={loading}
          />
          <button onClick={addTask} className="add-button" disabled={loading}>
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </div>

        <div className="tasks-section">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Add one to get started!</p>
            </div>
          ) : (
            <div className="tasks-list">
              {tasks.map((task: Task) => (
                <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id!, !task.completed)}
                    className="task-checkbox"
                  />
                  <div className="task-content">
                    <span className="task-text">{task.text}</span>
                    <span className="task-creator">by {task.createdByEmail}</span>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id!)}
                    className="delete-button"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {tasks.length > 0 && (
          <div className="stats">
            <p>
              {tasks.filter(task => task.completed).length} of {tasks.length} tasks completed
            </p>
            <button onClick={clearAllTasks} className="clear-button">
              Clear All Tasks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App; 