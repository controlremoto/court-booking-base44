import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Moon, Sun, LogOut, User, Calendar } from 'lucide-react';
import { appClient } from '@/api/apiClient';

const AVATAR_COLORS = [
  'hsl(152, 60%, 42%)', 'hsl(38, 92%, 50%)', 'hsl(222, 47%, 45%)',
  'hsl(0, 72%, 55%)', 'hsl(280, 60%, 50%)', 'hsl(197, 60%, 45%)',
  'hsl(340, 65%, 50%)', 'hsl(160, 70%, 36%)'
];

export default function Header() {
  const [user, setUser] = useState(null);
  const [isDark, setIsDark] = useState(false);
  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = async () => {
      const isAuth = await appClient.auth.isAuthenticated();
      if (isAuth) {
        const me = await appClient.auth.me();
        setUser(me);
        if (me.avatar_color) setAvatarColor(me.avatar_color);
      }
    };
    loadUser();

    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const handleLogout = () => {
    appClient.auth.logout('/');
  };

  const initial = user?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || '?';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
            <Calendar className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold tracking-tight">CourtBook</span>
        </Link>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2.5 rounded-full pl-3 pr-1 py-1 hover:bg-muted transition-colors">
                  <span className="text-sm font-medium hidden sm:block">{user.full_name || user.email}</span>
                  <div
                    className="h-8 w-8 rounded-full flex items-center justify-center text-white text-sm font-semibold shrink-0"
                    style={{ backgroundColor: avatarColor }}
                  >
                    {initial}
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => navigate('/profile')}>
                  <User className="mr-2 h-4 w-4" /> Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={() => navigate('/login')} variant="default" size="sm" className="rounded-full px-5">
              Sign in
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}