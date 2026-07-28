import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, CheckCircle2, Users2, Calendar, BarChart3, MessageSquare, Files, Activity, Plus, ChevronLeft, ChevronRight, Building2, ChevronDown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getCompanies, createCompany } from '../../api/companies';
import Modal from '../Common/Modal';
import CompanyForm from '../Companies/CompanyForm';
import toast from 'react-hot-toast';
import './Sidebar.css';

const Sidebar = ({ isCollapsed, toggleSidebar, isMobile }) => {
  const { user } = useAuth();
  const [spaces, setSpaces] = useState([]);
  const [isSpaceModalOpen, setIsSpaceModalOpen] = useState(false);
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} strokeWidth={2} /> },
    { name: 'Projects', path: '/projects', icon: <FolderKanban size={20} strokeWidth={2} /> },
    { name: 'Tasks', path: '/tasks', icon: <CheckCircle2 size={20} strokeWidth={2} /> },
    { name: 'Teams', path: '/teams', icon: <Users2 size={20} strokeWidth={2} /> },
    { name: 'Calendar', path: '/calendar', icon: <Calendar size={20} strokeWidth={2} /> },
    { name: 'Reports', path: '/reports', icon: <BarChart3 size={20} strokeWidth={2} /> },
    { name: 'Messages', path: '/messages', icon: <MessageSquare size={20} strokeWidth={2} /> },
    { name: 'Files', path: '/files', icon: <Files size={20} strokeWidth={2} /> },
    { name: 'Activity', path: '/activity', icon: <Activity size={20} strokeWidth={2} /> },
  ];

  useEffect(() => {
    fetchSpaces();
  }, []);

  const fetchSpaces = async () => {
    try {
      const res = await getCompanies();
      setSpaces(res.data.results || res.data || []);
    } catch (err) {
      console.error('Failed to fetch spaces', err);
    }
  };

  const handleCreateSpace = async (data) => {
    try {
      await createCompany(data);
      toast.success('Space created successfully!');
      setIsSpaceModalOpen(false);
      fetchSpaces();
    } catch (err) {
      toast.error('Failed to create space');
      console.error(err);
    }
  };

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobile ? 'mobile' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="sidebar-logo-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          {!isCollapsed && <span className="logo-text">TaskFlow</span>}
        </div>
        {!isMobile && (
          <button className="collapse-btn" onClick={toggleSidebar}>
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        )}
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={isCollapsed ? item.name : ''}
          >
            <span className="nav-icon">{item.icon}</span>
            {!isCollapsed && <span className="nav-text">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-section">
        {!isCollapsed ? 'YOUR SPACES' : 'SPACES'}
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', padding: '0 16px' }}>
        {spaces.map((space, i) => {
          const colors = ['purple', 'green', 'blue', 'orange'];
          const color = colors[i % colors.length];
          return (
            <NavLink key={space.id} to={`/projects?company=${space.id}`} className="space-item" title={isCollapsed ? space.name : ''}>
              <div className={`space-icon ${color}`}>{space.name.charAt(0).toUpperCase()}</div>
              {!isCollapsed && <span>{space.name}</span>}
            </NavLink>
          );
        })}
        
        <button className="add-space" style={{ color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' }} onClick={() => setIsSpaceModalOpen(true)}>
          <Plus size={18} />
          {!isCollapsed && <span>Add Space</span>}
        </button>
      </div>

      <div className="sidebar-footer">
        <div className="plan-widget">
          <div className="plan-info">
            <div className="plan-icon">
              <Building2 size={18} />
            </div>
            {!isCollapsed && (
              <div className="plan-details">
                <span className="plan-name">NovaTech Solutions</span>
                <span className="plan-type">Enterprise Plan</span>
              </div>
            )}
          </div>
          {!isCollapsed && <ChevronDown size={16} color="var(--text-tertiary)" />}
        </div>
      </div>
      <Modal isOpen={isSpaceModalOpen} onClose={() => setIsSpaceModalOpen(false)} title="Create New Space" size="sm">
        <CompanyForm onSubmit={handleCreateSpace} onCancel={() => setIsSpaceModalOpen(false)} />
      </Modal>
    </aside>
  );
};

export default Sidebar;
