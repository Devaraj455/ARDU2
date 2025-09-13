import { Link, useLocation } from 'react-router-dom';
import { Home, MessageSquare, Plus, User, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/feed', icon: MessageSquare, label: 'Feed' },
    { path: '/create', icon: Plus, label: 'Post' },
    { path: '/profile/1', icon: User, label: 'Profile' },
    { path: '/admin', icon: Shield, label: 'Admin' },
  ];

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold text-primary">
            AutoConnect
          </Link>
          
          <div className="hidden md:flex space-x-1">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link key={path} to={path}>
                <Button
                  variant={location.pathname === path ? "default" : "ghost"}
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Button>
              </Link>
            ))}
          </div>

          <div className="flex md:hidden">
            <Button variant="ghost" size="sm">Menu</Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="flex justify-around py-2">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link key={path} to={path} className="flex flex-col items-center py-2 px-3">
              <Icon 
                className={`h-5 w-5 ${location.pathname === path ? 'text-primary' : 'text-muted-foreground'}`} 
              />
              <span 
                className={`text-xs mt-1 ${location.pathname === path ? 'text-primary' : 'text-muted-foreground'}`}
              >
                {label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;