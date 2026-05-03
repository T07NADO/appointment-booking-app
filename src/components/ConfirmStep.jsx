function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ConfirmStep({
  selectedServices,
  selectedProfessional,
  selectedDate,
  selectedTime,
  onConfirm,
}) {
  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-brand">Confirm Your Booking</h2>

      {/* Services */}
      <div className="bg-white rounded-xl p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Services</p>
        <ul className="space-y-2">
          {selectedServices.map((s) => (
            <li key={s.id} className="flex justify-between text-sm">
              <span className="text-gray-700">{s.title}</span>
              <span className="font-medium text-brand">₹{s.price.toLocaleString("en-IN")}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between text-sm font-semibold mt-3 pt-3 border-t border-gray-100">
          <span>Total</span>
          <span>₹{total.toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Professional */}
      <div className="bg-white rounded-xl p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Professional</p>
        <p className="text-sm font-semibold text-brand">{selectedProfessional.name}</p>
        <p className="text-xs text-gray-500 mt-0.5">{selectedProfessional.speciality}</p>
      </div>

      {/* Date & Time */}
      <div className="bg-white rounded-xl p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Date & Time</p>
        <p className="text-sm font-semibold text-brand">{formatDate(selectedDate)}</p>
        <p className="text-xs text-gray-500 mt-0.5">{selectedTime}</p>
      </div>

      <button
        onClick={onConfirm}
        className="w-full bg-brand text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors"
      >
        Confirm Booking
      </button>
    </div>
  );
}
