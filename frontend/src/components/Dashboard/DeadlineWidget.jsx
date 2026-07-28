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
    <div className="deadline-list">
      {deadlines.map((item, index) => {
        // Handle both camelCase and snake_case based on whether it was mapped or direct from backend
        const rawDate = item.dueDate || item.due_date;
        const days = getDaysRemaining(rawDate);
        const statusClass = getStatusClass(days);
        const taskName = item.taskName || item.title;
        const projectName = item.projectName || item.project_name;
        
        return (
          <div className="deadline-item" key={item.id || index}>
            <div className={`deadline-indicator ${statusClass}`}>
              {days < 0 ? <MdWarning /> : <MdAccessTime />}
            </div>
            <div className="deadline-content">
              <h4 className="deadline-task text-body" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                {item.type === 'Project' && <span style={{marginRight: 6, fontSize: '0.8em', padding: '2px 6px', background: 'var(--primary)', color: 'white', borderRadius: 4}}>Project</span>}
                {taskName}
              </h4>
              <p className="deadline-project text-caption">{projectName}</p>
            </div>
            <div className={`deadline-badge ${statusClass}`}>
              {formatDays(days)}
            </div>
          </div>
        );
      })}
      {deadlines.length === 0 && (
        <div className="deadline-empty text-muted">No upcoming deadlines</div>
      )}
    </div>
  );
};

export default DeadlineWidget;
