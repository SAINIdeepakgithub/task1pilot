// frontend/src/context/TaskContext.js
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

const TaskContext = createContext();

const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  const fetchTasks = useCallback(async (filters = {}) => {
    if (!token) return;
    setLoading(true);
    try {
      // Use 'params' to send filters as a query string
      const { data } = await axios.get('/tasks', { params: filters });
      setTasks(data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (taskData) => {
    try {
      const { data } = await axios.post('/tasks', taskData);
      setTasks(prevTasks => [...prevTasks, data]);
    } catch (error) {
      console.error('Failed to create task:', error);
      throw error;
    }
  };

  const updateTask = async (id, updatedData) => {
    try {
      // Optimistic UI update
      setTasks(prevTasks => {
        const updatedTasks = prevTasks.map(task => {
          // Handle both string and ObjectId comparisons
          const taskId = task._id?.toString();
          const updateId = id?.toString();
          return taskId === updateId ? { ...task, ...updatedData } : task;
        });
        return updatedTasks;
      });
      // API call
      const response = await axios.put(`/tasks/${id}`, updatedData);
    } catch (error) {
      console.error('Failed to update task:', error);
      // Re-fetch to revert optimistic update on error
      const { data } = await axios.get('/tasks');
      setTasks(data);
      throw error;
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`/tasks/${id}`);
      setTasks(prevTasks => {
        const updateId = id?.toString();
        return prevTasks.filter(task => task._id?.toString() !== updateId);
      });
    } catch (error) {
      console.error('Failed to delete task:', error);
      throw error;
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, setTasks, loading, createTask, updateTask, deleteTask, fetchTasks }}>
      {children}
    </TaskContext.Provider>
  );
};

export { TaskContext, TaskProvider };
