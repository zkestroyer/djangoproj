import React, { useState, useEffect } from 'react';
import { MdCheckCircle, MdAssignment, MdGroupAdd, MdUpdate } from 'react-icons/md';
import { getActivities } from '../api/activities';
import { formatDistanceToNow, parseISO } from 'date-fns';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import './Activity.css';

const Activity = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentActivity();
  }, []);

  const fetchRecentActivity = async () => {
    try {
      setLoading(true);
      const res = await getActivities();
      const logs = res.data.results || res.data;
      
      const acts = logs.map(t => ({
        id: t.id,
        type: 'update',
        user: t.user ? `${t.user.first_name} ${t.user.last_name}` : 'System',
        action: t.action,
        target: t.description,
        time: t.created_at,
        icon: t.action.toLowerCase().includes('create') ? <MdGroupAdd className="icon-update" /> :
              t.action.toLowerCase().includes('complete') ? <MdCheckCircle className="icon-completion" /> : 
              <MdUpdate className="icon-update" />
      }));
      
      setActivities(acts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-layout">
        <LoadingSkeleton variant="card" />
      </div>
    );
  }

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Activity Feed</h1>
          <p className="page-subtitle">Track everything happening in your workspace</p>
        </div>
      </div>

      <div className="activity-container glass">
        {activities.length > 0 ? (
          <div className="timeline">
            {activities.map((act, index) => (
              <div key={`${act.id}-${index}`} className="timeline-item">
                <div className="timeline-icon-wrapper">
                  {act.icon}
                </div>
                <div className="timeline-content">
                  <p>
                    <strong>{act.user}</strong> {act.action} <strong>{act.target}</strong>
                  </p>
                  <span className="timeline-time">
                    {act.time ? formatDistanceToNow(parseISO(act.time), { addSuffix: true }) : 'Recently'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="placeholder-view">
            <p>No recent activity found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Activity;
