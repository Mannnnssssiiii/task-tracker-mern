import { useState, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import { TaskProvider, useTasks } from './context/TaskContext';
import Sidebar from './components/Sidebar';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';

const STATUS_LABELS = {
  all: 'All Tasks',
  todo: 'To Do',
  'in-progress': 'In Progress',
  completed: 'Completed'
};

const LoadingGrid = () => (
  <div className="loading-grid">
    {[1,2,3,4,5,6].map(i => (
      <div key={i} className="skeleton-card">
        <div className="skeleton" style={{ height: 20, width: '70%', marginBottom: 12 }} />
        <div className="skeleton" style={{ height: 14, width: '100%', marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 14, width: '60%', marginBottom: 20 }} />
        <div style={{ display: 'flex', gap: 8 }}>
          <div className="skeleton" style={{ height: 24, width: 80, borderRadius: 20 }} />
          <div className="skeleton" style={{ height: 24, width: 60, borderRadius: 20 }} />
        </div>
      </div>
    ))}
  </div>
);

const EmptyState = ({ hasFilters }) => (
  <div className="empty-state">
    <div style={{ fontSize: 64 }}>{hasFilters ? '🔍' : '📋'}</div>
    <h3>{hasFilters ? 'No tasks match your filters' : 'No tasks yet'}</h3>
    <p>{hasFilters ? 'Try adjusting the filters above' : 'Create your first task to get started!'}</p>
  </div>
);

const TaskDashboard = () => {
  const { tasks, loading, filters, updateFilters, stats, deleteCompleted } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [search, setSearch] = useState('');

  const handleSearch = useCallback((e) => {
    const val = e.target.value;
    setSearch(val);
    updateFilters({ search: val });
  }, [updateFilters]);

  const handleEdit = (task) => { setEditTask(task); setShowForm(true); };
  const handleCloseForm = () => { setShowForm(false); setEditTask(null); };
  const hasActiveFilters = filters.priority !== 'all' || filters.status !== 'all' || filters.search;

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <div className="top-bar">
          <h2>{STATUS_LABELS[filters.status] || 'All Tasks'}</h2>
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={handleSearch}
            />
          </div>
          <button className="btn btn-primary" onClick={() => { setEditTask(null); setShowForm(true); }}>
            ➕ New Task
          </button>
        </div>

        <div className="filters-bar">
          <div className="filter-group">
            <label>Priority</label>
            <select value={filters.priority} onChange={e => updateFilters({ priority: e.target.value })}>
              <option value="all">All</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
          <div className="filter-divider" />
          <div className="filter-group">
            <label>Sort by</label>
            <select value={filters.sort} onChange={e => updateFilters({ sort: e.target.value })}>
              <option value="createdAt">Date Created</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="title">Title</option>
            </select>
          </div>
          <div className="filter-group">
            <select value={filters.order} onChange={e => updateFilters({ order: e.target.value })}>
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </div>
          <div className="filter-divider" />
          {stats.completed > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={deleteCompleted}>
              🗑️ Clear Completed ({stats.completed})
            </button>
          )}
        </div>

        {loading ? <LoadingGrid /> : tasks.length === 0 ? (
          <EmptyState hasFilters={hasActiveFilters} />
        ) : (
          <div className="tasks-grid">
            {tasks.map(task => (
              <TaskCard key={task._id} task={task} onEdit={handleEdit} />
            ))}
          </div>
        )}
      </main>
      {showForm && <TaskForm task={editTask} onClose={handleCloseForm} />}
    </div>
  );
};

function App() {
  return (
    <TaskProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { borderRadius: '10px', fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }
        }}
      />
      <TaskDashboard />
    </TaskProvider>
  );
}

export default App;
