"use client";
import React, { useState, useRef, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import axios from "axios";
import moment from "moment";
// import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface Slot {
  slot_id: number;
  title: string;
  slot_time: string;
  start_time: string;
  end_time: string;
}

interface SlotData {
  [date: string]: {
    available: Slot[];
    booked: Slot[];
  };
}

interface SlotsByDate {
  available: Slot[];
  booked: Slot[];
}

function Snackbar({ message, onClose }: { message: string; onClose: () => void }) {
  if (!message) return null;
  return (
    <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded shadow-lg">
      {message}
      <button className="ml-4 font-bold" onClick={onClose}>
        X
      </button>
    </div>
  );
}

function RemoveConfirmationModal({
  open,
  onClose,
  slot,
  selectedDate,
  onRemove,
}: {
  open: boolean;
  onClose: () => void;
  slot: Slot | null;
  selectedDate: string;
  onRemove: (slotId: number, removeType: 'date' | 'day') => void;
}) {
  if (!open || !slot) return null;

  const date = new Date(selectedDate);
  const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

  // ✅ Format dd-mm-yyyy
  const formattedDate = selectedDate.split("-").reverse().join("-");

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl p-6 w-96 text-black dark:text-white">
        <h2 className="text-lg font-semibold mb-4">Remove Slot</h2>
        <p className="mb-6 text-gray-600 dark:text-gray-300">
          Do you want to remove the slot &quot;{slot.start_time} - {slot.end_time}&quot; from:
        </p>
        
        <div className="flex flex-col gap-3">
          <button
            className="w-full bg-red-600 text-white py-3 px-4 rounded hover:bg-red-700 text-left"
            onClick={() => {
              onRemove(slot.slot_id, 'day');
              onClose();
            }}
          >
            <div className="font-semibold">Remove from all {dayName}s</div>
            <div className="text-sm text-red-100">This will remove the slot from every {dayName}</div>
          </button>
          
          <button
            className="w-full bg-orange-600 text-white py-3 px-4 rounded hover:bg-orange-700 text-left"
            onClick={() => {
              onRemove(slot.slot_id, 'date');
              onClose();
            }}
          >
            <div className="font-semibold">Remove from {formattedDate} only</div>
            <div className="text-sm text-orange-100">This will remove the slot from this specific date</div>
          </button>
        </div>
        
        <button
          className="mt-4 w-full border border-gray-300 dark:border-gray-600 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-black dark:text-white"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function Modal({
  open,
  onClose,
  slotList,
  availableSlots,
  bookedSlots,
  addSlots,
  selectedDate,
  onRemoveSlot,
}: {
  open: boolean;
  onClose: () => void;
  slotList: Slot[];
  availableSlots: Slot[];
  bookedSlots: Slot[];
  addSlots: (selectedSlots: Slot[]) => void;
  selectedDate: string;
  onRemoveSlot: (slot: Slot) => void;
}) {
  const [selectedSlots, setSelectedSlots] = useState<number[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!open) return null;

  const toggleSlot = (slot_id: number) => {
    // Check if slot is already booked or available
    const isBooked = bookedSlots.some((b) => b.slot_id === slot_id);
    const isAvailable = availableSlots.some((a) => a.slot_id === slot_id);
    
    if (isBooked || isAvailable) return; // Don't allow toggling disabled slots
    
    setSelectedSlots((prev) =>
      prev.includes(slot_id) ? prev.filter((id) => id !== slot_id) : [...prev, slot_id]
    );
  };

  const handleAdd = () => {
    if (selectedSlots.length === 0) return;
    const slotsToAdd = slotList.filter((s) => selectedSlots.includes(s.slot_id));
    addSlots(slotsToAdd);
    setSelectedSlots([]);
    setDropdownOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl p-6 w-80 text-black dark:text-white">
        <h2 className="text-lg font-semibold mb-3">Available Slots on: {moment(selectedDate).format("DD-MM-YYYY")}</h2>
        {availableSlots.length === 0 && <p>No available slots.</p>}
        {availableSlots.length > 0 && (
          <div className="flex flex-col gap-2 mb-4">
            {availableSlots.map((slot) => (
              <div
                key={slot.slot_id}
                className="flex justify-between items-center bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full"
              >
                <span>{slot.start_time} - {slot.end_time}</span>
                <button
                  onClick={() => onRemoveSlot(slot)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
        
        <h2 className="text-lg font-semibold mb-3 mt-6">Booked Slots on: {moment(selectedDate).format("DD-MM-YYYY")}</h2>
        {bookedSlots.length === 0 && <p>No slots booked.</p>}
        {bookedSlots.length > 0 && (
          <div className="flex flex-col gap-2 mb-4">
            {bookedSlots.map((slot) => (
              <div
                key={slot.slot_id}
                className="flex justify-between items-center bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full"
              >
                <span>{slot.start_time} - {slot.end_time}</span>
              </div>
            ))}
          </div>
        )}
        
        <h2 className="text-lg font-semibold mb-3 mt-6">Add Slots</h2>

        <div className="relative mb-4" ref={dropdownRef}>
          <button
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded text-left bg-white dark:bg-gray-800 text-black dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {selectedSlots.length > 0
              ? `${selectedSlots.length} slot(s) selected`
              : "Select slots"}
          </button>

          {dropdownOpen && (
            <div className="absolute z-50 top-full left-0 w-full max-h-60 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 mt-1 shadow-lg">
              {slotList.map((slot) => {
                const isBooked = bookedSlots.some((b) => b.slot_id === slot.slot_id);
                const isAvailable = availableSlots.some((a) => a.slot_id === slot.slot_id);
                const isDisabled = isBooked || isAvailable;

                return (
                  <label
                    key={slot.slot_id}
                    className={`flex items-center justify-between p-2 text-black dark:text-white ${
                      isDisabled 
                        ? "cursor-not-allowed opacity-60 bg-gray-50 dark:bg-gray-700" 
                        : "cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                    } ${
                      isBooked ? "text-red-500 dark:text-red-400" : ""
                    } ${
                      isAvailable ? "text-green-600 dark:text-green-400" : ""
                    }`}
                  >
                    <span>
                      {slot.start_time} - {slot.end_time}{" "}
                      {isBooked ? "(Booked)" : isAvailable ? "(Already Added)" : ""}
                    </span>
                    <input
                      type="checkbox"
                      disabled={isDisabled}
                      checked={selectedSlots.includes(slot.slot_id)}
                      onChange={() => !isDisabled && toggleSlot(slot.slot_id)}
                      className="ml-2"
                    />
                  </label>
                );
              })}
            </div>
          )}
        </div>

        <button
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          onClick={handleAdd}
          disabled={selectedSlots.length === 0}
        >
          Add Selected Slots
        </button>

        <button
          className="mt-3 w-full border border-gray-300 dark:border-gray-600 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-black dark:text-white"
          onClick={() => {
            onClose();
            setDropdownOpen(false);
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default function FullCalendarWithSlots() {
  const [events, setEvents] = useState<any[]>([]);
  const [slotsByDate, setSlotsByDate] = useState<SlotData>({});
  const [slotList, setSlotList] = useState<Slot[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [modalOpen, setModalOpen] = useState(false);
  const [removeModalOpen, setRemoveModalOpen] = useState(false);
  const [slotToRemove, setSlotToRemove] = useState<Slot | null>(null);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");

  const providerId = "13";

  useEffect(() => {
    // Fetch slot list
    axios
      .get("http://localhost:3000/api/time-slot/active")
      .then((res) => setSlotList(res.data.timeslots))
      .catch((err) => console.error(err));

    // Fetch available/booked slots for current month
    // const startOfMonth = moment().startOf("month").format("YYYY-MM-DD");
    // const endOfMonth = moment().endOf("month").format("YYYY-MM-DD");
    const startOfMonth = moment().startOf("month").format("DD-MM-YYYY");
    const endOfMonth = moment().endOf("month").format("DD-MM-YYYY");
    fetchSlots(startOfMonth, endOfMonth);
  }, []);

  // Convert API data to FullCalendar events
  function convertSlotsToEvents(slotsByDate: Record<string, SlotsByDate>) {
    const events: any[] = [];

    Object.entries(slotsByDate).forEach(([date, slots]) => {
      // Available slots (green)
      slots.available.forEach((slot) => {
        events.push({
          title: `${slot.start_time} - ${slot.end_time}` || slot.title,
          start: moment(`${date} ${slot.start_time}`, "YYYY-MM-DD hh:mm A").toISOString(),
          end: moment(`${date} ${slot.end_time}`, "YYYY-MM-DD hh:mm A").toISOString(),
          color: "#34d399", // green
          extendedProps: { slot_id: slot.slot_id, title: slot.title, start_time: slot.start_time, end_time: slot.end_time, type: "available" },
        });
      });

      // Booked slots (red)
      slots.booked.forEach((slot) => {
        events.push({
          title: `${slot.start_time} - ${slot.end_time}` || slot.title,
          start: moment(`${date} ${slot.start_time}`, "YYYY-MM-DD hh:mm A").toISOString(),
          end: moment(`${date} ${slot.end_time}`, "YYYY-MM-DD hh:mm A").toISOString(),
          color: "#f87171", // red
          extendedProps: { slot_id: slot.slot_id, title: slot.title, start_time: slot.start_time, end_time: slot.end_time, type: "booked" },
        });
      });
    });

    return events;
  }
  
  // const fetchSlots = async (from_date: string, to_date: string) => {
  //   try {
  //     const res = await axios.get(
  //       "http://localhost:3000/api/time-slot-relation/get-all-available-and-booked-slot-by-provider-id-and-date-range",
  //       { params: { provider_id: providerId, from_date, to_date } }
  //     );
  //     setSlotsByDate(res.data);
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  // Fetch slots from API
  const fetchSlots = async (fromDate: string, toDate: string) => {
    try {
      const res = await axios.get("http://localhost:3000/api/time-slot-relation/get-all-available-and-booked-slot-by-provider-id-and-date-range", {
        params: {
          provider_id: providerId,
          from_date: fromDate,
          to_date: toDate,
        },
      });

      // const slotsByDate: Record<string, SlotsByDate> = res.data;
      // setEvents(convertSlotsToEvents(slotsByDate));
      const slotsByDate: Record<string, SlotsByDate> = res.data;
      setSlotsByDate(slotsByDate); // ✅ update popup data
      setEvents(convertSlotsToEvents(slotsByDate));
    } catch (err) {
      console.error("Error fetching slots:", err);
    }
  };

  const handleDateClick = (arg: { dateStr: string }) => {
    setSelectedDate(arg.dateStr);
    setModalOpen(true);
  };

  const addSlots = async (slots: Slot[]) => {
    if (!selectedDate) return;

    try {
      const date = new Date(selectedDate);
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      const dayIndex = date.getDay() === 0 ? 1 : date.getDay() + 1;

      const slot_ids = slots.map((s) => s.slot_id);

      const res = await axios.post("http://localhost:3000/api/time-slot-relation/add", {
        provider_id: providerId,
        day: dayIndex,
        day_name: dayName,
        slots: slot_ids,
      });

      if (res?.data.message) {
        setSnackbarMessage(res.data.message);
        setTimeout(() => setSnackbarMessage(""), 3000);
      }

      // ✅ Re-fetch current visible month
      const startOfMonth = moment(selectedDate).startOf("month").format("DD-MM-YYYY");
      const endOfMonth = moment(selectedDate).endOf("month").format("DD-MM-YYYY");

      await fetchSlots(startOfMonth, endOfMonth);

      setModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to add slots.");
    }
  };

  const handleRemoveSlot = (slot: Slot) => {
    setSlotToRemove(slot);
    setRemoveModalOpen(true);
  };

  const removeSlot = async (slotId: number, removeType: 'date' | 'day') => {
    if (!selectedDate) return;

    try {
      const date = new Date(selectedDate);
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      const dayIndex = date.getDay() === 0 ? 1 : date.getDay() + 1;

      // Convert selectedDate from yyyy-mm-dd to dd-mm-yyyy for API
      const formatDateForAPI = (dateStr: string) => {
        const [year, month, day] = dateStr.split('-');
        return `${day}-${month}-${year}`;
      };

      const endpoint = removeType === 'day' 
        ? "http://localhost:3000/api/time-slot-relation/remove-by-day"
        : "http://localhost:3000/api/time-slot-relation/remove-by-date";

      const payload = removeType === 'day'
        ? {
            provider_id: providerId,
            day: dayIndex,
            day_name: dayName,
            slot_id: slotId,
          }
        : {
            provider_id: providerId,
            date: formatDateForAPI(selectedDate), // Send in dd-mm-yyyy format
            slot_id: slotId,
          };

      const res = await axios.post(endpoint, payload);

      if (res?.data.message) {
        setSnackbarMessage(res.data.message);
        setTimeout(() => setSnackbarMessage(""), 3000);
      }

      // Update local state
      if (removeType === 'date') {
        // Remove from specific date only
        const updatedAvailable = slotsByDate[selectedDate]?.available.filter(
          (slot) => slot.slot_id !== slotId
        ) || [];
        setSlotsByDate({
          ...slotsByDate,
          [selectedDate]: {
            available: updatedAvailable,
            booked: slotsByDate[selectedDate]?.booked || [],
          },
        });
      } else {
        // Remove from all dates with same day
        const updatedSlotsByDate = { ...slotsByDate };
        Object.keys(updatedSlotsByDate).forEach((dateKey) => {
          const dateObj = new Date(dateKey);
          const dateDayIndex = dateObj.getDay() === 0 ? 1 : dateObj.getDay() + 1;
          if (dateDayIndex === dayIndex) {
            updatedSlotsByDate[dateKey].available = updatedSlotsByDate[dateKey].available.filter(
              (slot) => slot.slot_id !== slotId
            );
          }
        });
        setSlotsByDate(updatedSlotsByDate);
      }

      // Refresh data to ensure consistency
      // const startOfMonth = moment().startOf("month").format("YYYY-MM-DD");
      // const endOfMonth = moment().endOf("month").format("YYYY-MM-DD");
      const startOfMonth = moment().startOf("month").format("DD-MM-YYYY");
      const endOfMonth = moment().endOf("month").format("DD-MM-YYYY");
      fetchSlots(startOfMonth, endOfMonth);

    } catch (err) {
      console.error(err);
      alert("Failed to remove slot.");
    }
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,dayGridWeek,dayGridDay",
        }}
        height="auto"
        dateClick={handleDateClick}
        events={events}
        displayEventTime={false}
        eventDisplay="block"
        datesSet={(arg) => {
          let start = moment(arg.start);

          // ✅ If the first visible date is NOT the 1st, shift to the next month
          if (start.date() !== 1) {
            start = start.add(1, "month");
          }

          const fromDate = start.startOf("month").format("DD-MM-YYYY");
          const toDate = start.endOf("month").format("DD-MM-YYYY");

          fetchSlots(fromDate, toDate);
      }}
      eventClick={(info) => {
        const { title, start_time, end_time, type } = info.event.extendedProps;
        alert(`Slot Title: ${title}\nType: ${type}\nTime: ${start_time}-${end_time}`);
        // alert(`Slot Title: ${info.event.title}\nType: ${type}\nTime: ${info.event.title}`);
      }}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        slotList={slotList || []}
        availableSlots={slotsByDate[selectedDate]?.available || []}
        bookedSlots={slotsByDate[selectedDate]?.booked || []}
        addSlots={addSlots}
        selectedDate={selectedDate}
        onRemoveSlot={handleRemoveSlot}
      />

      <RemoveConfirmationModal
        open={removeModalOpen}
        onClose={() => {
          setRemoveModalOpen(false);
          setSlotToRemove(null);
        }}
        slot={slotToRemove}
        selectedDate={selectedDate}
        onRemove={removeSlot}
      />

      <Snackbar message={snackbarMessage} onClose={() => setSnackbarMessage("")} />
    </div>
  );
}