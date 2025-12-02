import Icon from '../UI/Icon';
import Avatar from '../UI/Avatar';

const Header = () => {
  return (
    <header className="header-container">
      <div className="header-search">
        <div className="search-input-wrapper">
          <Icon 
            name="search" 
            size="1rem" 
            className="search-input-icon"
          />
          <input
            type="text"
            placeholder="Search or type a command"
            className="search-input"
          />
        </div>
      </div>
      
      <div className="header-actions">
        <button className="btn btn-ghost btn-icon">
          <Icon name="lightning" size="1.25rem" />
        </button>
        <button className="btn btn-ghost btn-icon">
          <Icon name="user" size="1.25rem" />
        </button>
        <button className="btn btn-ghost btn-icon" style={{ position: 'relative' }}>
          <Icon name="bell" size="1.25rem" />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', cursor: 'pointer' }}>
          <Avatar src="https://ui-avatars.com/api/?name=Ronald+Richards&size=128" alt="User" size="sm" />
          <Icon name="arrowDown" size="0.75rem" />
        </div>
      </div>
    </header>
  );
};

export default Header;

