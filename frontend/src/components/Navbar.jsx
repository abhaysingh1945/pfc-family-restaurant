import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

function Navbar() {
  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="bg-red-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Link to="/" onClick={closeMenu}>
          <h1 className="text-3xl font-bold tracking-wide hover:text-yellow-300 transition">
            🍗 PFC Restaurant
          </h1>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-lg font-medium">

          <li>
            <Link to="/" className="hover:text-yellow-300 transition">
              Home
            </Link>
          </li>

          <li>
            <a href="#about" className="hover:text-yellow-300 transition">
              About
            </a>
          </li>

          <li>
            <a href="#menu" className="hover:text-yellow-300 transition">
              Menu
            </a>
          </li>

          <li>
            <a href="#gallery" className="hover:text-yellow-300 transition">
              Gallery
            </a>
          </li>

          <li>
            <Link
              to="/book-table"
              className="hover:text-yellow-300 transition"
            >
              Book Table
            </Link>
          </li>

          <li>
            <a href="#contact" className="hover:text-yellow-300 transition">
              Contact
            </a>
          </li>

          <li>
            <Link
              to="/cart"
              className="bg-white text-red-600 px-4 py-2 rounded-full font-bold hover:bg-yellow-300 hover:text-black transition"
            >
              🛒 {cart.length}
            </Link>
          </li>

        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-red-700">

          <ul className="flex flex-col items-center gap-6 py-6 text-lg">

            <li>
              <Link to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li>
              <a href="#about" onClick={closeMenu}>
                About
              </a>
            </li>

            <li>
              <a href="#menu" onClick={closeMenu}>
                Menu
              </a>
            </li>

            <li>
              <a href="#gallery" onClick={closeMenu}>
                Gallery
              </a>
            </li>

            <li>
              <Link to="/book-table" onClick={closeMenu}>
                Book Table
              </Link>
            </li>

            <li>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </li>

            <li>
              <Link
                to="/cart"
                onClick={closeMenu}
                className="bg-white text-red-600 px-5 py-2 rounded-full font-bold hover:bg-yellow-300 hover:text-black transition"
              >
                🛒 Cart ({cart.length})
              </Link>
            </li>

          </ul>

        </div>
      )}
    </nav>
  );
}

export default Navbar;