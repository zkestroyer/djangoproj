import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MdEdit, MdEmail, MdPhone, MdBusiness, MdLockOutline } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import RecentActivity from '../components/Dashboard/RecentActivity';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import { getUser, suspendUser } from '../api/users';
import { getTasks } from '../api/tasks';
import Table from '../components/Common/Table';
import StatusBadge from '../components/Common/StatusBadge';
import './UserDetail.css';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tasks');
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, [id]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const [userRes, tasksRes] = await Promise.all([
        getUser(id),
        getTasks({ assigned_to: id })
      ]);
      setUser(userRes.data);
      setTasks(tasksRes.data.results || tasksRes.data);
    } catch (err) {
      toast.error('Failed to load user details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSuspend = async () => {
    if (window.confirm('Are you sure you want to suspend this user?')) {
      try {
        await suspendUser(id);
        toast.success('User suspended');
        fetchUserData(); // refresh
      } catch (err) {
        toast.error('Failed to suspend user');
      }
    }
  };

  const taskColumns = [
    { label: 'Task', key: 'title', render: (row) => <strong style={{cursor:'pointer'}} onClick={() => navigate(`/tasks/${row.id}`)}>{row.title}</strong> },
    { label: 'Project', key: 'project_name', render: (row) => row.project_name || 'N/A' },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status} /> }
  ];

  if (loading) {
    return (
      <div className="page-layout">
        <LoadingSkeleton variant="card" />
      </div>
    );
  }

  if (!user) {
    return <div className="page-layout">User not found</div>;
  }


  return (
    <div className="page-layout">
      <div className="user-profile-header glass">
        <div className="profile-main">
          <Avatar firstName={user.first_name} lastName={user.last_name} size="lg" className="profile-avatar" />
          <div className="profile-info">
            <h1 className="profile-name">{user.first_name} {user.last_name}</h1>
            <div className="profile-role">{user.role ? user.role.replace('_', ' ') : 'N/A'}</div>
            <p className="profile-bio">{user.bio || 'No bio provided.'}</p>
          </div>
          <div className="profile-actions">
            <Button variant="outline" icon={<MdEdit />}>Edit Profile</Button>
            <Button variant="danger" icon={<MdLockOutline />} onClick={handleSuspend}>Suspend User</Button>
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
              {tasks.length > 0 ? (
                <Table columns={taskColumns} data={tasks} />
              ) : (
                <div className="placeholder-view">
                  <p>User has no assigned tasks.</p>
                </div>
              )}
            </Card>
          ) : (
            <RecentActivity activities={[]} /> // Will connect real activities when Activity API is ready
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
                  <span>{user.company ? user.company.name : 'N/A'}</span>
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
