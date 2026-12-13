import { useState } from "react";
import { motion } from "framer-motion";

const cards = [
  {
    emoji: "🎄",
    title: "Christmas Magic",
    message: "May your Christmas be as magical as the twinkling stars!",
    color: "card-red",
  },
  {
    emoji: "⛄",
    title: "Winter Wishes",
    message: "Sending you snowflakes of joy and a season full of smiles!",
    color: "card-blue",
  },
  {
    emoji: "🎅",
    title: "Santa's Greetings",
    message: "Ho Ho Ho! Santa wishes you a wonderful Christmas!",
    color: "card-green",
  },
  {
    emoji: "⭐",
    title: "A Little Sparkle",
    message: "May your dreams shine brighter than the Christmas lights!",
    color: "card-purple",
  },
];

const Cards = () => {
  const [opened, setOpened] = useState([]);

  const toggleCard = (index) => {
    setOpened((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  return (
    <main className="page-container">
      <div className="section-heading page-heading">
        <span className="section-label">A MESSAGE FROM THE HEART</span>
        <h1>Christmas Cards 💌</h1>
        <p>Tap a card to turn it over and discover its hidden message.</p>
      </div>

      <div className="cards-grid">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            className="card-scene"
            whileHover={{ y: -8 }}
          >
            <motion.button
              className={`christmas-card ${card.color} ${
                opened.includes(index) ? "card-opened" : ""
              }`}
              onClick={() => toggleCard(index)}
              animate={{ rotateY: opened.includes(index) ? 180 : 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="card-front">
                <span className="card-emoji">{card.emoji}</span>
                <h2>Merry Christmas</h2>
                <span>Tap to open ✨</span>
              </div>

              <div className="card-back">
                <span className="card-emoji">{card.emoji}</span>
                <h3>{card.title}</h3>
                <p>{card.message}</p>
                <span>With love ❤️</span>
              </div>
            </motion.button>
          </motion.div>
        ))}
      </div>
    </main>
  );
};

export default Cards;