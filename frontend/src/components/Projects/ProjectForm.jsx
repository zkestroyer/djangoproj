import React, { useState, useEffect } from 'react';
import Button from '../Common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { getTeams } from '../../api/teams';
import './ProjectForm.css';

const ProjectForm = ({ initialData, onSubmit, onCancel }) => {
  const { user } = useAuth();
  const [teams, setTeams] = useState([]);
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    status: initialData?.status || 'planning',
    priority: initialData?.priority || 'medium',
    startDate: initialData?.startDate || '',
    endDate: initialData?.endDate || '',
    budget: initialData?.budget || '',
    team: initialData?.team?.id || ''
  });

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const res = await getTeams();
      setTeams(res.data.results || res.data);
    } catch (err) {
      console.error('Failed to fetch teams', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      company: user?.company?.id || 1, // Fallback to 1
      team: formData.team || null
    });
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Project Name *</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
          placeholder="e.g. Website Redesign"
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea 
          name="description" 
          value={formData.description} 
          onChange={handleChange} 
          rows={4}
          placeholder="Detailed description of the project..."
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="planning">Planning</option>
            <option value="active">Active</option>
            <option value="on_hold">On Hold</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div className="form-group">
          <label>Priority</label>
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Start Date</label>
          <input 
            type="date" 
            name="startDate" 
            value={formData.startDate} 
            onChange={handleChange} 
          />
        </div>
        <div className="form-group">
          <label>End Date</label>
          <input 
            type="date" 
            name="endDate" 
            value={formData.endDate} 
            onChange={handleChange} 
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Budget</label>
          <input 
            type="number" 
            name="budget" 
            value={formData.budget} 
            onChange={handleChange}
            placeholder="e.g. 50000"
          />
        </div>
        <div className="form-group">
          <label>Team</label>
          <select name="team" value={formData.team} onChange={handleChange}>
            <option value="">No Team</option>
            {teams.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-actions">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">Save Project</Button>
      </div>
    </form>
  );
};

export default ProjectForm;
