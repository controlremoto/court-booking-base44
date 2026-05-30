import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Mail, Palette, Check } from 'lucide-react';
import { appClient } from '@/api/apiClient';

const AVATAR_COLORS = [
  'hsl(152, 60%, 42%)', 'hsl(38, 92%, 50%)', 'hsl(222, 47%, 45%)',
  'hsl(0, 72%, 55%)', 'hsl(280, 60%, 50%)', 'hsl(197, 60%, 45%)',
  'hsl(340, 65%, 50%)', 'hsl(160, 70%, 36%)'
];

export default function UserCard({ user, onUpdate }) {
  const [avatarColor, setAvatarColor] = useState(user?.avatar_color || AVATAR_COLORS[0]);
  const initial = user?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || '?';

  const handleColorChange = async (color) => {
    setAvatarColor(color);
    await appClient.auth.updateMe({ avatar_color: color });
    if (onUpdate) onUpdate();
  };

  return (
    <Card className="border-0 shadow-lg overflow-hidden">
      <div className="h-24 bg-gradient-to-br from-primary/20 to-accent/10" />
      <CardContent className="p-6 -mt-12">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <div
              className="h-20 w-20 rounded-full flex items-center justify-center text-white text-2xl font-bold border-4 border-card shadow-lg"
              style={{ backgroundColor: avatarColor }}
            >
              {initial}
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button size="icon" variant="outline" className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full shadow-sm">
                  <Palette className="h-3.5 w-3.5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-3">
                <p className="text-xs font-medium mb-2">Choose avatar color</p>
                <div className="flex gap-2 flex-wrap max-w-[200px]">
                  {AVATAR_COLORS.map(c => (
                    <button
                      key={c}
                      onClick={() => handleColorChange(c)}
                      className="h-7 w-7 rounded-full border-2 transition-all flex items-center justify-center"
                      style={{ backgroundColor: c, borderColor: avatarColor === c ? 'currentColor' : 'transparent' }}
                    >
                      {avatarColor === c && <Check className="h-3.5 w-3.5 text-white" />}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <h2 className="font-heading text-lg font-bold mt-4">{user?.full_name || 'User'}</h2>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
            <Mail className="h-3.5 w-3.5" />
            {user?.email}
          </div>
          <p className="text-xs text-muted-foreground mt-1 capitalize">{user?.role || 'user'}</p>
        </div>
      </CardContent>
    </Card>
  );
}