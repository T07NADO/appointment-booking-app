const STEPS = ["Services", "Professional", "Time", "Confirm"];

export default function TabNav({ currentStep, onStepClick }) {
  return (
    <nav className="bg-white border-b border-gray-100 px-4 md:px-6 py-3 md:py-4">
      <ol className="flex items-center max-w-6xl mx-auto">
        {STEPS.map((label, i) => {
          const isActive = i === currentStep;
          const isCompleted = i < currentStep;
          const isFuture = i > currentStep;

          return (
            <li key={label} className="flex items-center flex-1 last:flex-none">
              <button
                onClick={() => isCompleted && onStepClick(i)}
                disabled={isFuture || isActive}
                className={[
                  "flex items-center gap-1.5 text-sm font-medium transition-colors min-w-0",
                  isActive && "text-brand",
                  isCompleted && "text-gray-500 hover:text-brand cursor-pointer",
                  isFuture && "text-gray-300 cursor-not-allowed",
                ].filter(Boolean).join(" ")}
              >
                <span
                  className={[
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0",
                    isActive && "bg-brand text-white",
                    isCompleted && "bg-gray-100 text-gray-500",
                    isFuture && "bg-gray-100 text-gray-300",
                  ].filter(Boolean).join(" ")}
                >
                  {isCompleted ? "✓" : i + 1}
                </span>
                {/* Show label only for active step on mobile; all labels on desktop */}
                <span className={[
                  "truncate",
                  isActive ? "font-semibold" : "",
                  !isActive ? "hidden md:inline" : "",
                ].join(" ")}>
                  {label}
                </span>
              </button>

              {i < STEPS.length - 1 && (
                <div
                  className={[
                    "flex-1 h-px mx-1.5 md:mx-3",
                    isCompleted ? "bg-brand" : "bg-gray-200",
                  ].join(" ")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
