import React, { useState, useEffect } from 'react';
import Button from '../Common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { getUsers } from '../../api/users';
import './TeamForm.css';

const TeamForm = ({ onSubmit, onCancel, initialData }) => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    manager_id: ''
  });

  useEffect(() => {
    fetchUsers();
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        manager_id: initialData.manager ? initialData.manager.id : ''
      });
    }
  }, [initialData]);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data.results || res.data);
    } catch (err) {
      console.error('Failed to fetch users for manager dropdown');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      description: formData.description,
      manager_id: formData.manager_id || null,
      company: user?.company?.id || 1 // Fallback to 1 if company missing to avoid 400 for now
    };
    onSubmit(payload);
  };

  return (
    <form className="team-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Team Name *</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
          placeholder="e.g. Engineering Team" 
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea 
          name="description" 
          value={formData.description} 
          onChange={handleChange} 
          rows="3"
          placeholder="Describe the team's purpose..." 
        />
      </div>

      <div className="form-group">
        <label>Manager</label>
        <select name="manager_id" value={formData.manager_id} onChange={handleChange}>
          <option value="">No Manager (Unassigned)</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>
              {u.first_name} {u.last_name} ({u.email})
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <Button variant="ghost" onClick={onCancel} type="button">Cancel</Button>
        <Button variant="primary" type="submit">{initialData ? 'Update Team' : 'Create Team'}</Button>
      </div>
    </form>
  );
};

export default TeamForm;
