import { useState } from 'react';
import { format, isPast } from 'date-fns';
import { useTasks } from '../context/TaskContext';
import toast from 'react-hot-toast';

const STATUS_CYCLE = {
  'todo': 'in-progress',
  'in-progress': 'completed',
  'completed': 'todo'
};

const STATUS_ICONS = { todo: '⭕', 'in-progress': '🔵', completed: '✅' };
const PRIORITY_ICONS = { low: '🟢', medium: '🟡', high: '🔴' };

const ConfirmDelete = ({ onConfirm, onCancel }) => (
  <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onCancel()}>
    <div className="modal" style={{ maxWidth: 380 }}>
      <div className="modal-header">
        <h3>🗑️ Delete Task</h3>
        <button className="modal-close" onClick={onCancel}>✕</button>
      </div>
      <div className="modal-body">
        <p style={{ fontSize: 14, color: 'var(--navy-600)', lineHeight: 1.6 }}>
          Are you sure you want to delete this task? This action cannot be undone.
        </p>
      </div>
      <div className="modal-footer">
        <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
      </div>
    </div>
  </div>
);

const TaskCard = ({ task, onEdit }) => {
  const { updateStatus, deleteTask } = useTasks();
  const [showDelete, setShowDelete] = useState(false);
  const [cycling, setCycling] = useState(false);

  const handleStatusCycle = async () => {
    if (cycling) return;
    setCycling(true);
    try {
      await updateStatus(task._id, STATUS_CYCLE[task.status]);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCycling(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(task._id);
    } catch (err) {
      toast.error(err.message);
    }
    setShowDelete(false);
  };

  const isOverdue = task.dueDate && task.status !== 'completed' && isPast(new Date(task.dueDate));

  return (
    <>
      <div className={`task-card priority-${task.priority} status-${task.status}`}>
        <div className="task-card-header">
          <button
            className={`task-checkbox ${task.status === 'completed' ? 'checked' : task.status === 'in-progress' ? 'in-progress' : ''}`}
            onClick={handleStatusCycle}
            title={`Click to move to: ${STATUS_CYCLE[task.status]}`}
            disabled={cycling}
            aria-label="Toggle status"
          >
            {task.status === 'completed' && '✓'}
            {task.status === 'in-progress' && '◐'}
          </button>
          <span className={`task-title ${task.status === 'completed' ? 'completed' : ''}`}>
            {task.title}
          </span>
        </div>

        {task.description && (
          <p className="task-description">{task.description}</p>
        )}

        <div className="task-meta">
          <span className={`badge badge-status-${task.status}`}>
            {STATUS_ICONS[task.status]} {task.status.replace('-', ' ')}
          </span>
          <span className={`badge badge-priority-${task.priority}`}>
            {PRIORITY_ICONS[task.priority]} {task.priority}
          </span>
          {task.dueDate && (
            <span className={`task-due ${isOverdue ? 'overdue' : ''}`}>
              📅 {isOverdue ? '⚠ Overdue · ' : ''}{format(new Date(task.dueDate), 'MMM d, yyyy')}
            </span>
          )}
        </div>

        <div className="task-actions">
          <div className="task-actions-left" style={{ fontSize: 11, color: 'var(--slate-400)', fontFamily: 'JetBrains Mono, monospace' }}>
            {new Date(task.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
          </div>
          <button className="icon-btn" onClick={() => onEdit(task)} title="Edit task" aria-label="Edit">
            ✏️
          </button>
          <button className="icon-btn danger" onClick={() => setShowDelete(true)} title="Delete task" aria-label="Delete">
            🗑️
          </button>
        </div>
      </div>

      {showDelete && <ConfirmDelete onConfirm={handleDelete} onCancel={() => setShowDelete(false)} />}
    </>
  );
};

export default TaskCard;
