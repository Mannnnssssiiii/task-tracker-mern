import { useTasks } from '../context/TaskContext';
import ProgressRing from './ProgressRing';

const navItems = [
  { key: 'all', label: 'All Tasks', icon: '📋' },
  { key: 'todo', label: 'To Do', icon: '⭕' },
  { key: 'in-progress', label: 'In Progress', icon: '🔵' },
  { key: 'completed', label: 'Completed', icon: '✅' },
];

const Sidebar = () => {
  const { stats, totalTasks, completionPct, filters, updateFilters } = useTasks();

  const getCounts = (key) => {
    if (key === 'all') return totalTasks;
    return stats[key] || 0;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>Task<span>Tracker</span></h1>
        <p>// productivity hub</p>
      </div>

      <div className="sidebar-progress">
        <ProgressRing percentage={completionPct} size={100} strokeWidth={8} />
        <div className="progress-stats">
          <div className="progress-stat">
            <span className="num">{stats.todo || 0}</span>
            <span className="lbl">Todo</span>
          </div>
          <div className="progress-stat">
            <span className="num">{stats['in-progress'] || 0}</span>
            <span className="lbl">Active</span>
          </div>
          <div className="progress-stat">
            <span className="num">{stats.completed || 0}</span>
            <span className="lbl">Done</span>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="sidebar-nav-label">Filter by Status</span>
        {navItems.map(item => (
          <button
            key={item.key}
            className={`nav-item ${filters.status === item.key ? 'active' : ''}`}
            onClick={() => updateFilters({ status: item.key })}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
            <span className="nav-count">{getCounts(item.key)}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
