
// import {
//   setHours,
//   setMinutes,
//   isSameDay,
//   addHours,
//   isBefore,
//   format,
// } from 'date-fns';

// // --- CONFIGURATION ---
// // You can easily change these values to adjust the schedule
// const MORNING_START_HOUR = 10;
// const MORNING_END_HOUR = 13; // Ends before 1 PM
// const AFTERNOON_START_HOUR = 14; // Starts at 2 PM
// const AFTERNOON_END_HOUR = 20; // Ends before 8 PM
// const SLOT_DURATION_MINUTES = 60; // Session duration
// const BOOKING_BUFFER_HOURS = 24; // Cannot book within this window

// export const generateTimeSlots = (selectedDate: Date): string[] => {
//   const availableSlots: string[] = [];
//   const now = new Date();

//   // Determine the  today  if then retun []
//   // if (isSameDay(selectedDate, now)) {
//   //   return [];
//   // } 

//   // Determine the earliest bookable time for today
//   const earliestTime = isSameDay(selectedDate, now)
//     ? addHours(now, BOOKING_BUFFER_HOURS)
//     : setHours(selectedDate, 0); // For future dates, start from the beginning

//   // Helper function to create slots for a given period
//   const createSlotsForPeriod = (startHour: number, endHour: number) => {
//     let currentTime = setMinutes(setHours(selectedDate, startHour), 0);
//     const endTime = setMinutes(setHours(selectedDate, endHour), 0);

//     while (isBefore(currentTime, endTime)) {
//       // Only add the slot if it's after the earliest bookable time
//       if (isBefore(earliestTime, currentTime)) {
//         availableSlots.push(format(currentTime, 'hh:mm a'));
//       }
//       // Move to the next slot
//       currentTime = new Date(currentTime.getTime() + SLOT_DURATION_MINUTES * 60 * 1000);
//     }
//   };

//   // Generate morning slots (10 AM to 1 PM)
//   createSlotsForPeriod(MORNING_START_HOUR, MORNING_END_HOUR);
//   // Generate afternoon slots (2 PM to 8 PM)
//   createSlotsForPeriod(AFTERNOON_START_HOUR, AFTERNOON_END_HOUR);
  
//   // In a real app, you would also filter out slots that are already booked
//   // by fetching them from your backend API for the selectedDate.

//   return availableSlots;
// };


import {
  setHours,
  setMinutes,
  isSameDay,
  addHours,
  isBefore,
  format,
  // addDays,
  isAfter,
} from 'date-fns';

// --- CONFIGURATION ---
const MORNING_START_HOUR = 10;
const MORNING_END_HOUR = 13; // Ends before 1 PM
const AFTERNOON_START_HOUR = 14; // Starts at 2 PM
const AFTERNOON_END_HOUR = 20; // Ends before 8 PM
const SLOT_DURATION_MINUTES = 60; // Session duration
const BOOKING_BUFFER_HOURS = 24; // 24-hour booking buffer

export const generateTimeSlots = (selectedDate: Date): string[] => {
  const availableSlots: string[] = [];
  const now = new Date();

  // Calculate the minimum allowed booking time (now + buffer)
  const minBookingTime = addHours(now, BOOKING_BUFFER_HOURS);

  // If selected date is before min booking date, return empty
  if (isBefore(selectedDate, minBookingTime) && !isSameDay(selectedDate, minBookingTime)) {
    return [];
  }

  // Helper function to create slots for a given period
  const createSlotsForPeriod = (startHour: number, endHour: number) => {
    let currentTime = setMinutes(setHours(selectedDate, startHour), 0);
    const endTime = setMinutes(setHours(selectedDate, endHour), 0);

    while (isBefore(currentTime, endTime)) {
      // Only add the slot if it's after the minimum booking time
      if (isAfter(currentTime, minBookingTime)) {
        availableSlots.push(format(currentTime, 'hh:mm a'));
      }
      // Move to the next slot
      currentTime = new Date(currentTime.getTime() + SLOT_DURATION_MINUTES * 60 * 1000);
    }
  };

  // Generate morning slots (10 AM to 1 PM)
  createSlotsForPeriod(MORNING_START_HOUR, MORNING_END_HOUR);
  // Generate afternoon slots (2 PM to 8 PM)
  createSlotsForPeriod(AFTERNOON_START_HOUR, AFTERNOON_END_HOUR);
  
  return availableSlots;
};