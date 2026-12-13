import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw, Heart } from "lucide-react";

const wishes = [
  "May your home be filled with warmth, your heart with love, and your days with happiness. Merry Christmas!",
  "May the magic of Christmas bring endless joy and beautiful memories into your life!",
  "Wishing you a season filled with laughter, love, peace and wonderful surprises!",
  "May every little Christmas light remind you that brighter days are always ahead!",
  "May your Christmas sparkle with happiness and your New Year shine with possibilities!",
  "Sending you warm hugs, sweet memories and lots of Christmas magic!",
  "May you find happiness in little things and magic in every moment. Merry Christmas!",
];

const Wishes = () => {
  const [wish, setWish] = useState(wishes[0]);
  const [count, setCount] = useState(0);

  const generateWish = () => {
    let randomWish;

    do {
      randomWish = wishes[Math.floor(Math.random() * wishes.length)];
    } while (randomWish === wish && wishes.length > 1);

    setWish(randomWish);
    setCount(count + 1);
  };

  return (
    <main className="page-container centered-page">
      <div className="section-heading page-heading">
        <span className="section-label">A LITTLE LOVE FROM SANTA</span>
        <h1>Christmas Wishes 💌</h1>
        <p>Click the button and receive a special Christmas wish.</p>
      </div>

      <motion.div
        className="wish-card"
        key={wish}
        initial={{ opacity: 0, scale: 0.85, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
      >
        <div className="wish-decoration">🎄</div>
        <Sparkles className="wish-sparkle" />
        <span className="section-label">YOUR CHRISTMAS MESSAGE</span>
        <h2>Merry Christmas!</h2>
        <p>{wish}</p>
        <Heart className="wish-heart" fill="currentColor" />
      </motion.div>

      <button className="primary-btn" onClick={generateWish}>
        <RefreshCw size={18} /> Generate Another Wish
      </button>

      <p className="small-note">You have discovered {count} wishes ✨</p>
    </main>
  );
};

export default Wishes;