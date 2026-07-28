import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, CheckSquare, Users, TrendingUp, Calendar as CalendarIcon, Filter, Globe, Smartphone, LayoutGrid, ShoppingCart, ChevronDown, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import StatCard from '../components/Dashboard/StatCard';
import ProjectChart from '../components/Dashboard/ProjectChart';
import TaskPieChart from '../components/Dashboard/TaskPieChart';
import RecentActivity from '../components/Dashboard/RecentActivity';
import DeadlineWidget from '../components/Dashboard/DeadlineWidget';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import './Dashboard.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [statsData, setStatsData] = useState({ projects: 0, tasks: 0, teams: 0, overdue: 0, project_chart_data: [], task_chart_data: [], upcoming_deadlines: [], top_projects: [] });
  const [recentActivities, setRecentActivities] = useState([]);
  const [filterDays, setFilterDays] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  
  useEffect(() => {
    fetchStats();
  }, [filterDays]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const { getStats } = await import('../api/dashboard');
      const res = await getStats(filterDays);
      const data = res.data;
      
      setStatsData({
        projects: data.projects_count || 0,
        tasks: data.tasks_count || 0,
        teams: data.teams_count || 0,
        overdue: data.overdue_tasks || 0,
        project_chart_data: data.project_chart_data || [],
        task_chart_data: data.task_chart_data || [],
        upcoming_deadlines: data.upcoming_deadlines || [],
        top_projects: data.top_projects || []
      });
      setRecentActivities(data.recent_activities || []);
    } catch (err) {
      console.error('Failed to fetch stats', err);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { title: 'Active Projects', value: statsData.projects || 0, icon: FolderKanban, trend: '+2 this week', variant: 'blue' },
    { title: 'Total Tasks', value: statsData.tasks || 0, icon: CheckSquare, trend: '+24 this week', variant: 'green' },
    { title: 'Team Members', value: statsData.teams || 0, icon: Users, trend: '+3 this month', variant: 'purple' },
    { title: 'Overdue Tasks', value: statsData.overdue || 0, icon: TrendingUp, trend: '-2 since yesterday', variant: 'orange' },
  ];

  const projectData = statsData?.project_chart_data || [];
  const taskData = statsData?.task_chart_data || [];

  const activities = recentActivities.length > 0 ? recentActivities.map((act, i) => ({
    id: i, 
    user: { firstName: 'User', lastName: '' }, 
    action: act.action, 
    target: act.description, 
    time: new Date(act.created_at).toLocaleDateString()
  })) : [];

  const deadlines = statsData?.upcoming_deadlines || [];
  const topProjects = statsData?.top_projects || [];

  if (loading && !statsData.projects) {
    return (
      <div className="dashboard-layout">
        <div className="bento-grid">
          {Array(4).fill().map((_, i) => <div key={`stat-${i}`} className="bento-stat"><LoadingSkeleton variant="card" /></div>)}
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="dashboard-layout"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <div className="dashboard-header">
        <div className="dashboard-greeting">
          <h1 className="text-page">Good morning, {user?.first_name || 'User'} 👋</h1>
          <p className="text-body" style={{ marginTop: '8px' }}>Here's what's happening with your projects today.</p>
        </div>
        <div className="dashboard-actions">
          <button className="btn btn-secondary">
            <CalendarIcon size={16} />
            {filterDays === '7' ? 'Last 7 Days' : filterDays === '30' ? 'Last 30 Days' : 'All Time'}
          </button>
          <div style={{ position: 'relative' }}>
            <button className="btn btn-secondary" onClick={() => setShowFilter(!showFilter)}>
              <Filter size={16} />
              Filter
            </button>
            {showFilter && (
              <div className="dropdown-menu" style={{ position: 'absolute', right: 0, top: '40px', zIndex: 10 }}>
                <button onClick={() => { setFilterDays('7'); setShowFilter(false); }}>Last 7 Days</button>
                <button onClick={() => { setFilterDays('30'); setShowFilter(false); }}>Last 30 Days</button>
                <button onClick={() => { setFilterDays(''); setShowFilter(false); }}>All Time</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bento-grid">
        
        {/* Top Row: Stat Cards */}
        {stats.map((stat, i) => (
          <motion.div variants={itemVariants} className="bento-stat" key={i}>
            <StatCard {...stat} />
          </motion.div>
        ))}

        {/* Middle Row */}
        <motion.div variants={itemVariants} className="bento-chart-large premium-card">
          <div className="widget-header">
            <div>
              <h3 className="text-section">Projects Overview</h3>
              <p className="text-caption">Monthly project creation volume</p>
            </div>
            <button className="btn btn-secondary">
              This Month <ChevronDown size={14} />
            </button>
          </div>
          <div className="chart-container-inner">
            <ProjectChart data={projectData} />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bento-chart-small premium-card">
          <div className="widget-header">
            <div>
              <h3 className="text-section">Tasks by Status</h3>
              <p className="text-caption">Current sprint breakdown</p>
            </div>
          </div>
          <div className="chart-container-inner">
            <TaskPieChart data={taskData} />
          </div>
        </motion.div>

        {/* Bottom Row */}
        <motion.div variants={itemVariants} className="bento-widget premium-card">
          <div className="widget-header">
            <div>
              <h3 className="text-section">Upcoming Deadlines</h3>
              <p className="text-caption">Tasks due this week</p>
            </div>
            <button className="dashboard-btn-text" onClick={() => navigate('/tasks')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <DeadlineWidget deadlines={deadlines} />
        </motion.div>

        <motion.div variants={itemVariants} className="bento-widget premium-card">
          <div className="widget-header">
            <div>
              <h3 className="text-section">Recent Activity</h3>
              <p className="text-caption">Latest updates across your workspace</p>
            </div>
            <button className="dashboard-btn-text" onClick={() => navigate('/activity')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <RecentActivity activities={activities} />
        </motion.div>

        <motion.div variants={itemVariants} className="bento-widget premium-card">
          <div className="widget-header">
            <div>
              <h3 className="text-section">Top Projects</h3>
              <p className="text-caption">Highest completion rates</p>
            </div>
            <button className="dashboard-btn-text" onClick={() => navigate('/projects')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="progress-list">
            {topProjects.map((project, i) => {
              const Icon = project.icon === 'globe' ? Globe : project.icon === 'smartphone' ? Smartphone : project.icon === 'layoutgrid' ? LayoutGrid : ShoppingCart;
              return (
                <div className="progress-item" key={i}>
                  <div className="progress-icon" style={{ background: project.bg, color: project.color }}>
                    <Icon size={18} />
                  </div>
                  <div className="progress-details">
                    <div className="progress-header">
                      <span className="text-card" style={{ fontSize: '15px' }}>{project.name}</span>
                      <span className="text-body" style={{ fontSize: '13px', fontWeight: 600 }}>{project.percent}%</span>
                    </div>
                    <div className="progress-bar-bg">
                      <div className="progress-bar-fill" style={{ width: `${project.percent}%`, background: project.color }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Dashboard;
