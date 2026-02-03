import React, { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, CreditCard, FileText, User, ArrowLeft } from 'lucide-react';

interface MobileLayoutProps {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
  showNav?: boolean;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({
  children,
  title,
  showBack = false,
  showNav = true,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/money', icon: CreditCard, label: 'Money' },
    { path: '/credentials', icon: FileText, label: 'Credentials' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="mobile-container shadow-2xl">
      {/* Status Bar Simulation */}
      <div className="bg-card px-4 py-2 flex justify-between items-center text-xs text-muted-foreground">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-0.5">
            <div className="w-1 h-2 bg-foreground rounded-sm" />
            <div className="w-1 h-2.5 bg-foreground rounded-sm" />
            <div className="w-1 h-3 bg-foreground rounded-sm" />
            <div className="w-1 h-3.5 bg-foreground rounded-sm" />
          </div>
          <span className="ml-1">5G</span>
          <div className="w-6 h-3 border border-foreground rounded-sm ml-1 relative">
            <div className="absolute inset-0.5 right-1 bg-success rounded-sm" />
          </div>
        </div>
      </div>

      {/* Header */}
      {(showBack || title) && (
        <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="p-1 -ml-1 hover:bg-secondary rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
          )}
          {title && (
            <h1 className="text-lg font-semibold text-foreground">{title}</h1>
          )}
        </header>
      )}

      {/* Main Content */}
      <main
        className={`overflow-y-auto ${showNav ? 'pb-20' : 'pb-4'}`}
        style={{ height: showNav ? 'calc(100vh - 140px)' : 'calc(100vh - 60px)' }}
      >
        {children}
      </main>

      {/* Bottom Navigation */}
      {showNav && (
        <nav className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-2 py-2 flex justify-around items-center">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-lg transition-colors ${
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};

export default MobileLayout;
