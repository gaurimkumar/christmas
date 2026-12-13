import { Link } from "react-router-dom";
import { Heart, Gift } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <Link to="/" className="footer-brand">
        <Gift size={21} /> Christmas Surprise
      </Link>

      <p>May your Christmas be filled with magic, love and happiness.</p>

      <div className="footer-bottom">
        Made with <Heart size={14} fill="currentColor" /> and Christmas magic
      </div>
    </footer>
  );
};

export default Footer;