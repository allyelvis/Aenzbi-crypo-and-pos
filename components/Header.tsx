
import React from 'react';
import { Icon } from './Icon';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-medium p-4 flex items-center justify-between border-b border-brand-light">
      <div className="relative w-full max-w-md">
        <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-secondary" />
        <input
          type="text"
          placeholder="Search transactions, assets..."
          className="w-full bg-brand-dark border border-brand-light rounded-lg py-2 pl-10 pr-4 text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-accent"
        />
      </div>
      <div className="flex items-center space-x-6">
        <button className="relative text-brand-text-secondary hover:text-white transition-colors duration-200">
            <Icon name="bell" className="w-6 h-6"/>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center space-x-3">
            <img src="https://picsum.photos/seed/user/40" alt="User Avatar" className="w-10 h-10 rounded-full" />
            <div>
                <p className="font-semibold text-brand-text-primary">Alex Mercer</p>
                <p className="text-xs text-brand-text-secondary">alex.m@aenzbi.com</p>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
