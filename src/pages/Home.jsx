import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { appClient } from '@/api/apiClient';
import HeroSection from '@/components/home/HeroSection';
import SportCard from '@/components/home/SportCard';
import { Skeleton } from "@/components/ui/skeleton";

const SPORTS = ['tennis', 'padel', 'sand_volleyball', 'soccer_7'];

export default function Home() {
  const { data: courts = [], isLoading } = useQuery({
    queryKey: ['courts'],
    queryFn: () => appClient.entities.Court.list(),
  });

  const courtCounts = SPORTS.reduce((acc, sport) => {
    acc[sport] = courts.filter(c => c.sport === sport).length;
    return acc;
  }, {});

  return (
    <div>
      <HeroSection />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-3">Choose your sport</h2>
          <p className="text-muted-foreground">Select a sport to browse available courts and time slots</p>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPORTS.map((sport, i) => (
              <SportCard key={sport} sport={sport} index={i} courtCount={courtCounts[sport] || 0} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}