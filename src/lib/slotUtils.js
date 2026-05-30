import { format, addDays, startOfDay } from 'date-fns';

const TIME_SLOTS = [
  '07:00 - 08:00', '08:00 - 09:00', '09:00 - 10:00', '10:00 - 11:00',
  '11:00 - 12:00', '12:00 - 13:00', '13:00 - 14:00', '14:00 - 15:00',
  '15:00 - 16:00', '16:00 - 17:00', '17:00 - 18:00', '18:00 - 19:00',
  '19:00 - 20:00', '20:00 - 21:00'
];

export function generateSlotsForCourt(courtId, existingBookings = []) {
  const days = [];
  const today = startOfDay(new Date());

  for (let i = 0; i < 7; i++) {
    const date = addDays(today, i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const bookedSlots = existingBookings
      .filter(b => b.court_id === courtId && b.date === dateStr && b.status !== 'cancelled')
      .map(b => b.time_slot);

    const slots = TIME_SLOTS.map(slot => ({
      time: slot,
      available: !bookedSlots.includes(slot)
    }));

    // Randomly mark some as unavailable for realistic mock data
    const seeded = hashCode(courtId + dateStr);
    slots.forEach((slot, idx) => {
      if (!slot.available) return;
      if ((seeded + idx * 7) % 5 === 0) {
        slot.available = false;
      }
    });

    days.push({
      date: dateStr,
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : format(date, 'EEE, MMM d'),
      slots
    });
  }

  return days;
}

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
}