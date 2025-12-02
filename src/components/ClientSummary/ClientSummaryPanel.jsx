import { useState } from 'react';
import Avatar from '../UI/Avatar';
import Icon from '../UI/Icon';
import Tab from '../UI/Tab';
import ActivityFeed from './ActivityFeed';
import LoanInfo from './LoanInfo';

const ClientSummaryPanel = () => {
  const [activeTab, setActiveTab] = useState('activities');

  const activities = [
    {
      user: 'Eleanor Pena',
      action: 'tagged you in a comment',
      time: 'Today 12:00 PM',
      badges: [{ variant: 'accepted', label: 'Accepted' }]
    },
    {
      user: 'Eleanor Pena',
      action: 'shared deal progress',
      time: 'Today 12:00 PM',
      badges: [
        { variant: 'new', label: 'New' },
        { variant: 'in-progress', label: 'In progress' }
      ],
      showArrow: true
    },
    {
      user: 'Eleanor Pena',
      action: 'commented on Documents update',
      time: 'Today 4:00 AM',
      badges: []
    }
  ];

  return (
    <div className="client-summary-panel">
      <div className="client-profile-header">
        <Avatar 
          src="https://ui-avatars.com/api/?name=Ronald+Richards&size=128" 
          alt="Ronald Richards" 
          size="lg"
          className="client-profile-avatar"
        />
        <h2 className="client-profile-name">Ronald Richards</h2>
        <div className="client-profile-meta">Group | #5236852</div>
        <div className="client-profile-actions">
          <button className="client-action-btn" title="Mail">
            <div className="client-action-btn-icon mail">
              <Icon name="mail" size="1.25rem" />
            </div>
            <span className="client-action-btn-label">Mail</span>
          </button>
          <button className="client-action-btn" title="Call">
            <div className="client-action-btn-icon call">
              <Icon name="call" size="1.25rem" />
            </div>
            <span className="client-action-btn-label">Call</span>
          </button>
          <button className="client-action-btn" title="More">
            <div className="client-action-btn-icon more">
              <Icon name="more" size="1.25rem" />
            </div>
            <span className="client-action-btn-label">More</span>
          </button>
        </div>
        <div className="client-last-activity">Last Activity: 2 Nov 2024 at 09:00AM</div>
      </div>

      <div className="tab-list">
        <Tab active={activeTab === 'deal-info'} onClick={() => setActiveTab('deal-info')}>
          Deal Info
        </Tab>
        <Tab active={activeTab === 'activities'} onClick={() => setActiveTab('activities')}>
          Activities
        </Tab>
      </div>

      {activeTab === 'activities' && (
        <>
          <ActivityFeed activities={activities} />
          <LoanInfo 
            loanPurpose="New Purchase"
            loanAmount="NZ$4,50,000"
          />
        </>
      )}

      {activeTab === 'deal-info' && (
        <div style={{ padding: '0 var(--spacing-2xl)' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>Deal information will be displayed here.</p>
        </div>
      )}
    </div>
  );
};

export default ClientSummaryPanel;

