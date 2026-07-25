import React from 'react';
import { differenceInDays, parseISO } from 'date-fns';
import { MdAccessTime, MdWarning } from 'react-icons/md';
import './DeadlineWidget.css';

const DeadlineWidget = ({ deadlines }) => {
  const getDaysRemaining = (dateStr) => {
    try {
      const targetDate = parseISO(dateStr);
      const today = new Date();
      return differenceInDays(targetDate, today);
    } catch {
      return 0;
    }
  };

  const getStatusClass = (days) => {
    if (days < 0) return 'deadline-overdue';
    if (days <= 3) return 'deadline-urgent';
    return 'deadline-safe';
  };

  const formatDays = (days) => {
    if (days < 0) return `${Math.abs(days)} days overdue`;
    if (days === 0) return 'Due today';
    if (days === 1) return 'Due tomorrow';
    return `${days} days left`;
  };

  return (
    <div className="deadline-container glass">
      <div className="deadline-header">
        <h3 className="deadline-title">Upcoming Deadlines</h3>
      </div>
      <div className="deadline-list">
        {deadlines.map((item, index) => {
          const days = getDaysRemaining(item.dueDate);
          const statusClass = getStatusClass(days);
          
          return (
            <div className="deadline-item slideInUp" key={item.id || index} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className={`deadline-indicator ${statusClass}`}>
                {days < 0 ? <MdWarning /> : <MdAccessTime />}
              </div>
              <div className="deadline-content">
                <h4 className="deadline-task">{item.taskName}</h4>
                <p className="deadline-project">{item.projectName}</p>
              </div>
              <div className={`deadline-badge ${statusClass}`}>
                {formatDays(days)}
              </div>
            </div>
          );
        })}
        {deadlines.length === 0 && (
          <div className="deadline-empty">No upcoming deadlines</div>
        )}
      </div>
    </div>
  );
};

export default DeadlineWidget;
