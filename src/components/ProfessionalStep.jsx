import { professionals } from "../data/professionals";

function HalfStar() {
  return (
    <span className="relative inline-block">
      <span>☆</span>
      <span className="absolute inset-0 overflow-hidden w-1/2">★</span>
    </span>
  );
}

function Stars({ rating }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <span className="text-amber-400 text-xs">
      {"★".repeat(full)}
      {hasHalf && <HalfStar />}
    </span>
  );
}

export default function ProfessionalStep({ selectedProfessional, onSelectProfessional }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-brand">Choose a Professional</h2>

      <div className="space-y-3">
        {professionals.map((prof) => {
          const isSelected = selectedProfessional?.id === prof.id;
          return (
            <button
              key={prof.id}
              onClick={() => onSelectProfessional(prof)}
              className={[
                "w-full text-left bg-white rounded-xl p-4 flex items-center gap-4 border-2 transition-colors",
                isSelected ? "border-brand" : "border-transparent hover:border-gray-200",
              ].join(" ")}
            >
              <img
                src={prof.avatar}
                alt={prof.name}
                className="w-12 h-12 rounded-full object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-brand">{prof.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{prof.speciality}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Stars rating={prof.rating} />
                  <span className="text-xs text-gray-400">{prof.rating}</span>
                </div>
              </div>
              {isSelected && (
                <div className="w-5 h-5 rounded-full bg-brand text-white flex items-center justify-center text-xs shrink-0">
                  ✓
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
