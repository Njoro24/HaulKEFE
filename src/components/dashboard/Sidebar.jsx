import { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import HaulKELogo from '../HaulKELogo';
import { 
  LayoutDashboard, 
  Plus, 
  Package, 
  MapPin, 
  CreditCard, 
  User, 
  Settings, 
  LogOut,
  Truck,
  Search,
  DollarSign
} from 'lucide-react';

export default function Sidebar({ role = 'shipper' }) {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const shipperLinks = [
    { path: '/shipper/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/shipper/post-cargo', label: 'Post Cargo', icon: Plus },
    { path: '/shipper/shipments', label: 'My Shipments', icon: Package },
    { path: '/shipper/tracking', label: 'Tracking', icon: MapPin },
    { path: '/shipper/payments', label: 'Payments', icon: CreditCard },
    { path: '/profile', label: 'My Profile', icon: User },
    { path: '/shipper/settings', label: 'Settings', icon: Settings },
  ];

  const driverLinks = [
    { path: '/driver/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/driver/available-cargo', label: 'Available Cargo', icon: Search },
    { path: '/driver/trips', label: 'My Trips', icon: Truck },
    { path: '/driver/earnings', label: 'Earnings', icon: DollarSign },
    { path: '/profile', label: 'My Profile', icon: User },
    { path: '/driver/settings', label: 'Settings', icon: Settings },
  ];

  const links = role === 'driver' ? driverLinks : shipperLinks;

  return (
    <div className="w-64 bg-dark h-screen fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white border-opacity-10">
        <div className="flex items-center gap-2">
          <HaulKELogo size={32} />
          <span className="text-white text-xl font-bold font-heading">HaulKE</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-btn transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-white text-opacity-80 hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-white border-opacity-10">
        <div className="flex items-center gap-3 mb-4">
          {user?.profilePhoto ? (
            <img
              src={user.profilePhoto}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold text-sm">
              {getInitials(user?.name)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name}</p>
            <p className="text-white text-opacity-60 text-xs truncate">{user?.email}</p>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-btn transition-colors text-sm font-medium"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
