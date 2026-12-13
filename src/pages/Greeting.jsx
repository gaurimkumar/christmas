import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Gift } from "lucide-react";

const Greeting = () => {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState(false);

  const createGreeting = (e) => {
    e.preventDefault();

    if (name.trim()) {
      setGreeting(true);
    }
  };

  return (
    <main className="page-container centered-page">
      <div className="section-heading page-heading">
        <span className="section-label">MADE JUST FOR YOU</span>
        <h1>Your Christmas Greeting ❤️</h1>
        <p>Enter your name and receive a personalized Christmas message.</p>
      </div>

      {!greeting ? (
        <motion.form
          className="greeting-form"
          onSubmit={createGreeting}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="greeting-icon">💌</div>
          <label htmlFor="visitorName">What should we call you?</label>
          <input
            id="visitorName"
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <button type="submit" className="primary-btn">
            Create My Greeting <Sparkles size={18} />
          </button>
        </motion.form>
      ) : (
        <motion.div
          className="personal-greeting"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="greeting-decoration">🎄</div>
          <Heart fill="currentColor" className="greeting-heart" />
          <span className="section-label">A SPECIAL MESSAGE FOR</span>
          <h2>{name}!</h2>
          <h3>Merry Christmas! 🎅</h3>
          <p>
            May your days be filled with laughter, your heart with love,
            and your life with beautiful surprises. Wishing you the happiest
            Christmas ever!
          </p>
          <div className="greeting-decoration">🎁 ✨ ⭐</div>

          <button
            className="secondary-btn"
            onClick={() => {
              setGreeting(false);
              setName("");
            }}
          >
            Create Another Greeting <Gift size={17} />
          </button>
        </motion.div>
      )}
    </main>
  );
};

export default Greeting;