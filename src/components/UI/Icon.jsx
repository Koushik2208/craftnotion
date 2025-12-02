import {
  LayoutDashboard,
  Users,
  Briefcase,
  Plug,
  CheckSquare,
  Settings,
  HelpCircle,
  Search,
  Zap,
  Bell,
  User,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ArrowLeft,
  Mail,
  Phone,
  MoreVertical,
  Check,
  X,
  FileText,
  MessageCircle,
  Loader,
  Building,
  DollarSign,
} from 'lucide-react';

const Icon = ({ name, size = '1rem', className = '' }) => {
  const iconMap = {
    overview: LayoutDashboard,
    contacts: Users,
    deals: Briefcase,
    integration: Plug,
    tasks: CheckSquare,
    settings: Settings,
    help: HelpCircle,
    search: Search,
    lightning: Zap,
    bell: Bell,
    user: User,
    arrowDown: ChevronDown,
    arrowUp: ChevronUp,
    arrowLeft: ChevronLeft,
    arrowBack: ArrowLeft,
    mail: Mail,
    call: Phone,
    more: MoreVertical,
    check: Check,
    close: X,
    document: FileText,
    message: MessageCircle,
    buffering: Loader,
    building: Building,
    dollar: DollarSign,
  };

  const IconComponent = iconMap[name] || null;

  if (!IconComponent) {
    return null;
  }

  // Convert rem to number for lucide-react (default 16px = 1rem)
  const sizeValue = typeof size === 'string' && size.includes('rem') 
    ? parseFloat(size) * 16 
    : size;

  return (
    <IconComponent
      className={className}
      size={sizeValue}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    />
  );
};

export default Icon;

