import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';
import './Register.css';
import '../auth/Login.css'; // Reusing layout styles

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
    company: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getPasswordStrength = () => {
    const p = formData.password;
    if (!p) return 0;
    let strength = 0;
    if (p.length >= 8) strength++;
    if (/[A-Z]/.test(p)) strength++;
    if (/[0-9]/.test(p)) strength++;
    if (/[^A-Za-z0-9]/.test(p)) strength++;
    return strength;
  };

  const strength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    setLoading(true);
    try {
      await register(formData);
      toast.success('Registration successful');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-brand">
        <div className="brand-content">
          <h1 className="brand-title">SPM</h1>
          <p className="brand-tagline">Start Managing Smarter</p>
          <div className="brand-graphics">
            <div className="graphic-circle"></div>
          </div>
        </div>
      </div>
      
      <div className="auth-form-container">
        <div className="auth-form-box glass" style={{ maxWidth: '500px' }}>
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join us to manage your projects</p>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-row" style={{ display: 'flex', gap: '16px' }}>
              <div className="auth-input-group" style={{ flex: 1 }}>
                <label>First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
              </div>
              <div className="auth-input-group" style={{ flex: 1 }}>
                <label>Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
              </div>
            </div>

            <div className="auth-input-group">
              <label>Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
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
                />
                <button type="button" className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </button>
              </div>
              {formData.password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div className={`strength-fill strength-${strength}`}></div>
                  </div>
                </div>
              )}
            </div>

            <div className="auth-input-group">
              <label>Confirm Password</label>
              <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
            </div>
            
            <Button type="submit" variant="primary" size="lg" loading={loading} className="auth-submit-btn">
              Create Account
            </Button>
          </form>
          
          <div className="auth-redirect">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
