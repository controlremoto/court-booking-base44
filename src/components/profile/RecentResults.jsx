import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Inbox } from 'lucide-react';
import { SPORT_CONFIG } from '@/components/home/SportCard';

export default function RecentResults({ bookings }) {
  const results = bookings.filter(b => b.result);

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="font-heading flex items-center gap-2">
          <Trophy className="h-5 w-5 text-accent" />
          Recent Results
        </CardTitle>
      </CardHeader>
      <CardContent>
        {results.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground">
            <Inbox className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p>No match results yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {results.map(b => {
              const config = SPORT_CONFIG[b.sport] || {};
              const isWin = b.result?.toLowerCase().startsWith('won');
              return (
                <div key={b.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{config.emoji}</span>
                    <div>
                      <p className="text-sm font-medium">{b.court_name}</p>
                      <p className="text-xs text-muted-foreground">{b.date} • vs {b.opponent_name || 'Unknown'}</p>
                    </div>
                  </div>
                  <Badge className={isWin ? 'bg-primary/10 text-primary border-primary/20' : 'bg-destructive/10 text-destructive border-destructive/20'} variant="outline">
                    {b.result}
                  </Badge>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}