import React from 'react';
import { Trash2, Edit2, CheckCircle, Clock, PlayCircle, Calendar } from 'lucide-react';

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'COMPLETED':
        return <span className="badge completed">Completed</span>;
      case 'IN_PROGRESS':
        return <span className="badge in-progress">In Progress</span>;
      default:
        return <span className="badge pending">Pending</span>;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'COMPLETED': return <CheckCircle size={20} className="text-success" color="#10b981" />;
      case 'IN_PROGRESS': return <PlayCircle size={20} className="text-accent" color="#3b82f6" />;
      default: return <Clock size={20} className="text-warning" color="#f59e0b" />;
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleStatusToggle = () => {
    const nextStatus = task.status === 'PENDING' ? 'IN_PROGRESS' : task.status === 'IN_PROGRESS' ? 'COMPLETED' : 'PENDING';
    onStatusChange(task.id, nextStatus);
  };

  return (
    <div className={`task-item ${task.status === 'COMPLETED' ? 'opacity-70' : ''}`}>
      <div className="task-content">
        <div className="flex-between mb-4">
          <h3 className="task-title">
            {getStatusIcon(task.status)}
            {task.title}
          </h3>
          {getStatusBadge(task.status)}
        </div>
        <p className="task-desc">{task.description}</p>
        <div className="task-meta">
          <span className="gap-2"><Calendar size={14} /> {formatDate(task.created_at)}</span>
        </div>
      </div>
      
      <div className="task-actions">
        <button 
          className="icon-btn" 
          onClick={handleStatusToggle} 
          title="Toggle Status"
        >
          <CheckCircle size={18} />
        </button>
        <button 
          className="icon-btn" 
          onClick={() => onEdit(task)}
          title="Edit Task"
        >
          <Edit2 size={18} />
        </button>
        <button 
          className="icon-btn danger" 
          onClick={() => onDelete(task.id)}
          title="Delete Task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
