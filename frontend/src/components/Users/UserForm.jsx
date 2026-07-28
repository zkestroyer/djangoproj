import React, { useState, useEffect } from 'react';
import Button from '../Common/Button';
import './UserForm.css';

const UserForm = ({ onSubmit, onCancel, initialData }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'developer'
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.first_name || '',
        lastName: initialData.last_name || '',
        email: initialData.email || '',
        password: '',
        role: initialData.role || 'developer'
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      role: formData.role,
      ...(formData.password && { password: formData.password }) // only send password if provided
    });
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>First Name *</label>
          <input 
            type="text" 
            name="firstName" 
            value={formData.firstName} 
            onChange={handleChange} 
            required 
            placeholder="e.g. John" 
          />
        </div>
        <div className="form-group">
          <label>Last Name *</label>
          <input 
            type="text" 
            name="lastName" 
            value={formData.lastName} 
            onChange={handleChange} 
            required 
            placeholder="e.g. Doe" 
          />
        </div>
      </div>
      
      <div className="form-group">
        <label>Email Address *</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          required 
          disabled={!!initialData} // Usually can't change email easily
          placeholder="e.g. john@example.com" 
        />
      </div>

      {!initialData && (
        <div className="form-group">
          <label>Password *</label>
          <input 
            type="password" 
            name="password" 
            value={formData.password} 
            onChange={handleChange} 
            required 
            placeholder="Temporary password" 
          />
        </div>
      )}

      <div className="form-group">
        <label>Role</label>
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="super_admin">Super Admin</option>
          <option value="project_manager">Project Manager</option>
          <option value="team_lead">Team Lead</option>
          <option value="developer">Developer</option>
          <option value="client">Client</option>
        </select>
      </div>

      <div className="form-actions">
        <Button variant="ghost" onClick={onCancel} type="button">Cancel</Button>
        <Button variant="primary" type="submit">{initialData ? 'Update User' : 'Create User'}</Button>
      </div>
    </form>
  );
};

export default UserForm;
