import React, { useState } from 'react';
import { MdSearch, MdNotifications, MdDarkMode, MdLightMode, MdMenu } from 'react-icons/md';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ toggleSidebar, isMobile }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="header glass">
      <div className="header-left">
        {isMobile && (
          <button className="menu-btn" onClick={toggleSidebar}>
            <MdMenu />
          </button>
        )}
        <div className="search-bar">
          <MdSearch className="search-icon" />
          <input type="text" placeholder="Search anything..." />
        </div>
      </div>

      <div className="header-right">
        <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
          {theme === 'light' ? <MdDarkMode /> : <MdLightMode />}
        </button>

        <div className="notification-bell">
          <MdNotifications />
          <span className="badge pulse">3</span>
        </div>

        <div className="user-dropdown-container">
          <div className="avatar-btn" onClick={() => setShowDropdown(!showDropdown)}>
            {user?.first_name?.[0] || 'U'}
          </div>
          {showDropdown && (
            <div className="dropdown-menu slideInUp">
              <div className="dropdown-header">
                <strong>{user?.first_name} {user?.last_name}</strong>
                <span>{user?.email}</span>
              </div>
              <button onClick={() => { navigate('/profile'); setShowDropdown(false); }}>Profile</button>
              <button onClick={() => { navigate('/settings'); setShowDropdown(false); }}>Settings</button>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
