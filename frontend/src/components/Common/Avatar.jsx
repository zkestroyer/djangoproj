import React from 'react';
import './Avatar.css';

const Avatar = ({ src, firstName, lastName, size = 'md', isOnline, className = '' }) => {
  const getInitials = () => {
    if (firstName && lastName) return `${firstName[0]}${lastName[0]}`.toUpperCase();
    if (firstName) return firstName.substring(0, 2).toUpperCase();
    return 'U';
  };

  const getColors = () => {
    // Generate consistent colors based on name
    const colors = [
      { bg: '#DBEAFE', color: '#1D4ED8' },
      { bg: '#D1FAE5', color: '#047857' },
      { bg: '#FEE2E2', color: '#B91C1C' },
      { bg: '#FEF3C7', color: '#B45309' },
      { bg: '#EDE9FE', color: '#6D28D9' }
    ];
    const str = `${firstName}${lastName}`;
    const sum = str.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[sum % colors.length];
  };

  const colorScheme = !src ? getColors() : null;

  return (
    <div className={`avatar-wrapper avatar-${size} ${className}`}>
      {src ? (
        <img src={src} alt={`${firstName} ${lastName}`} className="avatar-img" />
      ) : (
        <div 
          className="avatar-initials" 
          style={{ backgroundColor: colorScheme.bg, color: colorScheme.color }}
        >
          {getInitials()}
        </div>
      )}
      {isOnline !== undefined && (
        <span className={`online-indicator ${isOnline ? 'online' : 'offline'}`}></span>
      )}
    </div>
  );
};

export default Avatar;
