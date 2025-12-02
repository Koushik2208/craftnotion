import { useState } from 'react';
import Icon from '../UI/Icon';
import Tab from '../UI/Tab';
import TeamMembers from './TeamMembers';
import DocumentSummary from './DocumentSummary';
import DocumentList from './DocumentList';
import Button from '../UI/Button';

const DealDetailsPanel = () => {
  const [activeTab, setActiveTab] = useState('documents');
  const [documentView, setDocumentView] = useState('all');

  const tabs = [
    'Details',
    'Position',
    'Documents',
    'Assessment',
    'Notes',
    { label: 'Tasks', badge: 7 },
    'Emails',
    'Calls',
    'SMS'
  ];

  const teamMembers = [
    { name: 'Member 1', avatar: 'https://ui-avatars.com/api/?name=Member+1&size=128' },
    { name: 'Member 2', avatar: 'https://ui-avatars.com/api/?name=Member+2&size=128' }
  ];

  const documents = [
    {
      name: 'Copies of Voter Issued Identification',
      fileName: 'voter.png',
      size: '12MB',
      date: '02 Jan, 2025'
    },
    {
      name: 'Proof of Income',
      fileName: 'income.pdf',
      size: '2.5MB',
      date: '02 Jan, 2025'
    },
    {
      name: 'Bank Statements',
      fileName: 'bank_statements.pdf',
      size: '5.8MB',
      date: '01 Jan, 2025'
    }
  ];

  return (
    <div className="deal-details-panel">
      <div className="deal-header">
        <div className="deal-breadcrumb">
          <Icon name="arrowBack" size="1rem" />
          <span>Active Deals</span>
          <span>›</span>
          <span>Ronald Richards</span>
        </div>
        <h1 className="deal-title">Property Loan</h1>
        <div className="deal-meta">Created On: 2 Mar, 2025</div>
        <TeamMembers members={teamMembers} />
      </div>

      <div className="tab-list">
        {tabs.map((tab, index) => {
          const tabLabel = typeof tab === 'object' ? tab.label : tab;
          const tabKey = tabLabel.toLowerCase().replace(/\s+/g, '-');
          return (
            <Tab
              key={index}
              active={activeTab === tabKey}
              onClick={() => setActiveTab(tabKey)}
            >
              {tabLabel}
              {typeof tab === 'object' && tab.badge && (
                <span className="badge badge-notification" style={{ marginLeft: 'var(--spacing-xs)' }}>
                  {tab.badge}
                </span>
              )}
            </Tab>
          );
        })}
      </div>

      {activeTab === 'documents' && (
        <>
          <DocumentSummary 
            docsOwed="5"
            docsPending="4"
            docsAccepted="12/13"
          />
          
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <a href="#" style={{ 
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-accent-blue)',
              textDecoration: 'none'
            }}>
              Go To Deals ›
            </a>
          </div>

          <div style={{ 
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--spacing-sm)',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--spacing-lg)',
            borderBottom: '1px solid var(--color-border)',
            paddingBottom: 'var(--spacing-md)'
          }}>
            <div className="tab-group">
              <button
                className={`tab-group-item ${documentView === 'all' ? 'active' : ''}`}
                onClick={() => setDocumentView('all')}
              >
                All Documents
              </button>
              <button
                className={`tab-group-item ${documentView === 'milestones' ? 'active' : ''}`}
                onClick={() => setDocumentView('milestones')}
              >
                Portal Milestones
              </button>
            </div>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
              <button className="btn-document-action">+ Add Template</button>
              <button className="btn-document-action">Download Zip</button>
              <button className="btn-document-action">Convert to PDF</button>
            </div>
          </div>

          <DocumentList documents={documents} />
        </>
      )}

      {activeTab !== 'documents' && (
        <div style={{ padding: 'var(--spacing-xl)', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
          {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} content will be displayed here.
        </div>
      )}
    </div>
  );
};

export default DealDetailsPanel;

