function StarRating({ rating }) {
  return (
    <span className="text-amber-400 text-sm">
      {"★".repeat(Math.floor(rating))}
      {rating % 1 >= 0.5 ? "½" : ""}
      {"☆".repeat(5 - Math.ceil(rating))}
    </span>
  );
}

export default function BookingSidebar({
  selectedServices,
  currentStep,
  selectedProfessional,
  selectedDate,
  selectedTime,
  onContinue,
}) {
  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const isContinueDisabled =
    (currentStep === 0 && selectedServices.length === 0) ||
    (currentStep === 1 && !selectedProfessional) ||
    (currentStep === 2 && (!selectedDate || !selectedTime));

  return (
    <div className="sticky top-6 self-start bg-white rounded-xl border border-gray-100 p-6 space-y-5">
      <div>
        <h2 className="font-semibold text-brand text-base leading-snug">
          Inspiring Touch Unisex Salon And Spa
        </h2>
        <div className="flex items-center gap-2 mt-1">
          <StarRating rating={4.5} />
          <span className="text-xs text-gray-500">4.5 (10 reviews)</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">Across Bengaluru, Home service only</p>
      </div>

      <div className="border-t border-gray-100 pt-4">
        {selectedServices.length === 0 ? (
          <p className="text-sm text-gray-400 italic">No services selected yet.</p>
        ) : (
          <ul className="space-y-2">
            {selectedServices.map((s) => (
              <li key={s.id} className="flex justify-between text-sm">
                <span className="text-gray-700 truncate pr-2">{s.title}</span>
                <span className="text-gray-900 font-medium shrink-0">₹{s.price.toLocaleString("en-IN")}</span>
              </li>
            ))}
          </ul>
        )}

        {selectedServices.length > 0 && (
          <div className="flex justify-between text-sm font-semibold mt-3 pt-3 border-t border-gray-100">
            <span>Total</span>
            <span>₹{total.toLocaleString("en-IN")}</span>
          </div>
        )}
      </div>

      <button
        onClick={onContinue}
        disabled={isContinueDisabled}
        className={[
          "w-full py-3 rounded-xl text-sm font-semibold transition-colors",
          isContinueDisabled
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-brand text-white hover:bg-gray-800",
        ].join(" ")}
      >
        Continue
      </button>
    </div>
  );
}
