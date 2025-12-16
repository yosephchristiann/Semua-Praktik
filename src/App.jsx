import { motion } from "framer-motion";
import "./App.css";

const praktikList = [
  { title: "Praktik 1", url: "https://yosephchristiann.github.io/praktik-1/" },
  { title: "Praktik 2", url: "https://yosephchristiann.github.io/praktik-2/" },
  { title: "Praktik 3", url: "https://yosephchristiann.github.io/praktik-3/" },
  { title: "Praktik 4", url: "https://yosephchristiann.github.io/praktik-4/" },
  { title: "Praktik 5", url: "https://yosephchristiann.github.io/praktik-5/" },
  { title: "Praktik 6", url: "https://yosephchristiann.github.io/praktik-6/" },
  { title: "Praktik 7", url: "https://yosephchristiann.github.io/praktik-7/" },
  { title: "Praktik 8", url: "https://yosephchristiann.github.io/praktik-8/" },
  { title: "Praktik 9", url: "https://yosephchristiann.github.io/praktik-9/" },
  { title: "Praktik 10", url: "https://yosephchristiann.github.io/praktik-10/" },
  { title: "Praktik 11", url: "https://yosephchristiann.github.io/praktik-11/" },
  { title: "Praktik 12", url: "https://yosephchristiann.github.io/praktik-12/" },
  { title: "Praktik 13", url: "https://yosephchristiann.github.io/praktik-13/" },
  { title: "Praktik 14", url: "https://praktikum-14.vercel.app/" }

];

export default function App() {
  return (
    <div className="app-container">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="app-header"
      >
        <h1>Praktikum Pengembangan Web Modern</h1>
        <p>Yoseph Christian Sitanggang – 4233550015</p>
      </motion.div>

      <div className="card-grid">
        {praktikList.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className="card"
          >
            <div>
              <h3>{item.title}</h3>
              <p>Klik untuk melihat hasil praktik React</p>
            </div>

            <button
              className="btn"
              onClick={() => window.open(item.url, "_blank")}
            >
              Buka Praktik
            </button>
          </motion.div>
        ))}
      </div>

      <footer className="app-footer">
        2025 | Praktikum React | Pengembangan Web Modren
      </footer>
    </div>
  );
}
