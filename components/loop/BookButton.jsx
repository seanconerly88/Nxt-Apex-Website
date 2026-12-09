'use client';

import { useBooking } from '@/contexts/BookingContext';

export default function BookButton({ className = 'btn gold', children = 'Book a call', style }) {
  const { openModal } = useBooking();
  return (
    <button type="button" className={className} style={style} onClick={openModal}>
      {children}
    </button>
  );
}
