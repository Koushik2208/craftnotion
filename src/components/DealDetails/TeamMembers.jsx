import Avatar from '../UI/Avatar';
import Button from '../UI/Button';

const TeamMembers = ({ members = [] }) => {
  return (
    <div className="deal-team">
      <div className="avatar-group">
        {members.map((member, index) => (
          <Avatar 
            key={index}
            src={member.avatar}
            alt={member.name}
            size="sm"
          />
        ))}
        {members.length > 0 && (
          <span style={{ 
            marginLeft: 'var(--spacing-sm)',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-secondary)'
          }}>
            +{members.length}
          </span>
        )}
      </div>
      <Button variant="secondary" size="sm">+ Add Member</Button>
    </div>
  );
};

export default TeamMembers;

