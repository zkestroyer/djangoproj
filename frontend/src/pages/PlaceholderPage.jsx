import React from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, MessageSquare, Files, Activity, Settings, User } from 'lucide-react';
import './PlaceholderPage.css';

const PlaceholderPage = () => {
  const location = useLocation();
  const path = location.pathname.substring(1); // remove leading slash
  const title = path.charAt(0).toUpperCase() + path.slice(1);

  const getIcon = () => {
    switch (path) {
      case 'calendar': return <Calendar size={48} strokeWidth={1.5} />;
      case 'messages': return <MessageSquare size={48} strokeWidth={1.5} />;
      case 'files': return <Files size={48} strokeWidth={1.5} />;
      case 'activity': return <Activity size={48} strokeWidth={1.5} />;
      case 'settings': return <Settings size={48} strokeWidth={1.5} />;
      case 'profile': return <User size={48} strokeWidth={1.5} />;
      default: return <Activity size={48} strokeWidth={1.5} />;
    }
  };

  return (
    <div className="placeholder-container fadeIn">
      <div className="placeholder-content">
        <div className="placeholder-icon">
          {getIcon()}
        </div>
        <h1 className="text-h2">{title}</h1>
        <p className="text-body">
          The {title} module is currently under development. Check back soon for updates!
        </p>
      </div>
    </div>
  );
};

export default PlaceholderPage;
