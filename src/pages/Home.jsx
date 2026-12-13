
import { motion } from "framer-motion";
import { Gift, Sparkles, ArrowRight, Star } from "lucide-react";

const Home = () => {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles size={16} /> A LITTLE CHRISTMAS MAGIC
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Unwrap the
            <span> Magic of Christmas</span>
          </motion.h1>

          <p>
            A little surprise, a little laughter and a whole lot of Christmas
            happiness. Your magical experience starts here!
          </p>

          <a href="#gifts" className="primary-btn">
            Open Your Gifts <Gift size={19} />
          </a>

          <div className="hero-note">
            <Star size={15} fill="currentColor" />
            Every gift holds a little surprise!
          </div>
        </div>

        <motion.div
          className="hero-gift"
          animate={{ y: [0, -18, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <div className="gift-glow"></div>
          <div className="gift-emoji">🎁</div>
          <div className="home-christmas-tree">🎄</div>
          <div className="home-santa">🎅🏻</div>

          <motion.div
            className="gift-sparkle sparkle-one"
            animate={{ scale: [1, 1.5, 1], rotate: 180 }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨
          </motion.div>

          <motion.div
            className="gift-sparkle sparkle-two"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            ⭐
          </motion.div>

          <div className="gift-caption">Your surprise awaits!</div>
        </motion.div>
      </section>

      {/* FEATURE SECTION */}
      <section className="welcome-section">
        <div className="section-heading">
          <span className="section-label">LET THE MAGIC BEGIN</span>
          <h2>What would you like to discover?</h2>
          <p>Choose an experience and make this Christmas special.</p>
        </div>

        <div className="feature-grid">

          <a href="#gifts" className="feature-card">
            <div className="feature-icon">🎁</div>
            <h3>Open a Gift</h3>
            <p>Choose a wrapped present and reveal what's inside.</p>
            <span>Explore gifts <ArrowRight size={16} /></span>
          </a>

          <a href="#wishes" className="feature-card">
            <div className="feature-icon">💌</div>
            <h3>Christmas Wishes</h3>
            <p>Discover a heartwarming Christmas wish.</p>
            <span>Get a wish <ArrowRight size={16} /></span>
          </a>

          <a href="#jokes" className="feature-card">
            <div className="feature-icon">🎅</div>
            <h3>Santa's Jokes</h3>
            <p>Enjoy some cheerful Christmas jokes and laughter.</p>
            <span>Tell me a joke <ArrowRight size={16} /></span>
          </a>

          <a href="#cards" className="feature-card">
            <div className="feature-icon">🎄</div>
            <h3>Christmas Cards</h3>
            <p>Open beautiful cards with hidden festive messages.</p>
            <span>View cards <ArrowRight size={16} /></span>
          </a>

          <a href="#greeting" className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Personal Greeting</h3>
            <p>Create a Christmas greeting with your name.</p>
            <span>Create greeting <ArrowRight size={16} /></span>
          </a>

          <a href="#surprise" className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Special Surprise</h3>
            <p>Ready for one final magical Christmas surprise?</p>
            <span>Discover now <ArrowRight size={16} /></span>
          </a>

        </div>
      </section>
    </main>
  );
};

export default Home;
