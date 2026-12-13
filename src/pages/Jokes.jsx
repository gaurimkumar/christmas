import { useState } from "react";
import { motion } from "framer-motion";
import { Laugh, RefreshCw, Snowflake } from "lucide-react";

const jokes = [
  {
    question: "What do snowmen eat for breakfast?",
    answer: "Frosted Flakes!",
  },
  {
    question: "What do you call Santa when he stops moving?",
    answer: "Santa Pause!",
  },
  {
    question: "Why was the Christmas tree so bad at knitting?",
    answer: "Because it kept dropping its needles!",
  },
  {
    question: "What do elves learn at school?",
    answer: "The elf-abet!",
  },
  {
    question: "What do you get if you cross a snowman and a dog?",
    answer: "Frostbite!",
  },
  {
    question: "Why did Santa go to music school?",
    answer: "To improve his wrapping skills!",
  },
  {
    question: "What is every elf's favourite type of music?",
    answer: "Wrap music!",
  },
];

const Jokes = () => {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const nextJoke = () => {
    setIndex((index + 1) % jokes.length);
    setShowAnswer(false);
  };

  return (
    <main className="page-container centered-page">
      <div className="section-heading page-heading">
        <span className="section-label">SANTA'S COMEDY CORNER</span>
        <h1>Christmas Giggles! 😂</h1>
        <p>A little Christmas laughter makes everything brighter.</p>
      </div>

      <motion.div
        className="joke-card"
        key={index}
        initial={{ opacity: 0, rotateY: 90 }}
        animate={{ opacity: 1, rotateY: 0 }}
      >
        <div className="joke-icon"><Laugh size={40} /></div>
        <span className="section-label">CHRISTMAS JOKE #{index + 1}</span>
        <h2>{jokes[index].question}</h2>

        {showAnswer ? (
          <motion.div
            className="joke-answer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>🎅 The answer is...</span>
            <h3>{jokes[index].answer}</h3>
          </motion.div>
        ) : (
          <button
            className="secondary-btn"
            onClick={() => setShowAnswer(true)}
          >
            Reveal the Punchline
          </button>
        )}
      </motion.div>

      <button className="primary-btn" onClick={nextJoke}>
        <RefreshCw size={18} /> Next Joke
      </button>

      <p className="small-note">
        <Snowflake size={14} /> Keep smiling this Christmas!
      </p>
    </main>
  );
};

export default Jokes;