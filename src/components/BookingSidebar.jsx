function HalfStar() {
  return (
    <span className="relative inline-block">
      <span>☆</span>
      <span className="absolute inset-0 overflow-hidden w-1/2">★</span>
    </span>
  );
}

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const empty = 5 - Math.ceil(rating);
  return (
    <span className="text-amber-400 text-sm">
      {"★".repeat(full)}
      {hasHalf && <HalfStar />}
      {"☆".repeat(empty)}
    </span>
  );
}

function ContinueButton({ disabled, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        "py-3 rounded-xl text-sm font-semibold transition-colors",
        disabled
          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
          : "bg-brand text-white hover:bg-brand-dark",
        className,
      ].join(" ")}
    >
      Continue
    </button>
  );
}

// Mobile sticky bottom bar, rendered at root level in App.jsx (outside aside)
export function MobileBottomBar({ selectedServices, isContinueDisabled, onContinue }) {
  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
      <div className="flex-1 min-w-0">
        {selectedServices.length > 0 ? (
          <>
            <p className="text-xs text-gray-400 leading-none mb-0.5">
              {selectedServices.length} service{selectedServices.length > 1 ? "s" : ""}
            </p>
            <p className="text-base font-bold text-brand">₹{total.toLocaleString("en-IN")}</p>
          </>
        ) : (
          <p className="text-sm text-gray-400">No services selected</p>
        )}
      </div>
      <ContinueButton disabled={isContinueDisabled} onClick={onContinue} className="px-6 shrink-0" />
    </div>
  );
}

// Desktop sticky side panel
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
    <div className="sticky top-6 self-start bg-white rounded-xl border border-gray-100 overflow-hidden space-y-5">
      {/* Salon banner image */}
      <div className="relative h-28">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80&auto=format&fit=crop"
          alt="Inspiring Touch Unisex Salon And Spa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand/30" />
      </div>

      <div className="px-6 pb-0">
        <h2 className="font-semibold text-brand text-base leading-snug">
          Inspiring Touch Unisex Salon And Spa
        </h2>
        <div className="flex items-center gap-2 mt-1">
          <StarRating rating={4.5} />
          <span className="text-xs text-gray-500">4.5 (10 reviews)</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">Across Bengaluru, Home service only</p>
      </div>

      <div className="px-6 border-t border-gray-100 pt-4">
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

      <div className="px-6 pb-6">
        <ContinueButton disabled={isContinueDisabled} onClick={onContinue} className="w-full" />
      </div>
    </div>
  );
}
