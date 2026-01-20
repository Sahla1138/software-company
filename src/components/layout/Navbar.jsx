import { useState } from "react";
import { Link,useNavigate,useLocation } from "react-router-dom";


export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
   
  ];

  const navigate = useNavigate();
  const location = useLocation();



  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
  <Link to="/" className="flex items-center gap-2 group">
  <img
    src="/Logo.png"
    alt="Softiva Logo"
    className="
      h-10 md:h-12 w-auto
      transition-transform duration-700 ease-out
      group-hover:scale-110
      animate-logo
    "
  />
  <span
    className="
      text-[#1F3C88] font-bold text-xl
      transition-all duration-500
      group-hover:tracking-wider
    "
  >
    SOFTIVA
  </span>
</Link>


  <ul className="hidden md:flex space-x-8 font-medium">
  {navLinks.map((link) => {
    const isActive = location.pathname === link.path;

    return (
      <li key={link.name} className="relative">
        <span
          onMouseEnter={() => navigate(link.path)}
          className={`
            cursor-pointer
            transition-colors duration-300
            ${isActive ? "text-indigo-600" : "text-gray-700"}
            hover:text-indigo-600
          `}
        >
          {link.name}
        </span>

        {/* Animated Active Indicator */}
        <span
          className={`
            absolute left-0 -bottom-1 h-[2px] bg-indigo-600
            transition-all duration-300 ease-out
            ${isActive ? "w-full" : "w-0"}
          `}
        />
      </li>
    );
  })}
</ul>


        {/* CTA Button */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="bg-[#193c92] backdrop-blur-md
                 text-white shadow-lg hover:bg-indigo-700 transition
                 border border-white/40 hover:scale-105  px-5 py-2 rounded-lg"
          >
            Let's Connect
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="block text-gray-700 hover:text-indigo-600"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <Link
              to="/contact"
              className="bg-[#193c92] backdrop-blur-md
                 text-white shadow-lg hover:bg-indigo-700 transition
                 border border-white/40 hover:scale-105  px-5 py-2 rounded-lg"
            >
              Let's Connect
            </Link>
          </ul>
        </div>
      )}
    </header>
  );
}
