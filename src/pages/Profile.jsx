import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { appClient } from '@/api/apiClient';
import UserCard from '@/components/profile/UserCard';
import BookingHistory from '@/components/profile/BookingHistory';
import RecentResults from '@/components/profile/RecentResults';

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const me = await appClient.auth.me();
      setUser(me);
    };
    loadUser();
  }, []);

  const { data: bookings = [], isLoading } = useQuery({
    queryKey: ['my-bookings'],
    queryFn: async () => {
      const all = await appClient.entities.Booking.list('-created_date', 50);
      return all;
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-72 shrink-0">
          <div className="lg:sticky lg:top-24">
            <UserCard user={user} onUpdate={() => appClient.auth.me().then(setUser)} />
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <BookingHistory bookings={bookings} isLoading={isLoading} />
          <RecentResults bookings={bookings} />
        </div>
      </div>
    </div>
  );
}