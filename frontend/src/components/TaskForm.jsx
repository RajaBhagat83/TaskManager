import { useState, useEffect } from 'react';
import { PlusCircle, Save, X } from 'lucide-react';

const TaskForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'PENDING'
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        status: initialData.status
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!initialData) {
      setFormData({ title: '', description: '', status: 'PENDING' });
    }
  };

  return (
    <form className="glass-panel mb-4" onSubmit={handleSubmit}>
      <h3 className="mb-4">{initialData ? 'Edit Task' : 'Add New Task'}</h3>
      
      <div className="form-group">
        <label>Task Title *</label>
        <input 
          type="text" 
          name="title" 
          value={formData.title} 
          onChange={handleChange} 
          placeholder="What needs to be done?" 
          required 
        />
      </div>
      
      <div className="form-group">
        <label>Description</label>
        <textarea 
          name="description" 
          value={formData.description} 
          onChange={handleChange} 
          placeholder="Add some details..." 
          rows="3"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
        
        <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
          <button type="submit" style={{ flex: 1 }}>
            {initialData ? <><Save size={18} /> Save Changes</> : <><PlusCircle size={18} /> Add Task</>}
          </button>
          {initialData && (
            <button type="button" className="icon-btn" onClick={onCancel} title="Cancel">
              <X size={18} />
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

export default TaskForm;
