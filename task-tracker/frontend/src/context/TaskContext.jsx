import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { taskAPI } from '../utils/api';
import toast from 'react-hot-toast';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ todo: 0, 'in-progress': 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: 'all', priority: 'all', sort: 'createdAt', order: 'desc', search: '' });

  const fetchTasks = useCallback(async (overrideFilters) => {
    try {
      setLoading(true);
      const params = overrideFilters || filters;
      // Don't send 'all' to backend
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([, v]) => v && v !== 'all')
      );
      const res = await taskAPI.getAll(cleanParams);
      setTasks(res.data.data);
      setStats(res.data.stats);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (data) => {
    const res = await taskAPI.create(data);
    toast.success('Task created!');
    await fetchTasks();
    return res.data.data;
  };

  const updateTask = async (id, data) => {
    await taskAPI.update(id, data);
    toast.success('Task updated!');
    await fetchTasks();
  };

  const updateStatus = async (id, status) => {
    await taskAPI.updateStatus(id, status);
    const labels = { 'todo': 'Moved to Todo', 'in-progress': 'Marked In Progress', 'completed': 'Task Completed! 🎉' };
    toast.success(labels[status] || 'Status updated');
    await fetchTasks();
  };

  const deleteTask = async (id) => {
    await taskAPI.delete(id);
    toast.success('Task deleted');
    await fetchTasks();
  };

  const deleteCompleted = async () => {
    await taskAPI.deleteCompleted();
    toast.success('Cleared completed tasks');
    await fetchTasks();
  };

  const updateFilters = (newFilters) => {
    const merged = { ...filters, ...newFilters };
    setFilters(merged);
  };

  const totalTasks = stats.todo + stats['in-progress'] + stats.completed;
  const completionPct = totalTasks > 0 ? Math.round((stats.completed / totalTasks) * 100) : 0;

  return (
    <TaskContext.Provider value={{
      tasks, stats, loading, filters,
      fetchTasks, createTask, updateTask, updateStatus, deleteTask, deleteCompleted,
      updateFilters, totalTasks, completionPct
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
};
