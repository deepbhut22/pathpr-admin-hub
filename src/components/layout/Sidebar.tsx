
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  BarChart3, 
  FileText, 
  Users, 
  ChevronLeft,
  ChevronRight 
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  
  const menuItems = [
    {
      path: '/',
      name: 'Dashboard',
      icon: <LayoutDashboard size={20} />
    },
    {
      path: '/draws',
      name: 'Recent Draws',
      icon: <BarChart3 size={20} />
    },
    {
      path: '/news',
      name: 'Latest News',
      icon: <FileText size={20} />
    },
    {
      path: '/consultants',
      name: 'Consultants',
      icon: <Users size={20} />
    },
    {
      path: '/blogs',
      name: 'Blogs',
      icon: <FileText size={20} />
    }
  ];

  return (
    <aside className={cn(
      "fixed top-0 left-0 h-full bg-primary-950 text-white transition-all duration-300 z-10",
      isOpen ? "w-64" : "w-20"
    )}>
      <div className="flex items-center justify-between p-4 border-b border-primary-900">
        <div className={cn("flex items-center", isOpen ? "" : "justify-center w-full")}>
          {isOpen ? (
            <h1 className="font-bold text-xl">PathPR Admin</h1>
          ) : (
            <span className="font-bold text-xl">PP</span>
          )}
        </div>
        <button 
          onClick={toggleSidebar} 
          className="p-1 rounded hover:bg-primary-900 text-white"
        >
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>
      <nav className="py-4">
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path}
                className={cn(
                  "flex items-center py-3 px-4 transition-colors",
                  location.pathname === item.path 
                    ? "bg-primary-900 border-l-4 border-white" 
                    : "hover:bg-primary-900",
                  !isOpen && "justify-center px-0"
                )}
              >
                <span className="mr-3">{item.icon}</span>
                {isOpen && <span>{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
