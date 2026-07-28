import React, { useState } from 'react';
import Button from '../Common/Button';
import './CompanyForm.css';

const CompanyForm = ({ onSubmit, onCancel, initialData }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    website: initialData?.website || ''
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
    <form onSubmit={handleSubmit} className="company-form">
      <div className="form-group">
        <label>Space / Company Name *</label>
        <input 
          type="text" 
          name="name"
          value={formData.name} 
          onChange={handleChange} 
          placeholder="e.g. Acme Corp" 
          required 
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea 
          name="description"
          value={formData.description} 
          onChange={handleChange} 
          placeholder="What is this space for?" 
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Website</label>
        <input 
          type="url" 
          name="website"
          value={formData.website} 
          onChange={handleChange} 
          placeholder="https://example.com" 
        />
      </div>

      <div className="form-actions">
        <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">Create Space</Button>
      </div>
    </form>
  );
};

export default CompanyForm;
