import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { appClient } from '@/api/apiClient';
import { SPORT_CONFIG } from '@/components/home/SportCard';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, MapPin, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CourtList() {
  const { sport } = useParams();
  const navigate = useNavigate();
  const config = SPORT_CONFIG[sport];

  const { data: courts = [], isLoading } = useQuery({
    queryKey: ['courts', sport],
    queryFn: () => appClient.entities.Court.filter({ sport }),
  });

  if (!config) {
    navigate('/');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')} className="rounded-full">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{config.emoji}</span>
            <h1 className="font-heading text-2xl font-bold">{config.label} Courts</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Select a court to view available time slots</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-64 rounded-lg" />)}
        </div>
      ) : courts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg text-muted-foreground mb-4">No courts available for {config.label} yet.</p>
          <Button onClick={() => navigate('/')}>Back to Sports</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courts.map((court, i) => (
            <motion.div
              key={court.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card
                className="group cursor-pointer overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300"
                onClick={() => navigate(`/book/${court.id}`)}
              >
                <div className="relative h-40 overflow-hidden bg-muted">
                  {court.image_url ? (
                    <img src={court.image_url} alt={court.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                      <span className="text-5xl">{config.emoji}</span>
                    </div>
                  )}
                  {court.is_free !== false && (
                    <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground border-0">Free</Badge>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-lg mb-2">{court.name}</h3>
                  {court.location && (
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-2">
                      <MapPin className="h-3.5 w-3.5" />
                      {court.location}
                    </div>
                  )}
                  {court.surface && (
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Layers className="h-3.5 w-3.5" />
                      {court.surface}
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary">
                      {court.is_free !== false ? 'Free' : `$${court.price_per_hour}/hr`}
                    </span>
                    <Button size="sm" variant="outline" className="rounded-full text-xs">
                      View Slots
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}