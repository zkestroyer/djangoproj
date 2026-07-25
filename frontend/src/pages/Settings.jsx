import React, { useState } from 'react';
import Card from '../components/Common/Card';
import Button from '../components/Common/Button';
import { useTheme } from '../contexts/ThemeContext';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('company');
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Configure application settings</p>
        </div>
      </div>

      <div className="settings-container glass">
        <div className="settings-sidebar">
          <nav className="settings-nav">
            <button className={`settings-nav-item ${activeTab === 'company' ? 'active' : ''}`} onClick={() => setActiveTab('company')}>
              Company Profile
            </button>
            <button className={`settings-nav-item ${activeTab === 'roles' ? 'active' : ''}`} onClick={() => setActiveTab('roles')}>
              Roles & Permissions
            </button>
            <button className={`settings-nav-item ${activeTab === 'preferences' ? 'active' : ''}`} onClick={() => setActiveTab('preferences')}>
              Preferences
            </button>
          </nav>
        </div>

        <div className="settings-content">
          {activeTab === 'company' && (
            <Card title="Company Information" noPadding>
              <div className="settings-form-wrapper">
                <div className="form-group">
                  <label>Company Name</label>
                  <input type="text" defaultValue="SPM Corp" />
                </div>
                <div className="form-group">
                  <label>Support Email</label>
                  <input type="email" defaultValue="support@spm.com" />
                </div>
                <div className="form-group">
                  <label>Timezone</label>
                  <select defaultValue="UTC">
                    <option value="UTC">UTC</option>
                    <option value="PST">Pacific Time (PT)</option>
                    <option value="EST">Eastern Time (ET)</option>
                  </select>
                </div>
                <div className="form-actions" style={{ marginTop: '24px' }}>
                  <Button variant="primary">Save Settings</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'roles' && (
            <Card title="Roles & Permissions" noPadding>
              <div className="settings-list">
                <div className="settings-list-item">
                  <div className="settings-item-info">
                    <h4>Admin</h4>
                    <p>Full access to all system features</p>
                  </div>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
                <div className="settings-list-item">
                  <div className="settings-item-info">
                    <h4>Manager</h4>
                    <p>Can create projects and assign tasks</p>
                  </div>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
                <div className="settings-list-item">
                  <div className="settings-item-info">
                    <h4>User</h4>
                    <p>Can view and update assigned tasks</p>
                  </div>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'preferences' && (
            <Card title="App Preferences" noPadding>
              <div className="settings-list">
                <div className="settings-list-item">
                  <div className="settings-item-info">
                    <h4>Dark Mode</h4>
                    <p>Toggle dark theme for the application</p>
                  </div>
                  <div className="toggle-switch">
                    <input type="checkbox" id="theme-toggle" checked={theme === 'dark'} onChange={toggleTheme} />
                    <label htmlFor="theme-toggle"></label>
                  </div>
                </div>
                <div className="settings-list-item">
                  <div className="settings-item-info">
                    <h4>Email Notifications</h4>
                    <p>Receive email updates for task assignments</p>
                  </div>
                  <div className="toggle-switch">
                    <input type="checkbox" id="email-toggle" defaultChecked />
                    <label htmlFor="email-toggle"></label>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
