import React from 'react';
import './StatusBadge.css';

const StatusBadge = ({ status }) => {
  const getStatusClass = (statusStr) => {
    if (!statusStr) return 'status-default';
    const s = statusStr.toLowerCase().replace(' ', '_');
    const classes = {
      pending: 'status-pending',
      in_progress: 'status-in-progress',
      testing: 'status-testing',
      completed: 'status-completed',
      cancelled: 'status-cancelled',
      planning: 'status-planning',
      active: 'status-active',
      on_hold: 'status-on-hold'
    };
    return classes[s] || 'status-default';
  };

  const formattedStatus = status ? status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Unknown';

  return (
    <span className={`status-badge ${getStatusClass(status)}`}>
      <span className="status-dot"></span>
      {formattedStatus}
    </span>
  );
};

export default StatusBadge;
