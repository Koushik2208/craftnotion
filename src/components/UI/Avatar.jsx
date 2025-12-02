const Avatar = ({ src, alt = '', size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'avatar-sm',
    md: '',
    lg: 'avatar-lg'
  };

  const sizeValue = {
    sm: '2rem',
    md: '2.5rem',
    lg: '3rem'
  };

  return (
    <img
      src={src || `https://ui-avatars.com/api/?name=${alt}&background=random&size=128`}
      alt={alt}
      className={`avatar ${sizeClasses[size]} ${className}`}
      style={{ width: sizeValue[size], height: sizeValue[size] }}
    />
  );
};

export default Avatar;

