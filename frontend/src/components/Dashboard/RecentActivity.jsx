import React from 'react';
import Avatar from '../Common/Avatar';
import './RecentActivity.css';

const RecentActivity = ({ activities }) => {
  return (
    <div className="activity-container glass">
      <h3 className="activity-header">Recent Activity</h3>
      <div className="activity-list">
        {activities.map((activity, index) => (
          <div className="activity-item slideInRight" key={activity.id || index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="activity-timeline-line"></div>
            <Avatar 
              firstName={activity.user.firstName} 
              lastName={activity.user.lastName} 
              size="sm"
              className="activity-avatar"
            />
            <div className="activity-content">
              <p className="activity-text">
                <span className="activity-user">{activity.user.firstName} {activity.user.lastName}</span>
                {' '}
                {activity.action}
                {' '}
                <span className="activity-target">{activity.target}</span>
              </p>
              <span className="activity-time">{activity.time}</span>
            </div>
          </div>
        ))}
        {activities.length === 0 && (
          <div className="activity-empty">No recent activity</div>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;
