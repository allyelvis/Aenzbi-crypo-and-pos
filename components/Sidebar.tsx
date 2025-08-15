
import React from 'react';
import { Icon } from './Icon';

type View = 'dashboard' | 'wallet' | 'transactions' | 'pos';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const NavItem: React.FC<{
  iconName: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ iconName, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-lg rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-brand-accent-dark text-white shadow-lg'
        : 'text-brand-text-secondary hover:bg-brand-light hover:text-white'
    }`}
  >
    <Icon name={iconName} className="w-6 h-6 mr-4" />
    <span className="font-medium">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { view: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { view: 'wallet', label: 'Wallet', icon: 'wallet' },
    { view: 'transactions', label: 'Transactions', icon: 'transactions' },
    { view: 'pos', label: 'POS Terminal', icon: 'pos' },
  ];

  return (
    <div className="w-64 bg-brand-medium p-6 flex flex-col justify-between h-full shadow-2xl">
      <div>
        <div className="flex items-center mb-12 text-brand-accent">
          <Icon name="logo" className="w-10 h-10 mr-3" />
          <h1 className="text-2xl font-bold text-white">Aenzbi</h1>
        </div>
        <nav className="space-y-4">
          {navItems.map((item) => (
            <NavItem
              key={item.view}
              iconName={item.icon}
              label={item.label}
              isActive={activeView === item.view}
              onClick={() => setActiveView(item.view as View)}
            />
          ))}
        </nav>
      </div>
       <div className="mt-auto">
         <div className="bg-brand-light p-4 rounded-lg text-center">
            <p className="text-sm text-brand-text-secondary">Upgrade to Pro</p>
            <p className="text-xs text-gray-500 mb-3">Unlock advanced features and reporting.</p>
            <button className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                Upgrade Now
            </button>
         </div>
      </div>
    </div>
  );
};

export default Sidebar;
