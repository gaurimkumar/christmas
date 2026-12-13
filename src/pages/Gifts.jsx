import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, X, Sparkles } from "lucide-react";

const gifts = [
  {
    color: "red",
    emoji: "❤️",
    title: "A Gift of Love",
    message: "May your heart always be surrounded by love and kindness!",
  },
  {
    color: "gold",
    emoji: "⭐",
    title: "A Gift of Happiness",
    message: "May every day bring you a new reason to smile!",
  },
  {
    color: "green",
    emoji: "🎄",
    title: "A Gift of Hope",
    message: "May your dreams grow brighter with every passing day!",
  },
  {
    color: "blue",
    emoji: "❄️",
    title: "A Gift of Peace",
    message: "Wishing you peaceful moments and beautiful memories!",
  },
  {
    color: "purple",
    emoji: "✨",
    title: "A Gift of Magic",
    message: "May your life be filled with wonderful little surprises!",
  },
  {
    color: "pink",
    emoji: "💝",
    title: "A Gift of Friendship",
    message: "May you always have special people by your side!",
  },
];

const Gifts = () => {
  const [openedGift, setOpenedGift] = useState(null);

  return (
    <main className="page-container">
      <div className="section-heading page-heading">
        <span className="section-label">A PRESENT JUST FOR YOU</span>
        <h1>Choose Your Christmas Gift 🎁</h1>
        <p>Every box has a little message waiting to be discovered.</p>
      </div>

      <div className="gift-grid">
        {gifts.map((gift, index) => (
          <motion.button
            key={gift.title}
            className="gift-card"
            onClick={() => setOpenedGift(gift)}
            whileHover={{ y: -10, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <div className={`gift-box ${gift.color}`}>
              <span className="gift-bow">🎀</span>
              <span className="gift-box-emoji">🎁</span>
            </div>
            <h3>Gift {index + 1}</h3>
            <span className="open-label">CLICK TO OPEN</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {openedGift && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenedGift(null)}
          >
            <motion.div
              className="gift-modal"
              initial={{ scale: 0.5, y: 50, rotate: -5 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setOpenedGift(null)}
              >
                <X />
              </button>

              <div className="modal-emoji">{openedGift.emoji}</div>
              <Sparkles className="modal-sparkle" />
              <h2>{openedGift.title}</h2>
              <p>{openedGift.message}</p>
              <button
                className="primary-btn"
                onClick={() => setOpenedGift(null)}
              >
                Thank You! <HeartIcon />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

const HeartIcon = () => <span>❤️</span>;

export default Gifts;