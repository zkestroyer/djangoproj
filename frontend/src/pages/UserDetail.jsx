import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MdEdit, MdEmail, MdPhone, MdBusiness, MdLockOutline } from 'react-icons/md';
import Button from '../components/Common/Button';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import RecentActivity from '../components/Dashboard/RecentActivity';
import './UserDetail.css';

const UserDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('tasks');

  const user = {
    firstName: 'Alice',
    lastName: 'Smith',
    email: 'alice@spm.com',
    role: 'Admin',
    company: 'SPM Corp',
    phone: '+1 (555) 123-4567',
    status: 'Active',
    bio: 'Lead project manager and admin of the platform. Passionate about agile methodologies and continuous delivery.',
    activities: [
      { id: 1, user: { firstName: 'Alice', lastName: 'Smith' }, action: 'completed task', target: 'Update API docs', time: '2 hours ago' },
      { id: 2, user: { firstName: 'Alice', lastName: 'Smith' }, action: 'created project', target: 'Beta Release', time: '1 day ago' }
    ]
  };

  return (
    <div className="page-layout">
      <div className="user-profile-header glass">
        <div className="profile-main">
          <Avatar firstName={user.firstName} lastName={user.lastName} size="lg" className="profile-avatar" />
          <div className="profile-info">
            <h1 className="profile-name">{user.firstName} {user.lastName}</h1>
            <div className="profile-role">{user.role}</div>
            <p className="profile-bio">{user.bio}</p>
          </div>
          <div className="profile-actions">
            <Button variant="outline" icon={<MdEdit />}>Edit Profile</Button>
            <Button variant="danger" icon={<MdLockOutline />}>Suspend User</Button>
          </div>
        </div>

        <div className="project-tabs" style={{ marginTop: '24px' }}>
          <button className={`tab-btn ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>Tasks</button>
          <button className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`} onClick={() => setActiveTab('activity')}>Activity</button>
        </div>
      </div>

      <div className="user-detail-grid">
        <div className="user-main-col">
          {activeTab === 'tasks' ? (
            <Card title="Assigned Tasks">
              <div className="placeholder-view">
                <p>User's tasks will appear here.</p>
              </div>
            </Card>
          ) : (
            <RecentActivity activities={user.activities} />
          )}
        </div>

        <div className="user-side-col">
          <Card title="Contact Information">
            <ul className="contact-list">
              <li>
                <MdEmail className="contact-icon" />
                <div className="contact-text">
                  <span className="label">Email</span>
                  <a href={`mailto:${user.email}`}>{user.email}</a>
                </div>
              </li>
              <li>
                <MdPhone className="contact-icon" />
                <div className="contact-text">
                  <span className="label">Phone</span>
                  <span>{user.phone}</span>
                </div>
              </li>
              <li>
                <MdBusiness className="contact-icon" />
                <div className="contact-text">
                  <span className="label">Company</span>
                  <span>{user.company}</span>
                </div>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
