import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Moon, Sun, Menu, User, Settings, LogOut, Check } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { universalSearch } from '../../api/search';
import { getNotifications, markAllAsRead } from '../../api/notifications';
import './Header.css';

const Header = ({ toggleSidebar, isMobile }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const [notifications, setNotifications] = useState([]);
  const [showNotifs, setShowNotifs] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const { data } = await getNotifications();
      setNotifications(data.results || data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (!q) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    try {
      const res = await universalSearch(q);
      setSearchResults(res.data.results || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead();
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
        {isMobile && (
          <button className="menu-btn" onClick={toggleSidebar}>
            <Menu size={20} />
          </button>
        )}
        <div className="search-bar" style={{ position: 'relative' }}>
          <span className="search-icon"><Search size={16} /></span>
          <input 
            type="text" 
            placeholder="Search projects, tasks, people..." 
            value={searchQuery}
            onChange={handleSearch}
          />
          {searchQuery && (
            <div className="search-dropdown">
              {isSearching ? <div className="p-3">Searching...</div> : 
               searchResults.length === 0 ? <div className="p-3 text-secondary">No results found</div> :
               searchResults.map(res => (
                 <Link 
                   key={`${res.type}-${res.id}`} 
                   to={`/${res.type}s/${res.id}`} 
                   className="search-item"
                   onClick={() => setSearchQuery('')}
                 >
                   <span className="search-type">{res.type}</span>
                   <span className="search-name">{res.name}</span>
                 </Link>
               ))
              }
            </div>
          )}
        </div>
      </div>

      <div className="header-right">
        <div style={{ position: 'relative' }}>
          <button className="header-icon-btn" onClick={() => setShowNotifs(!showNotifs)}>
            <Bell size={18} />
            {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
          </button>
          
          {showNotifs && (
            <div className="notifications-dropdown">
              <div className="notifs-header">
                <strong>Notifications</strong>
                <button className="mark-read-btn" onClick={handleMarkAllRead}>
                  <Check size={14} /> Mark all read
                </button>
              </div>
              <div className="notifs-body">
                {notifications.length === 0 ? (
                  <div className="p-3 text-center text-secondary">No notifications</div>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className={`notif-item ${!n.is_read ? 'unread' : ''}`}>
                      <p>{n.message || n.title}</p>
                      <span className="notif-time">Just now</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <button className="header-icon-btn" onClick={toggleTheme} title="Toggle Theme">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <div className="user-dropdown-container">
          <div className="avatar-btn" onClick={() => setShowDropdown(!showDropdown)}>
            <div className="avatar-circle">
              {user?.avatar ? (
                <img src={user.avatar} alt="Profile" />
              ) : (
                user?.first_name?.[0] || 'U'
              )}
            </div>
            <div className="avatar-info">
              <span className="avatar-name">{user?.first_name || 'User'} {user?.last_name || ''}</span>
              <span className="avatar-role">Project Manager</span>
            </div>
          </div>
          
          {showDropdown && (
            <div className="dropdown-menu">
              <div className="dropdown-header">
                <strong>{user?.first_name} {user?.last_name}</strong>
                <span>{user?.email}</span>
              </div>
              <button onClick={() => { navigate('/profile'); setShowDropdown(false); }}>
                <User size={14} /> Profile
              </button>
              <button onClick={() => { navigate('/settings'); setShowDropdown(false); }}>
                <Settings size={14} /> Settings
              </button>
              <button className="logout-btn" onClick={handleLogout}>
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
      </div>
    </header>
  );
};

export default Header;
