import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Common/Button';
import { forgotPassword } from '../../api/auth';
import toast from 'react-hot-toast';
import '../auth/Login.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await forgotPassword(email);
      setSent(true);
      toast.success('Reset link sent');
    } catch (err) {
      toast.error('Failed to send link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout" style={{ background: 'var(--bg-primary)' }}>
      <div className="auth-form-container" style={{ margin: '0 auto' }}>
        <div className="auth-form-box glass" style={{ textAlign: 'center' }}>
          <h2 className="auth-title">Reset Password</h2>
          <p className="auth-subtitle">Enter your email to receive a reset link.</p>
          
          {sent ? (
            <div style={{ padding: '20px', background: 'var(--bg-tertiary)', borderRadius: '8px' }}>
              Check your email for the reset link!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="auth-form" style={{ textAlign: 'left' }}>
              <div className="auth-input-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
              <Button type="submit" variant="primary" size="lg" loading={loading} className="auth-submit-btn">
                Send Reset Link
              </Button>
            </form>
          )}
          
          <div className="auth-redirect">
            <Link to="/login">Back to Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
