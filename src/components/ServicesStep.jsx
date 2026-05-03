import { useState } from "react";
import { services, categories } from "../data/services";

export default function ServicesStep({ selectedServices, onToggleService }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const filtered = services.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-brand">Select Services</h2>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={[
              "shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors border",
              activeCategory === cat
                ? "bg-brand text-white border-brand"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-400",
            ].join(" ")}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Service cards */}
      <div className="space-y-3">
        {filtered.map((service) => {
          const isSelected = selectedServices.some((s) => s.id === service.id);
          return (
            <div key={service.id} className="bg-white rounded-xl p-4 flex justify-between items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-brand">{service.title}</span>
                  <span className="text-xs text-brand bg-brand-light rounded px-2 py-0.5">{service.duration}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{service.description}</p>
                <p className="text-sm font-semibold text-brand mt-2">₹{service.price.toLocaleString("en-IN")}</p>
              </div>

              <button
                onClick={() => onToggleService(service)}
                className={[
                  "shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold transition-colors border-2",
                  isSelected
                    ? "border-brand bg-brand text-white hover:bg-brand-dark"
                    : "border-gray-300 bg-white text-gray-500 hover:border-brand hover:text-brand",
                ].join(" ")}
              >
                {isSelected ? "−" : "+"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
