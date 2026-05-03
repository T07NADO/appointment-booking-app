const DATE_FORMAT = { weekday: "short", day: "numeric", month: "short" };

function generateDates() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      label: d.toLocaleDateString("en-IN", DATE_FORMAT),
      value: d.toISOString().split("T")[0],
    };
  });
}

function generateTimeSlots() {
  const slots = [];
  for (let h = 9; h <= 19; h++) {
    const period = h < 12 ? "AM" : "PM";
    const display = h <= 12 ? h : h - 12;
    slots.push(`${display}:00 ${period}`);
  }
  return slots;
}

const DATES = generateDates();
const TIME_SLOTS = generateTimeSlots();

export default function TimeStep({ selectedDate, selectedTime, onSelectDate, onSelectTime }) {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-brand">Pick a Date & Time</h2>

      {/* Date chips */}
      <div>
        <p className="text-sm font-medium text-gray-600 mb-3">Select a date</p>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {DATES.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => onSelectDate(value)}
              className={[
                "shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-colors",
                selectedDate === value
                  ? "border-brand bg-brand text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-400",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Time slots */}
      <div>
        <p className="text-sm font-medium text-gray-600 mb-3">Select a time</p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              onClick={() => onSelectTime(slot)}
              className={[
                "py-2.5 rounded-xl text-sm font-medium border-2 transition-colors",
                selectedTime === slot
                  ? "border-brand bg-brand text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-400",
              ].join(" ")}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
