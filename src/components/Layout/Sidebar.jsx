import { useState } from 'react';
import Icon from '../UI/Icon';

const Sidebar = () => {
  const [expandedItems, setExpandedItems] = useState({
    contacts: false,
    deals: true
  });

  const toggleExpand = (item) => {
    setExpandedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: 'overview' },
    { 
      id: 'contacts', 
      label: 'Contacts', 
      icon: 'contacts',
      expandable: true,
      subItems: []
    },
    { 
      id: 'deals', 
      label: 'Deals', 
      icon: 'deals',
      expandable: true,
      subItems: [
        { id: 'active-deals', label: 'Active Deals', active: true },
        { id: 'closed-deals', label: 'Closed Deals' }
      ]
    },
    { id: 'integration', label: 'Integration', icon: 'integration' },
    { id: 'tasks', label: 'Tasks', icon: 'tasks' }
  ];

  const footerItems = [
    { id: 'settings', label: 'Settings', icon: 'settings' },
    { id: 'help', label: 'Help & Support', icon: 'help', badge: 8 }
  ];

  return (
    <aside className="sidebar-container">
      <div className="sidebar-header">
        <h1 style={{ 
          fontSize: 'var(--font-size-xl)', 
          fontWeight: 'var(--font-weight-bold)',
          margin: 0,
          color: 'var(--color-text-primary)'
        }}>
          PLAN
        </h1>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <div key={item.id}>
            <div
              className={`nav-item ${item.expandable && expandedItems[item.id] ? 'active' : ''}`}
              onClick={() => item.expandable && toggleExpand(item.id)}
            >
              <Icon name={item.icon} size="1.25rem" className="nav-item-icon" />
              <span>{item.label}</span>
              {item.expandable && (
                <span className="nav-item-arrow">
                  <Icon 
                    name={expandedItems[item.id] ? 'arrowUp' : 'arrowDown'} 
                    size="1rem" 
                  />
                </span>
              )}
            </div>
            {item.expandable && expandedItems[item.id] && item.subItems && (
              <div className="nav-submenu">
                {item.subItems.map(subItem => (
                  <a
                    key={subItem.id}
                    href="#"
                    className={`nav-submenu-item ${subItem.active ? 'active' : ''}`}
                  >
                    {subItem.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        {footerItems.map(item => (
          <div key={item.id} className="nav-item">
            <Icon name={item.icon} size="1.25rem" className="nav-item-icon" />
            <span>{item.label}</span>
            {item.badge && (
              <span className="badge badge-notification footer-badge" style={{ marginLeft: 'auto' }}>
                {item.badge}
              </span>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
