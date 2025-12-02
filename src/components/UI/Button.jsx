import Icon from './Icon';

const Button = ({ 
  children, 
  variant = 'secondary', 
  size = 'md',
  icon,
  iconPosition = 'left',
  className = '',
  ...props 
}) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const sizeClass = size === 'sm' ? 'btn-sm' : '';
  const iconOnlyClass = !children && icon ? 'btn-icon' : '';

  return (
    <button
      className={`${baseClass} ${variantClass} ${sizeClass} ${iconOnlyClass} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <Icon name={icon} size="1rem" />}
      {children}
      {icon && iconPosition === 'right' && <Icon name={icon} size="1rem" />}
    </button>
  );
};

export default Button;

