const Tab = ({ children, active = false, onClick, className = '' }) => {
  return (
    <button
      className={`tab ${active ? 'active' : ''} ${className}`}
      onClick={onClick}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}
    >
      {children}
    </button>
  );
};

export default Tab;

