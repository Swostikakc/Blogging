import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        className="text-mustard group-hover:rotate-12 transition-transform duration-300"
      >
        <path
          d="M4 20L18 6M18 6H10M18 6V14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-2xl font-semibold text-ink tracking-tight">
        Storyline
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-paper/95 backdrop-blur-sm border-b border-hairline px-6 py-5 sticky top-0 z-50 shadow-sm animate-fade-up">
      <div className="flex justify-between items-center">
        <Logo />

        <button
          className="md:hidden text-ink"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <div className="hidden md:flex items-center gap-6 font-mono text-sm">
          <Link to="/" className="nav-link text-ink">
            Home
          </Link>
          <Link to="/blog" className="nav-link text-ink">
            Blog
          </Link>
          <Link to="/about" className="nav-link text-ink">
            About
          </Link>
          <Link to="/contact" className="nav-link text-ink">
            Contact
          </Link>

          {user ? (
            <>
              <Link to="/dashboard" className="nav-link text-ink">
                Dashboard
              </Link>
              <Link
                to="/create"
                className="bg-ink text-paper px-4 py-2 rounded-sm hover:bg-mustard transition-colors"
              >
                Write
              </Link>
              <span className="text-ink/50">{user.name}</span>
              <button onClick={handleLogout} className="nav-link text-rust">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link text-ink">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-ink text-paper px-4 py-2 rounded-sm hover:bg-mustard transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 font-mono text-sm animate-fade-up">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/blog" onClick={() => setMenuOpen(false)}>
            Blog
          </Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
                Dashboard
              </Link>
              <Link to="/create" onClick={() => setMenuOpen(false)}>
                Write
              </Link>
              <button onClick={handleLogout} className="text-left text-rust">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}>
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
