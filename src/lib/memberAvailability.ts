import {
  setHours,
  setMinutes,
  isSameDay,
  addHours,
  isBefore,
  format,
  isAfter,
  getDay,
  addMinutes,
} from "date-fns";

// Types
interface MemberAvailability {
  id: number;
  name: string;
  slots: {
    days: number[]; // 0 (Sun) to 6 (Sat)
    timeRanges: {
      start: string; // "HH:mm"
      end: string;
    }[];
  }[];
}

// Member Availability Data
export const membersAvailability: MemberAvailability[] = [
  {
    id: 16,
    name: "Seema Rahman",
    slots: [
      {
        days: [2, 4], // Tuesday, Thursday
        timeRanges: [
          { start: "07:30", end: "09:30" },
          { start: "10:30", end: "12:30" },
          { start: "19:30", end: "20:30" },
        ],
      },
      {
        days: [0, 1, 3, 5, 6], // All days
        timeRanges: [
          { start: "07:30", end: "09:30" },
          { start: "19:30", end: "20:30" },
        ],
      },
    ],
  },
  {
    id: 17,
    name: "Mrs.Syed Nilofar",
    slots: [
      {
        days: [6], // Saturday
        timeRanges: [{ start: "09:30", end: "13:30" }],
      },
      {
        days: [0], // Sunday
        timeRanges: [{ start: "12:00", end: "19:00" }],
      },
    ],
  },
  {
    id: 18,
    name: "Utkarsh",
    slots: [
      {
        days: [1, 2, 3, 4, 5, 6],
        timeRanges: [
          { start: "08:00", end: "12:00" },
          { start: "19:00", end: "21:00" },
        ],
      },
      {
        days: [0],
        timeRanges: [
          { start: "12:00", end: "19:00" },
        ],
      },
    ],
  },
  {
    id: 13,
    name: "Manasi",
    slots: [
      {
        days: [1, 2, 3, 4, 5, 6],
        timeRanges: [
          { start: "11:00", end: "14:00" },
          { start: "17:00", end: "19:00" },
        ],
      },
    ],
  },
  {
    id: 20,
    name: "Tanvi",
    slots: [
      {
        days: [1, 2, 3, 4, 5],
        timeRanges: [
          { start: "10:00", end: "17:00" },
          { start: "20:00", end: "22:00" },
        ],
      },
      {
        days: [0, 6],
        timeRanges: [{ start: "10:00", end: "17:00" }],
      },
    ],
  },
  {
    id: 14,
    name: "Rupansi",
    slots: [
      {
        days: [1, 2, 3, 4, 5],
        timeRanges: [{ start: "14:00", end: "19:00" }],
      },
    ],
  },
  {
    id: 21,
    name: "Akansha",
    slots: [
      {
        days: [1, 3, 4, 6],
        timeRanges: [{ start: "18:00", end: "21:00" }],
      },
      {
        days: [2],
        timeRanges: [{ start: "19:00", end: "21:00" }],
      },
    ],
  },
  {
    id: 22,
    name: "Aditee",
    slots: [
      {
        days: [1, 3, 4, 5],
        timeRanges: [{ start: "09:30", end: "13:30" }],
      },
      {
        days: [0, 6], // Sat-sun
        timeRanges: [{ start: "18:00", end: "20:30" }],
      },
    ],
  },
  {
    id: 19,
    name: "Dharkan",
    slots: [
      {
        days: [1, 2, 3, 4, 5, 6], // Mon-Sat
        timeRanges: [
          { start: "12:00", end: "18:00" },
          { start: "20:00", end: "22:00" },
        ],
      },
    ],
  },
];


// // Helper function to parse time string to Date
// const parseTime = (date: Date, timeString: string): Date => {
//   const [hours, minutes] = timeString.split(":").map(Number);
//   return setMinutes(setHours(date, hours), minutes);
// };

// // Generate available slots for a specific member on a specific date
// export const generateMemberSlots = (
//   memberId: number,
//   selectedDate: Date
// ): string[] => {
//   const member = membersAvailability.find((m) => m.id === memberId);
//   if (!member) return [];

//   const availableSlots: string[] = [];
//   const now = new Date();
//   const today = isSameDay(selectedDate, now);
//   const dayOfWeek = getDay(selectedDate);

//   // ❌ Block same-day bookings
//   if (today) return []
//   // Find all matching day rules for this member
//   const dayRules = member.slots.filter((rule) => rule.days.includes(dayOfWeek));

//   // Generate slots for each matching rule
//   dayRules.forEach((rule) => {
//     rule.timeRanges.forEach((range) => {
//       let currentSlot = parseTime(selectedDate, range.start);
//       const endTime = parseTime(selectedDate, range.end);

//       while (
//         isBefore(currentSlot, endTime) ||
//         isSameTime(currentSlot, endTime)
//       ) {
//         const slotEnd = addMinutes(currentSlot, 60); // 1 hour slots

//         // Only add if:
//         // 1. The slot doesn't go past the member's end time
//         // 2. For today, the slot starts at least 1 hour from now
//         if (isBefore(slotEnd, endTime) || isSameTime(slotEnd, endTime)) {
//           if (!today || isAfter(currentSlot, addHours(now, 0))) {
//             availableSlots.push(format(currentSlot, "hh:mm a"));
//           }
//         }

//         currentSlot = addMinutes(currentSlot, 60); // Move to next slot
//       }
//     });
//   });

//   return availableSlots;
// };

// // Helper function to check if two times are the same (ignoring seconds/milliseconds)
// function isSameTime(date1: Date, date2: Date): boolean {
//   return (
//     date1.getHours() === date2.getHours() &&
//     date1.getMinutes() === date2.getMinutes()
//   );
// }

// // Generate all available slots grouped by member for a date
// export const getAllAvailableSlots = (
//   selectedDate: Date
// ): Record<number, string[]> => {
//   const result: Record<number, string[]> = {};

//   membersAvailability.forEach((member) => {
//     const slots = generateMemberSlots(member.id, selectedDate);
//     if (slots.length > 0) {
//       result[member.id] = slots;
//     }
//   });

//   return result;
// };


// Helper function to parse time string to Date
const parseTime = (date: Date, timeString: string): Date => {
  const [hours, minutes] = timeString.split(":").map(Number);
  return setMinutes(setHours(date, hours), minutes);
};

// Generate available slots for a specific member on a specific date
export const generateMemberSlots = (
  memberId: number,
  selectedDate: Date
): string[] => {
  const member = membersAvailability.find((m) => m.id === memberId);
  if (!member) return [];

  const availableSlots: string[] = [];
  const now = new Date();
  const dayOfWeek = getDay(selectedDate);

  // Calculate minimum booking time (now + 24 hours)
  const minBookingTime = addHours(now, 24);

  // If selected date is before minimum booking time, return empty
  if (isBefore(selectedDate, minBookingTime) && !isSameDay(selectedDate, minBookingTime)) {
    return [];
  }

  // Find all matching day rules for this member
  const dayRules = member.slots.filter((rule) => rule.days.includes(dayOfWeek));

  // Generate slots for each matching rule
  dayRules.forEach((rule) => {
    rule.timeRanges.forEach((range) => {
      let currentSlot = parseTime(selectedDate, range.start);
      const endTime = parseTime(selectedDate, range.end);

      while (isBefore(currentSlot, endTime) || isSameTime(currentSlot, endTime)) {
        const slotEnd = addMinutes(currentSlot, 60); // 1 hour slots

        // Only add if:
        // 1. The slot doesn't go past the member's end time
        // 2. The slot starts after the minimum booking time
        if ((isBefore(slotEnd, endTime) || isSameTime(slotEnd, endTime)) &&
            isAfter(currentSlot, minBookingTime)) {
          availableSlots.push(format(currentSlot, "hh:mm a"));
        }

        currentSlot = addMinutes(currentSlot, 60); // Move to next slot
      }
    });
  });

  return availableSlots;
};

// Helper function to check if two times are the same (ignoring seconds/milliseconds)
function isSameTime(date1: Date, date2: Date): boolean {
  return (
    date1.getHours() === date2.getHours() &&
    date1.getMinutes() === date2.getMinutes()
  );
}

// Generate all available slots grouped by member for a date
export const getAllAvailableSlots = (
  selectedDate: Date
): Record<number, string[]> => {
  const result: Record<number, string[]> = {};

  membersAvailability.forEach((member) => {
    const slots = generateMemberSlots(member.id, selectedDate);
    if (slots.length > 0) {
      result[member.id] = slots;
    }
  });

  return result;
};