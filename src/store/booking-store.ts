import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface BookingResponse {
  success: boolean;
  response: {
    BookingNo: string;
    PaymentLink: string;
    OrderId: string;
  };
}

interface BookingStore {
  bookingData: BookingResponse | null;
  setBookingData: (data: BookingResponse) => void;
  clearBookingData: () => void;
}

export const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      bookingData: null,
      setBookingData: (data) => set({ bookingData: data }),
      clearBookingData: () => set({ bookingData: null }),
    }),
    {
      name: 'booking-confirmation-storage',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
