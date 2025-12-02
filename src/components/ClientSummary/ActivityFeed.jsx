import React from 'react';
import Badge from '../UI/Badge';
import Icon from '../UI/Icon';

const ActivityFeed = ({ activities = [] }) => {
  const getActivityIcon = (activity) => {
    if (activity.action.includes('comment') || activity.action.includes('tagged')) {
      return 'message';
    }
    if (activity.action.includes('progress') || activity.action.includes('shared')) {
      return 'buffering';
    }
    return 'message';
  };

  return (
    <div className="activity-timeline">
      {activities.map((activity, index) => (
        <div key={index} className="activity-item">
          <div className="activity-icon">
            <Icon name={getActivityIcon(activity)} size="0.875rem" />
          </div>
          <div className="activity-content">
            <div className="activity-header">
              <div className="activity-text">
                {activity.user} {activity.action}
              </div>
              {activity.badges && activity.badges.length > 0 && (
                <div className="activity-badges">
                  {activity.badges.map((badge, i) => (
                    <React.Fragment key={i}>
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                      {i < activity.badges.length - 1 && activity.showArrow && (
                        <span style={{ margin: '0 var(--spacing-xs)', color: 'var(--color-text-secondary)' }}>→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
            <div className="activity-time">
              {activity.time}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityFeed;

