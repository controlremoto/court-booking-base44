import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, Clock, MapPin, Home, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Confirmation() {
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const court = params.get('court') || 'Court';
  const date = params.get('date') || '';
  const slot = params.get('slot') || '';

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="border-0 shadow-xl text-center overflow-hidden">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 py-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <div className="mx-auto h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <CheckCircle className="h-10 w-10 text-primary" />
              </div>
            </motion.div>
            <h1 className="font-heading text-2xl font-bold">Booking Confirmed!</h1>
            <p className="text-muted-foreground mt-2">Your court is reserved and ready to go</p>
          </div>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-3 text-left">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Court</p>
                  <p className="font-medium text-sm">{court}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <Calendar className="h-4 w-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-medium text-sm">{date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <Clock className="h-4 w-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Time</p>
                  <p className="font-medium text-sm">{slot}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1 rounded-xl" onClick={() => navigate('/profile')}>
                <User className="h-4 w-4 mr-2" /> My Bookings
              </Button>
              <Button className="flex-1 rounded-xl" onClick={() => navigate('/')}>
                <Home className="h-4 w-4 mr-2" /> Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}