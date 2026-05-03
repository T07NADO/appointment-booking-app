export default function Header({ user, onLogout }) {
  const initial = user.name.charAt(0).toUpperCase();

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 bg-white border-b border-gray-100">
      <span className="text-xl font-bold text-brand">BookEase</span>
      <div className="flex items-center gap-2 md:gap-3">
        <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center text-sm font-semibold shrink-0">
          {initial}
        </div>
        {/* Hide name on mobile to save space */}
        <span className="hidden md:inline text-sm font-medium text-gray-700">{user.name}</span>
        <button
          onClick={onLogout}
          className="text-sm text-gray-400 hover:text-brand underline transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
