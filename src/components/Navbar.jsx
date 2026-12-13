
import { useState } from "react";
import { Gift, Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "#home" },
    { name: "Gifts", path: "#gifts" },
    { name: "Wishes", path: "#wishes" },
    { name: "Jokes", path: "#jokes" },
    { name: "Cards", path: "#cards" },
    { name: "Greeting", path: "#greeting" },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        <Gift size={23} />
        Christmas <span>Surprise</span>
      </a>

      <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
        {links.map((link) => (
          <a
            key={link.path}
            href={link.path}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}

        <a
          href="#surprise"
          className="nav-surprise"
          onClick={() => setMenuOpen(false)}
        >
          Surprise ✨
        </a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
};

export default Navbar;
