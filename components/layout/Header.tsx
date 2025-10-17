import React from 'react';
import { BellIcon, UserCircleIcon } from '../icons/HeroIcons';

interface HeaderProps {
  userName: string;
}

export const Header: React.FC<HeaderProps> = ({ userName }) => {
  return (
    <header className="bg-surface border-b border-border p-4 flex justify-end items-center space-x-6 z-10 flex-shrink-0">
      <button className="text-text-secondary hover:text-primary transition-colors">
        <BellIcon className="h-6 w-6" />
      </button>
      <div className="flex items-center space-x-3">
        <span className="text-sm font-medium text-text-primary">{userName}</span>
        <UserCircleIcon className="h-9 w-9 text-slate-400" />
      </div>
    </header>
  );
};