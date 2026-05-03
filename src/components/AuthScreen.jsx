import { useState } from "react";

const SALON_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80&auto=format&fit=crop";

export default function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const switchMode = (next) => {
    setMode(next);
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ name: mode === "signup" && name.trim() ? name.trim() : "Guest" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-2xl shadow-sm w-full max-w-3xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Hero image panel */}
          <div className="relative md:w-5/12 shrink-0">
            <img
              src={SALON_IMAGE}
              alt="Inspiring Touch Unisex Salon And Spa"
              className="w-full h-48 md:h-full object-cover"
            />
            <div className="absolute inset-0 bg-brand/40" />
            <div className="absolute bottom-5 left-5 right-5 hidden md:block">
              <p className="text-white text-lg font-bold leading-snug drop-shadow">
                Inspiring Touch
              </p>
              <p className="text-white/90 text-sm font-medium drop-shadow">
                Unisex Salon And Spa
              </p>
              <p className="text-white/70 text-xs mt-1 drop-shadow">
                Home service across Bengaluru
              </p>
            </div>
          </div>

          {/* Form panel */}
          <div className="flex-1 p-8">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-brand">BookEase</h1>
              <p className="text-gray-500 text-sm mt-1">
                {mode === "login"
                  ? "Welcome back. Log in to continue."
                  : "Create your account to get started."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand text-white py-3 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors mt-2"
              >
                {mode === "login" ? "Log in" : "Create account"}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              {mode === "login" ? (
                <>
                  Don't have an account?{" "}
                  <button
                    onClick={() => switchMode("signup")}
                    className="text-brand font-medium underline"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    onClick={() => switchMode("login")}
                    className="text-brand font-medium underline"
                  >
                    Log in
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
