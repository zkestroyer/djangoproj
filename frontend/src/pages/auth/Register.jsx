import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';
import axios from 'axios';
import '../auth/Login.css';

const Register = () => {
  const [userType, setUserType] = useState('employee'); // 'employee' or 'admin'
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyId: '',
    companyName: '',
    licenseKey: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch companies for the dropdown
    const fetchCompanies = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/companies/');
        setCompanies(res.data.results || res.data);
      } catch (err) {
        console.error('Failed to fetch companies', err);
      }
    };
    fetchCompanies();
  }, []);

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
      const payload = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        password: formData.password,
        role: userType === 'admin' ? 'super_admin' : 'developer',
      };

      if (userType === 'admin') {
        payload.company_name = formData.companyName;
        payload.license_key = formData.licenseKey;
      } else {
        payload.company_id = formData.companyId;
      }

      await register(payload);
      
      if (userType === 'admin') {
        toast.success('Registration successful! Welcome.');
        navigate('/dashboard');
      } else {
        toast.success('Registration successful! Waiting for Admin approval.');
        navigate('/login');
      }
    } catch (err) {
      if (err.response?.data?.error) {
        toast.error(err.response.data.error);
      } else if (err.response?.data?.detail) {
          toast.error(err.response.data.detail);
      } else {
        toast.error('Registration failed. Please check your inputs.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout fadeIn">
      <div className="auth-container glass" style={{ maxWidth: '500px' }}>
        <div className="auth-header">
          <div className="auth-logo">
            <span className="logo-icon"></span>
            <h2>SPM</h2>
          </div>
          <h1>Create an Account</h1>
          <p className="auth-subtitle">Join us to manage your projects efficiently</p>
        </div>

        <div className="auth-type-toggle" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <Button 
            variant={userType === 'employee' ? 'primary' : 'outline'} 
            onClick={() => setUserType('employee')}
            style={{ flex: 1 }}
          >
            I am an Employee
          </Button>
          <Button 
            variant={userType === 'admin' ? 'primary' : 'outline'} 
            onClick={() => setUserType('admin')}
            style={{ flex: 1 }}
          >
            I am an Admin
          </Button>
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

          {userType === 'employee' && (
            <div className="auth-input-group">
              <label>Select Company</label>
              <select name="companyId" value={formData.companyId} onChange={handleChange} required className="auth-select">
                <option value="">-- Choose your company --</option>
                {companies.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          )}

          {userType === 'admin' && (
            <>
              <div className="auth-input-group">
                <label>Company Name</label>
                <input 
                  type="text" 
                  name="companyName"
                  value={formData.companyName} 
                  onChange={handleChange} 
                  required 
                  placeholder="Acme Corp"
                />
              </div>
              <div className="auth-input-group">
                <label>License Key</label>
                <input 
                  type="text" 
                  name="licenseKey"
                  value={formData.licenseKey} 
                  onChange={handleChange} 
                  required 
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                />
              </div>
            </>
          )}
          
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
