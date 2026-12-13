
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Snowfall from "./components/Snowfall";

import Home from "./pages/Home";
import Gifts from "./pages/Gifts";
import Wishes from "./pages/Wishes";
import Jokes from "./pages/Jokes";
import Cards from "./pages/Cards";
import Surprise from "./pages/Surprise";
import Greeting from "./pages/Greeting";

function App() {
  return (
    <>
      <Snowfall />
      <Navbar />

      <div>
        <section id="home"><Home /></section>
        <section id="gifts"><Gifts /></section>
        <section id="wishes"><Wishes /></section>
        <section id="jokes"><Jokes /></section>
        <section id="cards"><Cards /></section>
        <section id="surprise"><Surprise /></section>
        <section id="greeting"><Greeting /></section>
      </div>

      <Footer />
    </>
  );
}

export default App;
