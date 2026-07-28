import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MdCameraAlt } from 'react-icons/md';
import Button from '../components/Common/Button';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import toast from 'react-hot-toast';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    firstName: user?.first_name || '',
    lastName: user?.last_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || ''
  });
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(formData);
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      return toast.error('Passwords do not match');
    }
    
    try {
      const { changePassword } = await import('../api/auth');
      await changePassword({ 
        old_password: passwords.current, 
        new_password: passwords.new 
      });
      toast.success('Password changed successfully');
      setPasswords({ current: '', new: '', confirm: '' });
    } catch (err) {
      toast.error('Failed to change password. Please check your current password.');
    }
  };

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Manage your account settings and preferences</p>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-side">
          <Card className="profile-avatar-card">
            <div className="avatar-upload-container">
              <Avatar firstName={user?.first_name} lastName={user?.last_name} size="lg" className="huge-avatar" />
              <button className="upload-avatar-btn" title="Change Photo">
                <MdCameraAlt />
              </button>
            </div>
            <h3 className="profile-card-name">{user?.first_name} {user?.last_name}</h3>
            <p className="profile-card-role">{user?.role || 'User'}</p>
          </Card>
        </div>

        <div className="profile-main-content">
          <Card title="Personal Information">
            <form onSubmit={handleProfileUpdate} className="profile-form">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea rows="4" value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} />
              </div>
              <div className="form-actions">
                <Button type="submit" variant="primary" loading={loading}>Save Changes</Button>
              </div>
            </form>
          </Card>

          <Card title="Change Password" className="password-card">
            <form onSubmit={handlePasswordChange} className="profile-form">
              <div className="form-group">
                <label>Current Password</label>
                <input type="password" value={passwords.current} onChange={(e) => setPasswords({...passwords, current: e.target.value})} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" value={passwords.new} onChange={(e) => setPasswords({...passwords, new: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input type="password" value={passwords.confirm} onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} required />
                </div>
              </div>
              <div className="form-actions">
                <Button type="submit" variant="primary">Update Password</Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
