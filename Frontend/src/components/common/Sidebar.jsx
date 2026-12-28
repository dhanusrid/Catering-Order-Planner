import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Utensils,
  FolderKanban,
  ClipboardList,
  PlusCircle,
  CalendarHeart,
  CreditCard,
  BarChart3,
  UserCircle,
  Settings,
  LogOut,
  UtensilsCrossed,
  X,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const MENU_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, roles: ['Admin', 'Manager', 'Customer'] },
  { label: 'Create Order', to: '/dashboard/create-order', icon: PlusCircle, roles: ['Admin', 'Manager', 'Customer'] },
  { label: 'Orders', to: '/dashboard/orders', icon: ClipboardList, roles: ['Admin', 'Manager', 'Customer'] },
  { label: 'Customers', to: '/dashboard/customers', icon: Users, roles: ['Admin', 'Manager'] },
  { label: 'Food Menu', to: '/dashboard/foods', icon: Utensils, roles: ['Admin', 'Manager'] },
  { label: 'Categories', to: '/dashboard/categories', icon: FolderKanban, roles: ['Admin', 'Manager'] },
  { label: 'Event Planning', to: '/dashboard/events', icon: CalendarHeart, roles: ['Admin', 'Manager', 'Customer'] },
  { label: 'Payments', to: '/dashboard/payments', icon: CreditCard, roles: ['Admin', 'Manager', 'Customer'] },
  { label: 'Reports', to: '/dashboard/reports', icon: BarChart3, roles: ['Admin', 'Manager'] },
  { label: 'Profile', to: '/dashboard/profile', icon: UserCircle, roles: ['Admin', 'Manager', 'Customer'] },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings, roles: ['Admin', 'Manager'] },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const role = user?.role || 'Customer';
  const visibleItems = MENU_ITEMS.filter((item) => item.roles.includes(role));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-forest-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-68 flex-col bg-forest-900 text-cream-100 transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-forest-800 px-5 py-5">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500 text-white">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-serif text-base font-bold leading-tight text-white">
                Catering Planner
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-accent-500">
                {role} Portal
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-cream-200 hover:bg-forest-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 scrollbar-thin">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-accent-500 text-white shadow-sm'
                      : 'text-cream-200/80 hover:bg-forest-800 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-forest-800 p-4 space-y-2">
          <Link
            to="/"
            className="flex items-center justify-between rounded-xl bg-forest-800/70 px-3.5 py-2.5 text-xs font-medium text-cream-200 transition hover:bg-forest-800 hover:text-white"
          >
            <span>Public Website</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-950/50 hover:text-red-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
