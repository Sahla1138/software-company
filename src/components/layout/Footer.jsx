import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl my-10 mx-auto px-4 py-12 grid gap-8 md:grid-cols-4">

        <div>
          <h2 className="text-xl font-bold text-white mb-3">Softiva</h2>
          <p className="text-sm">
            We build modern web & mobile solutions to help businesses grow.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Web Development</li>
            <li>Mobile Apps</li>
            <li>UI/UX Design</li>
            <li>Cloud Solutions</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <p className="text-sm">📍 India</p>
          <p className="text-sm">📧 info@softiva.com</p>
          <p className="text-sm">📞 +91 98765 43210</p>
        </div>
      </div>

      <div className="border-t border-gray-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} Softiva. All rights reserved.
      </div>
    </footer>
  );
}
