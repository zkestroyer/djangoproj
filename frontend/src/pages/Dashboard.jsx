import React, { useEffect, useState } from 'react';
import { MdFolderOpen, MdTaskAlt, MdPeople, MdTrendingUp } from 'react-icons/md';
import StatCard from '../components/Dashboard/StatCard';
import ProjectChart from '../components/Dashboard/ProjectChart';
import TaskPieChart from '../components/Dashboard/TaskPieChart';
import RecentActivity from '../components/Dashboard/RecentActivity';
import DeadlineWidget from '../components/Dashboard/DeadlineWidget';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import './Dashboard.css';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  
  // Mock Data
  const stats = [
    { title: 'Active Projects', value: '12', icon: MdFolderOpen, trend: '+2 this week', variant: 'blue' },
    { title: 'Total Tasks', value: '148', icon: MdTaskAlt, trend: '+15% from last month', variant: 'green' },
    { title: 'Team Members', value: '24', icon: MdPeople, trend: '+3 new', variant: 'purple' },
    { title: 'Completion Rate', value: '87%', icon: MdTrendingUp, trend: '+5%', variant: 'orange' },
  ];

  const projectData = [
    { name: 'Alpha', count: 12 },
    { name: 'Beta', count: 19 },
    { name: 'Gamma', count: 8 },
    { name: 'Delta', count: 15 },
  ];

  const taskData = [
    { name: 'Pending', value: 40 },
    { name: 'In Progress', value: 30 },
    { name: 'Testing', value: 20 },
    { name: 'Completed', value: 58 },
  ];

  const activities = [
    { id: 1, user: { firstName: 'Alice', lastName: 'Smith' }, action: 'completed task', target: 'Update API docs', time: '2 hours ago' },
    { id: 2, user: { firstName: 'Bob', lastName: 'Jones' }, action: 'commented on', target: 'Frontend UI', time: '4 hours ago' },
    { id: 3, user: { firstName: 'Charlie', lastName: 'Brown' }, action: 'created project', target: 'Mobile App', time: '1 day ago' },
  ];

  const deadlines = [
    { id: 1, taskName: 'Finalize Assets', projectName: 'Marketing Site', dueDate: new Date().toISOString() },
    { id: 2, taskName: 'Security Audit', projectName: 'Core API', dueDate: new Date(Date.now() + 86400000 * 2).toISOString() },
    { id: 3, taskName: 'Deploy V2', projectName: 'Mobile App', dueDate: new Date(Date.now() - 86400000).toISOString() },
  ];

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="dashboard-layout">
        <div className="bento-grid">
          {Array(4).fill().map((_, i) => <div key={`stat-${i}`} className="bento-item-stat"><LoadingSkeleton variant="stat-card" /></div>)}
          <div className="bento-item-chart"><LoadingSkeleton variant="card" className="chart-skeleton" /></div>
          <div className="bento-item-chart"><LoadingSkeleton variant="card" className="chart-skeleton" /></div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      {/* Dashboard Header Section */}
      <div className="page-header">
        <h1 className="page-title">Dashboard Overview</h1>
        <p className="page-subtitle">Welcome back, here's what's happening today.</p>
      </div>

      {/* Modern Bento Grid Layout */}
      <div className="bento-grid">
        {/* Stat Cards (1x1 span each) */}
        {stats.map((stat, i) => (
          <div className="bento-item-stat" key={i}>
            <StatCard {...stat} />
          </div>
        ))}

        {/* Project Progress Chart (2x2 span) */}
        <div className="bento-item-chart">
          <ProjectChart data={projectData} />
        </div>

        {/* Task Distribution Donut (2x2 span) */}
        <div className="bento-item-chart">
          <TaskPieChart data={taskData} />
        </div>

        {/* Recent Activity Feed (2x3 span) */}
        <div className="bento-item-activity glass" style={{ borderRadius: '20px', padding: '0' }}>
          <RecentActivity activities={activities} />
        </div>

        {/* Upcoming Deadlines Widget (2x3 span) */}
        <div className="bento-item-deadlines glass" style={{ borderRadius: '20px', padding: '0' }}>
          <DeadlineWidget deadlines={deadlines} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
