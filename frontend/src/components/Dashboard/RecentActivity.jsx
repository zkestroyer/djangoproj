import React from 'react';
import Avatar from '../Common/Avatar';
import './RecentActivity.css';

const RecentActivity = ({ activities }) => {
  return (
    <div className="activity-list">
      {activities.map((activity, index) => (
        <div className="activity-item" key={activity.id || index}>
          <div className="activity-timeline-line"></div>
          <Avatar 
            firstName={activity.user.firstName} 
            lastName={activity.user.lastName} 
            size="sm"
            className="activity-avatar"
          />
          <div className="activity-content">
            <p className="activity-text text-body">
              <span className="activity-user" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{activity.user.firstName} {activity.user.lastName}</span>
              {' '}
              {activity.action}
              {' '}
              <span className="activity-target" style={{ color: 'var(--primary)' }}>{activity.target}</span>
            </p>
            <span className="activity-time text-caption">{activity.time}</span>
          </div>
        </div>
      ))}
      {activities.length === 0 && (
        <div className="activity-empty text-muted">No recent activity</div>
      )}
    </div>
  );
};

export default RecentActivity;
