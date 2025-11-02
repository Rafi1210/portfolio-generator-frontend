import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";

export default function App() {
  const [session, setSession] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, sess) => {
      setSession(sess);
    });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      listener.subscription.unsubscribe();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // Protect /resume route
    if (location.pathname === '/resume' && !session) {
      navigate('/login');
    }
  }, [location, session, navigate]);

  async function handleLogout() {
    await supabase.auth.signOut();
    setSession(null);
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-lg shadow-lg' 
          : 'bg-white/60 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="hidden md:flex gap-1">
              <Link to="/" className="group px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 font-semibold transition relative">
                <span className="relative z-10">Home</span>
                <div className="absolute inset-0 bg-blue-50 rounded-lg scale-0 group-hover:scale-100 transition-transform"></div>
              </Link>
              <Link to="/about" className="group px-4 py-2 rounded-lg text-gray-700 hover:text-green-600 font-semibold transition relative">
                <span className="relative z-10">About</span>
                <div className="absolute inset-0 bg-green-50 rounded-lg scale-0 group-hover:scale-100 transition-transform"></div>
              </Link>
              {session && (
                <Link to="/resume" className="group px-4 py-2 rounded-lg text-gray-700 hover:text-purple-600 font-semibold transition relative">
                  <span className="relative z-10">Resume Generator</span>
                  <div className="absolute inset-0 bg-purple-50 rounded-lg scale-0 group-hover:scale-100 transition-transform"></div>
                </Link>
              )}
            </div>

            <div className="hidden md:flex gap-3">
              {!session ? (
                <>
                  <Link to="/login" className="px-4 py-2 text-gray-700 font-semibold hover:text-blue-600 transition">
                    Login
                  </Link>
                  <Link to="/register" className="px-5 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 shadow-lg shadow-blue-500/30 transform hover:scale-105 transition">
                    Register
                  </Link>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 shadow-md transform hover:scale-105 transition"
                >
                  Logout
                </button>
              )}
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className={`md:hidden transition-all duration-300 ${
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="px-4 pt-2 pb-4 space-y-2 bg-white/95 backdrop-blur-lg border-t border-gray-100">
            <Link to="/" className="block px-4 py-2.5 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-semibold transition">
              Home
            </Link>
            <Link to="/about" className="block px-4 py-2.5 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 font-semibold transition">
              About
            </Link>
            {session && (
              <Link to="/resume" className="block px-4 py-2.5 rounded-lg text-gray-700 hover:bg-purple-50 hover:text-purple-600 font-semibold transition">
                Resume Generator
              </Link>
            )}
            {!session ? (
              <>
                <Link to="/login" className="block px-4 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 font-semibold transition">
                  Login
                </Link>
                <Link to="/register" className="block px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold text-center shadow-md">
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2.5 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}