import React, { useState } from 'react';
import Button from '../Common/Button';
import './TaskForm.css';

const TaskForm = ({ initialData, onSubmit, onCancel, projects = [], users = [] }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    projectId: initialData?.projectId || '',
    assigneeId: initialData?.assigneeId || '',
    priority: initialData?.priority || 'medium',
    status: initialData?.status || 'pending',
    dueDate: initialData?.dueDate || '',
    estimatedHours: initialData?.estimatedHours || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Task Title *</label>
        <input 
          type="text" 
          name="title" 
          value={formData.title} 
          onChange={handleChange} 
          required 
          placeholder="e.g. Implement user authentication"
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea 
          name="description" 
          value={formData.description} 
          onChange={handleChange} 
          rows={4}
          placeholder="Detailed description of the task..."
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Project *</label>
          <select name="projectId" value={formData.projectId} onChange={handleChange} required>
            <option value="">Select Project</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Assignee</label>
          <select name="assigneeId" value={formData.assigneeId} onChange={handleChange}>
            <option value="">Unassigned</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.firstName} {u.lastName}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Priority</label>
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="testing">Testing</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Due Date</label>
          <input 
            type="date" 
            name="dueDate" 
            value={formData.dueDate} 
            onChange={handleChange} 
          />
        </div>
        <div className="form-group">
          <label>Estimated Hours</label>
          <input 
            type="number" 
            name="estimatedHours" 
            value={formData.estimatedHours} 
            onChange={handleChange} 
            min="0"
            step="0.5"
          />
        </div>
      </div>

      <div className="form-actions">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">Save Task</Button>
      </div>
    </form>
  );
};

export default TaskForm;
