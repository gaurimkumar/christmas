import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles, RefreshCw } from "lucide-react";

const surprises = [
  "You deserve all the happiness in the world. Keep smiling! ❤️",
  "May your Christmas be full of magical moments and beautiful memories! 🎄",
  "Santa says you are one of the most wonderful people around! 🎅",
  "Sending you a thousand hugs and a million reasons to smile! 💝",
  "May your dreams come true and your heart stay full of joy! ⭐",
];

const Surprise = () => {
  const [opened, setOpened] = useState(false);
  const [message, setMessage] = useState("");

  const openGift = () => {
    const random =
      surprises[Math.floor(Math.random() * surprises.length)];

    setMessage(random);
    setOpened(true);
  };

  const anotherSurprise = () => {
    let random;

    do {
      random = surprises[Math.floor(Math.random() * surprises.length)];
    } while (random === message && surprises.length > 1);

    setMessage(random);
  };

  const confetti = Array.from({ length: 35 });

  return (
    <main className="page-container centered-page surprise-page">
      <div className="section-heading page-heading">
        <span className="section-label">ONE LAST THING...</span>
        <h1>Your Special Surprise! ✨</h1>
        <p>There is something special waiting inside this gift.</p>
      </div>

      {!opened ? (
        <motion.button
          className="big-gift"
          onClick={openGift}
          whileHover={{ scale: 1.08, rotate: 4 }}
          whileTap={{ scale: 0.9 }}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <span className="big-gift-bow">🎀</span>
          <Gift size={110} strokeWidth={1.2} />
          <span className="gift-click-text">CLICK TO OPEN</span>
        </motion.button>
      ) : (
        <AnimatePresence>
          <motion.div
            className="surprise-result"
            initial={{ opacity: 0, scale: 0.3, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
          >
            <div className="confetti-area">
              {confetti.map((_, index) => (
                <motion.span
                  key={index}
                  className="confetti"
                  initial={{ y: 0, x: 0, opacity: 1, rotate: 0 }}
                  animate={{
                    y: -180 - (index % 5) * 25,
                    x: (index % 2 === 0 ? 1 : -1) * (30 + index * 3),
                    opacity: 0,
                    rotate: 360,
                  }}
                  transition={{ duration: 2, delay: index * 0.025 }}
                  style={{
                    left: `${(index * 17) % 100}%`,
                    background:
                      ["#d7b77a", "#e84b5b", "#2d9a67", "#ffffff"][
                        index % 4
                      ],
                  }}
                />
              ))}
            </div>

            <div className="result-emoji">🎉</div>
            <Sparkles className="result-sparkle" />
            <h2>Merry Christmas!</h2>
            <p>{message}</p>

            <button className="primary-btn" onClick={anotherSurprise}>
              <RefreshCw size={18} /> Another Surprise
            </button>
          </motion.div>
        </AnimatePresence>
      )}

      {!opened && <p className="small-note">Go on... open your present! 🎁</p>}

      {opened && (
        <button
          className="text-btn"
          onClick={() => {
            setOpened(false);
            setMessage("");
          }}
        >
          Open another gift
        </button>
      )}
    </main>
  );
};

export default Surprise;