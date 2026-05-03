export default function ConfirmationModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl p-8 max-w-sm w-full text-center shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-2xl mx-auto mb-5">
          ✓
        </div>

        <h3 className="text-lg font-bold text-brand leading-snug">
          Thanks for booking your appointment with us!
        </h3>

        <p className="text-sm text-gray-400 mt-3 leading-relaxed">
          This is a sample project. Payment integration is yet to be added. In a live
          version, you would be redirected to complete your payment here.
        </p>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-brand text-white py-3 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}
