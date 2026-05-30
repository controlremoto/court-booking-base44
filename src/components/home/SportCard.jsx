import React from 'react';
import { motion } from 'framer-motion';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SPORT_CONFIG = {
  tennis: {
    label: 'Tennis',
    emoji: '🎾',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&h=400&fit=crop',
    description: 'Singles & doubles courts available',
    players: '2-4 players'
  },
  padel: {
    label: 'Padel',
    emoji: '🏓',
    image: 'https://images.unsplash.com/photo-1612534847738-b3af3b1a43a8?w=600&h=400&fit=crop',
    description: 'Glass-walled courts for padel matches',
    players: '2-4 players'
  },
  sand_volleyball: {
    label: 'Sand Volleyball',
    emoji: '🏐',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&h=400&fit=crop',
    description: 'Beach-style sand courts',
    players: '4-12 players'
  },
  soccer_7: {
    label: 'Soccer 7v7',
    emoji: '⚽',
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&h=400&fit=crop',
    description: '7-a-side football pitches',
    players: '14 players'
  }
};

export { SPORT_CONFIG };

export default function SportCard({ sport, index, courtCount }) {
  const navigate = useNavigate();
  const config = SPORT_CONFIG[sport];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-card"
        onClick={() => navigate(`/courts/${sport}`)}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={config.image}
            alt={config.label}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute top-4 left-4">
            <Badge className="bg-white/20 backdrop-blur-md text-white border-0 text-xs font-medium">
              {config.players}
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4">
            <span className="text-3xl">{config.emoji}</span>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-heading text-lg font-bold">{config.label}</h3>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </div>
          <p className="text-sm text-muted-foreground mb-3">{config.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-primary">{courtCount} courts available</span>
            <span className="text-xs text-muted-foreground">Free booking</span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}