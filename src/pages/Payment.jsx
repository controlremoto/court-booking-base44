import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { appClient } from '@/api/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Wallet, ArrowLeft, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Payment() {
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const courtId = params.get('courtId');
  const date = params.get('date');
  const slot = params.get('slot');
  const opponent = params.get('opponent') || '';

  const [method, setMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

  const handlePay = async () => {
    setProcessing(true);
    // Mock payment delay
    await new Promise(r => setTimeout(r, 2000));

    const courts = await appClient.entities.Court.filter({ id: courtId });
    const court = courts[0];
    if (!court) return;

    await appClient.entities.Booking.create({
      court_id: courtId,
      court_name: court.name,
      sport: court.sport,
      date,
      time_slot: slot,
      opponent_name: opponent || undefined,
      status: 'confirmed',
      payment_status: 'paid'
    });

    navigate(`/confirmation?court=${encodeURIComponent(court.name)}&date=${date}&slot=${encodeURIComponent(slot)}`);
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-8">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-6 -ml-2">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" />
              Payment
            </CardTitle>
            <p className="text-sm text-muted-foreground">This is a mocked payment flow for demonstration</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-xl bg-muted/50 space-y-1 text-sm">
              <p><span className="text-muted-foreground">Date:</span> <span className="font-medium">{date}</span></p>
              <p><span className="text-muted-foreground">Time:</span> <span className="font-medium">{slot}</span></p>
            </div>

            <RadioGroup value={method} onValueChange={setMethod} className="space-y-3">
              <Label className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <RadioGroupItem value="card" />
                <CreditCard className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">Credit / Debit Card</span>
              </Label>
              <Label className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <RadioGroupItem value="wallet" />
                <Wallet className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">Digital Wallet</span>
              </Label>
            </RadioGroup>

            {method === 'card' && (
              <div className="space-y-3">
                <div>
                  <Label>Card Number</Label>
                  <Input placeholder="4242 4242 4242 4242" className="mt-1" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Expiry</Label>
                    <Input placeholder="MM/YY" className="mt-1" />
                  </div>
                  <div>
                    <Label>CVC</Label>
                    <Input placeholder="123" className="mt-1" />
                  </div>
                </div>
              </div>
            )}

            <Button onClick={handlePay} disabled={processing} className="w-full rounded-xl h-12 text-base font-semibold">
              {processing ? 'Processing...' : 'Pay & Confirm'}
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}