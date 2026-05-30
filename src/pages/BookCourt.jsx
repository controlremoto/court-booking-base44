import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { appClient } from '@/api/apiClient';
import { generateSlotsForCourt } from '@/lib/slotUtils';
import { SPORT_CONFIG } from '@/components/home/SportCard';
import DaySelector from '@/components/booking/DaySelector';
import SlotGrid from '@/components/booking/SlotGrid';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, MapPin, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BookCourt() {
  const { courtId } = useParams();
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [opponentName, setOpponentName] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  const { data: court, isLoading: courtLoading } = useQuery({
    queryKey: ['court', courtId],
    queryFn: async () => {
      const courts = await appClient.entities.Court.filter({ id: courtId });
      return courts[0];
    },
  });

  const { data: bookings = [] } = useQuery({
    queryKey: ['bookings', courtId],
    queryFn: () => appClient.entities.Booking.filter({ court_id: courtId }),
  });

  const days = useMemo(() => {
    if (!courtId) return [];
    return generateSlotsForCourt(courtId, bookings);
  }, [courtId, bookings]);

  const currentDaySlots = useMemo(() => {
    if (!selectedDay) return [];
    const day = days.find(d => d.date === selectedDay);
    return day ? day.slots : [];
  }, [selectedDay, days]);

  // Auto-select first day
  React.useEffect(() => {
    if (days.length > 0 && !selectedDay) {
      setSelectedDay(days[0].date);
    }
  }, [days, selectedDay]);

  const handleBook = async () => {
    const isAuth = await appClient.auth.isAuthenticated();
    if (!isAuth) {
      appClient.auth.redirectToLogin(window.location.pathname);
      return;
    }

    if (!court || !selectedDay || !selectedSlot) return;

    if (court.is_free === false) {
      navigate(`/payment?courtId=${courtId}&date=${selectedDay}&slot=${encodeURIComponent(selectedSlot)}&opponent=${encodeURIComponent(opponentName)}`);
      return;
    }

    setIsBooking(true);
    await appClient.entities.Booking.create({
      court_id: courtId,
      court_name: court.name,
      sport: court.sport,
      date: selectedDay,
      time_slot: selectedSlot,
      opponent_name: opponentName || undefined,
      status: 'confirmed',
      payment_status: 'free'
    });
    navigate(`/confirmation?court=${encodeURIComponent(court.name)}&date=${selectedDay}&slot=${encodeURIComponent(selectedSlot)}`);
  };

  if (courtLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Skeleton className="h-10 w-48 mb-6" />
        <Skeleton className="h-64 rounded-lg" />
      </div>
    );
  }

  if (!court) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-lg text-muted-foreground mb-4">Court not found.</p>
        <Button onClick={() => navigate('/')}>Back to Home</Button>
      </div>
    );
  }

  const config = SPORT_CONFIG[court.sport] || {};

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <Button variant="ghost" size="sm" onClick={() => navigate(`/courts/${court.sport}`)} className="mb-6 -ml-2">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to courts
      </Button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-0 shadow-lg mb-8 overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3 h-48 md:h-auto bg-muted">
              {court.image_url ? (
                <img src={court.image_url} alt={court.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <span className="text-6xl">{config.emoji}</span>
                </div>
              )}
            </div>
            <div className="md:w-2/3 p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{config.emoji}</span>
                <h1 className="font-heading text-2xl font-bold">{court.name}</h1>
              </div>
              {court.location && (
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-1">
                  <MapPin className="h-3.5 w-3.5" /> {court.location}
                </div>
              )}
              {court.surface && (
                <p className="text-sm text-muted-foreground mb-3">Surface: {court.surface}</p>
              )}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                {court.is_free !== false ? '🆓 Free Court' : `💰 $${court.price_per_hour}/hr`}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <Card className="border-0 shadow-lg mb-8">
        <CardHeader>
          <CardTitle className="font-heading flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Select Date & Time
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <DaySelector days={days} selectedDay={selectedDay} onSelect={(d) => { setSelectedDay(d); setSelectedSlot(null); }} />
          {currentDaySlots.length > 0 && (
            <SlotGrid slots={currentDaySlots} selectedSlot={selectedSlot} onSelect={setSelectedSlot} />
          )}
        </CardContent>
      </Card>

      {selectedSlot && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                Booking Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="opponent">Opponent / Team name (optional)</Label>
                <Input
                  id="opponent"
                  placeholder="Enter opponent or team name"
                  value={opponentName}
                  onChange={(e) => setOpponentName(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div className="p-4 rounded-xl bg-muted/50 space-y-1 text-sm">
                <p><span className="text-muted-foreground">Court:</span> <span className="font-medium">{court.name}</span></p>
                <p><span className="text-muted-foreground">Date:</span> <span className="font-medium">{selectedDay}</span></p>
                <p><span className="text-muted-foreground">Time:</span> <span className="font-medium">{selectedSlot}</span></p>
                <p><span className="text-muted-foreground">Price:</span> <span className="font-medium text-primary">{court.is_free !== false ? 'Free' : `$${court.price_per_hour}`}</span></p>
              </div>
              <Button onClick={handleBook} disabled={isBooking} className="w-full rounded-xl h-12 text-base font-semibold">
                {isBooking ? 'Booking...' : court.is_free !== false ? 'Confirm Booking' : 'Proceed to Payment'}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}