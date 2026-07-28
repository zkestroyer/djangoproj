import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';
import '../auth/Login.css'; // Re-use the new premium styles

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    setLoading(true);
    try {
      await register({
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        password: formData.password
      });
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout fadeIn">
      <div className="auth-container glass">
        <div className="auth-header">
          <div className="auth-logo">
            <span className="logo-icon"></span>
            <h2>SPM</h2>
          </div>
          <h1>Create an Account</h1>
          <p className="auth-subtitle">Join us to manage your projects efficiently</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div style={{ display: 'flex', gap: '16px' }}>
            <div className="auth-input-group" style={{ flex: 1 }}>
              <label>First Name</label>
              <input 
                type="text" 
                name="firstName"
                value={formData.firstName} 
                onChange={handleChange} 
                required 
                placeholder="John"
              />
            </div>
            <div className="auth-input-group" style={{ flex: 1 }}>
              <label>Last Name</label>
              <input 
                type="text" 
                name="lastName"
                value={formData.lastName} 
                onChange={handleChange} 
                required 
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="auth-input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email} 
              onChange={handleChange} 
              required 
              placeholder="name@company.com"
            />
          </div>
          
          <div className="auth-input-group">
            <label>Password</label>
            <div className="password-input-wrapper">
              <input 
                type={showPassword ? 'text' : 'password'} 
                name="password"
                value={formData.password} 
                onChange={handleChange} 
                required 
                placeholder="••••••••"
              />
              <button 
                type="button" 
                className="toggle-password" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
              </button>
            </div>
          </div>

          <div className="auth-input-group">
            <label>Confirm Password</label>
            <div className="password-input-wrapper">
              <input 
                type={showPassword ? 'text' : 'password'} 
                name="confirmPassword"
                value={formData.confirmPassword} 
                onChange={handleChange} 
                required 
                placeholder="••••••••"
              />
            </div>
          </div>
          
          <Button type="submit" variant="primary" size="lg" loading={loading} className="auth-submit-btn">
            Create Account
          </Button>
        </form>
        
        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in here</Link></p>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="auth-bg-glow"></div>
      <div className="auth-bg-glow-2"></div>
    </div>
  );
};

export default Register;
