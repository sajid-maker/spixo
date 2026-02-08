import { useEffect, useState } from "react";
import { User, LogOut } from "lucide-react";
import { supabase } from "../lib/supabase";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get current session on load
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsOpen(false);
  };

  const displayName =
    user?.user_metadata?.first_name ||
    user?.email?.split("@")[0];

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-2xl font-bold text-blue-600">
            spixo
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="/" className="text-gray-700 hover:text-blue-600">
              Home
            </a>

            {!user ? (
              <>
                <a
                  href="/login"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Login
                </a>
                <a
                  href="/register"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Register
                </a>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-gray-700">
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium">
                    {displayName}
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3">
          <a href="/" className="block text-gray-700 hover:text-blue-600">
            Home
          </a>

          {!user ? (
            <>
              <a
                href="/login"
                className="block text-gray-700 hover:text-blue-600"
              >
                Login
              </a>
              <a
                href="/register"
                className="block text-gray-700 hover:text-blue-600"
              >
                Register
              </a>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 pt-2">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-gray-700">
                  {displayName}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-600 hover:text-red-700"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
