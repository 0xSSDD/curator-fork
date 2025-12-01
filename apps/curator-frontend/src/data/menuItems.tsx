import type { JSX } from 'react';
import { DashboardIcon, EditorsIcon } from '@/icons/icons';

// Define the type for better IntelliSense and safety
export interface MenuItem {
  title: string;
  url: string;
  icon: JSX.Element;
}

export const menuItems: MenuItem[] = [
  {
    title: 'Bounties',
    url: '/bounties',
    icon: <DashboardIcon className="w-4 h-4" />,
  },
  {
    title: 'Editors',
    url: '/editors',
    icon: <EditorsIcon className="w-4 h-4" />,
  },
];
