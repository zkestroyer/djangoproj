import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdFolderOpen, MdTaskAlt, MdGroups, MdPeople, MdBarChart, MdSettings, MdChevronLeft, MdChevronRight } from 'react-icons/md';
import { useAuth } from '../../contexts/AuthContext';
import './Sidebar.css';

const Sidebar = ({ isCollapsed, toggleSidebar, isMobile }) => {
  const { user } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <MdDashboard /> },
    { name: 'Projects', path: '/projects', icon: <MdFolderOpen /> },
    { name: 'Tasks', path: '/tasks', icon: <MdTaskAlt /> },
    { name: 'Teams', path: '/teams', icon: <MdGroups /> },
    { name: 'Users', path: '/users', icon: <MdPeople /> },
    { name: 'Reports', path: '/reports', icon: <MdBarChart /> },
    { name: 'Settings', path: '/settings', icon: <MdSettings /> },
  ];

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobile ? 'mobile' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">SPM</span>
          {!isCollapsed && <span className="logo-text">Platform</span>}
        </div>
        {!isMobile && (
          <button className="collapse-btn" onClick={toggleSidebar}>
            {isCollapsed ? <MdChevronRight /> : <MdChevronLeft />}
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

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">{user?.first_name?.[0] || 'U'}</div>
          {!isCollapsed && (
            <div className="user-details">
              <span className="user-name">{user?.first_name} {user?.last_name}</span>
              <span className="user-role">{user?.role || 'User'}</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
