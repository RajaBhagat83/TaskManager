import React, { useState, useEffect } from 'react';
import apiClient from './api/client';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Auth from './components/Auth';
import { CheckSquare, LogOut } from 'lucide-react';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('tasks/');
      setTasks(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      if (err.response && err.response.status === 401) {
        handleLogout();
      } else {
        setError('Failed to load tasks. Please ensure the backend server is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (token) {
        await apiClient.post('logout/');
      }
    } catch (err) {
      console.error('Error during logout:', err);
    } finally {
      localStorage.removeItem('token');
      setToken(null);
      setTasks([]);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const response = await apiClient.post('tasks/', taskData);
      setTasks([response.data, ...tasks]);
    } catch (err) {
      console.error('Error adding task:', err);
      if (err.response && err.response.status === 401) handleLogout();
      else alert('Failed to add task.');
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const response = await apiClient.put(`tasks/${editingTask.id}/`, taskData);
      setTasks(tasks.map(t => (t.id === editingTask.id ? response.data : t)));
      setEditingTask(null);
    } catch (err) {
      console.error('Error updating task:', err);
      if (err.response && err.response.status === 401) handleLogout();
      else alert('Failed to update task.');
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await apiClient.delete(`tasks/${id}/`);
        setTasks(tasks.filter(t => t.id !== id));
      } catch (err) {
        console.error('Error deleting task:', err);
        if (err.response && err.response.status === 401) handleLogout();
        else alert('Failed to delete task.');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const taskToUpdate = tasks.find(t => t.id === id);
      const response = await apiClient.patch(`tasks/${id}/`, { status: newStatus });
      setTasks(tasks.map(t => (t.id === id ? response.data : t)));
    } catch (err) {
      console.error('Error updating status:', err);
      if (err.response && err.response.status === 401) handleLogout();
      else alert('Failed to update status.');
    }
  };

  if (!token) {
    return (
      <>
        <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
            <CheckSquare size={36} color="#3b82f6" />
            Task Master
          </h1>
          <p className="subtitle">Manage your daily tasks efficiently</p>
        </header>
        <Auth setToken={setToken} />
      </>
    );
  }

  return (
    <>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ textAlign: 'center', flex: 1 }}>
          <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
            <CheckSquare size={36} color="#3b82f6" />
            Task Master
          </h1>
          <p className="subtitle">Manage your daily tasks efficiently</p>
        </div>
        <button 
          onClick={handleLogout}
          className="btn" 
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'transparent', color: 'var(--danger)', border: '1px solid var(--danger)' }}
        >
          <LogOut size={18} /> Logout
        </button>
      </header>

      <main>
        {error && (
          <div className="glass-panel" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: 'var(--danger)', marginBottom: '1rem' }}>
            <p style={{ color: 'var(--danger)' }}>{error}</p>
          </div>
        )}

        <TaskForm 
          onSubmit={editingTask ? handleUpdateTask : handleAddTask} 
          initialData={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        {loading ? (
          <div className="text-center" style={{ padding: '2rem' }}>Loading tasks...</div>
        ) : (
          <TaskList 
            tasks={tasks} 
            onEdit={setEditingTask} 
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
          />
        )}
      </main>
    </>
  );
}

export default App;

