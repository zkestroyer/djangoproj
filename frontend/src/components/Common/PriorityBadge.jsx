import React from 'react';
import { MdKeyboardDoubleArrowUp, MdKeyboardArrowUp, MdDragHandle, MdKeyboardArrowDown } from 'react-icons/md';
import './PriorityBadge.css';

const PriorityBadge = ({ priority }) => {
  const getPriorityConfig = (pri) => {
    const p = (pri || '').toLowerCase();
    switch (p) {
      case 'critical':
        return { icon: <MdKeyboardDoubleArrowUp />, className: 'priority-critical', label: 'Critical' };
      case 'high':
        return { icon: <MdKeyboardArrowUp />, className: 'priority-high', label: 'High' };
      case 'medium':
        return { icon: <MdDragHandle />, className: 'priority-medium', label: 'Medium' };
      case 'low':
        return { icon: <MdKeyboardArrowDown />, className: 'priority-low', label: 'Low' };
      default:
        return { icon: <MdDragHandle />, className: 'priority-default', label: pri || 'Unknown' };
    }
  };

  const config = getPriorityConfig(priority);

  return (
    <span className={`priority-badge ${config.className}`}>
      <span className="priority-icon">{config.icon}</span>
      <span className="priority-text">{config.label}</span>
    </span>
  );
};

export default PriorityBadge;
