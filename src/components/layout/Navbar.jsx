import { Icon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", id: "scrollspyHero" },
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("scrollspyHero");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* ---------------- ScrollSpy ---------------- */
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      let current = "scrollspyHero";

      sections.forEach((section) => {
        const top = section.offsetTop - 150;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------------- Scroll Handler ---------------- */
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white text-black shadow-lg"
          : "bg-black/30 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src="/Logo.png"
            alt="Softiva Logo"
            className="h-10 md:h-12 transition-transform duration-500 group-hover:scale-110"
          />
          <span className="text-[#1F3C88] font-bold text-xl group-hover:tracking-wider transition-all">
            SOFTIVA
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          {navLinks.map((link) => (
            <li key={link.id} className="relative ">
              <button
                onClick={() => scrollToSection(link.id)}
                className=  {`transition-colors ${
                  activeSection === link.id
                    ? "text-indigo-600"
                    : ""
                } hover:text-indigo-600`}
              >
                {link.name}
              </button>

              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-indigo-600 transition-all duration-300 ${
                  activeSection === link.id ? "w-full" : "w-0"
                }`}
              />
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-[#193c92] text-white px-5 py-2 rounded-lg shadow hover:scale-105 transition"
          >
            Let’s Connect
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className={`w-full text-left transition ${
                    activeSection === link.id
                      ? "text-indigo-600 font-semibold"
                      : "text-gray-700"
                  } hover:text-indigo-600`}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
