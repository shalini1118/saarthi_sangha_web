'use client'
import { useState } from 'react';
import { format } from 'date-fns';
import { getAllAvailableSlots, membersAvailability } from "@/lib/memberAvailability"

const TimeSlotSelector = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [availableSlots, setAvailableSlots] = useState<Record<number, string[]>>({});

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    const slots = getAllAvailableSlots(date);
    setAvailableSlots(slots);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium mb-2">Select Date</h2>
        <input
          type="date"
          value={format(selectedDate, 'yyyy-MM-dd')}
          onChange={(e) => handleDateChange(new Date(e.target.value))}
          className="border rounded p-2"
        />
      </div>

      {Object.entries(availableSlots).length > 0 ? (
        <div className="space-y-4">
          {membersAvailability.map((member) => (
            availableSlots[member.id] && (
              <div key={member.id} className="border rounded-lg p-4">
                <h3 className="font-medium text-lg mb-3">{member.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {availableSlots[member.id].map((slot) => (
                    <button
                      key={slot}
                      className="px-4 py-2 bg-blue-100 hover:bg-blue-200 rounded-md transition"
                      onClick={() => console.log(`Booked ${slot} with ${member.name}`)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No available slots for this date</p>
      )}
    </div>
  );
};

export default TimeSlotSelector;