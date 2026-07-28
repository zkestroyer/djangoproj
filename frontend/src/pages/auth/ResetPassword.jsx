import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Common/Button';
import { resetPassword } from '../../api/auth';
import toast from 'react-hot-toast';
import '../auth/Login.css';

const ResetPassword = () => {
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    
    const params = new URLSearchParams(window.location.search);
    const uid = params.get('uid');
    const token = params.get('token');
    
    if (!uid || !token) {
      return toast.error('Invalid password reset link');
    }
    
    setLoading(true);
    try {
      await resetPassword({
        uid,
        token,
        password: formData.password
      });
      toast.success('Password reset successfully');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout" style={{ background: 'var(--bg-primary)' }}>
      <div className="auth-form-container" style={{ margin: '0 auto' }}>
        <div className="auth-form-box glass">
          <h2 className="auth-title">New Password</h2>
          <p className="auth-subtitle">Enter your new password below.</p>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-input-group">
              <label>New Password</label>
              <input 
                type="password" 
                value={formData.password} 
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
                required 
              />
            </div>
            <div className="auth-input-group">
              <label>Confirm Password</label>
              <input 
                type="password" 
                value={formData.confirmPassword} 
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
                required 
              />
            </div>
            <Button type="submit" variant="primary" size="lg" loading={loading} className="auth-submit-btn">
              Reset Password
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
