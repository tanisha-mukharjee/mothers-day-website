import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Code2 } from "lucide-react";
import mom1 from "./assets/mom1.jpg";
import mom2 from "./assets/mom2.jpg";
import mom3 from "./assets/mom3.jpg";

export default function MothersDayWebsite() {
  const [showSurprise, setShowSurprise] = useState(false);

  const reasons = [
    "You always believe in me ❤️",
    "You make every difficult day feel easier ✨",
    "You support my dreams no matter what 💕",
    "You are my safest place 🌸",
    "You taught me strength and kindness 💖",
    "You are my real-life superhero 👩‍👧",
  ];

  useEffect(() => {
    // Soft background music (optional): uncomment and add /public/music.mp3
    // const audio = new Audio('/music.mp3');
    // audio.volume = 0.2;
    // audio.play().catch(() => {});
  }, []);

  const floatingHearts = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: 3 + Math.random() * 6,
    size: 16 + Math.random() * 24,
    delay: Math.random() * 4,
  }));

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 text-gray-700 relative">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -left-20 w-96 h-96 bg-pink-300/30 rounded-full blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/3 -right-20 w-[30rem] h-[30rem] bg-rose-300/25 rounded-full blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 left-1/4 w-[28rem] h-[28rem] bg-purple-300/20 rounded-full blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, -40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingHearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute text-pink-400/50"
            initial={{ opacity: 0, y: 40 }}
            animate={{
              opacity: [0, 0.8, 0],
              y: [40, -220],
              rotate: [0, 20, -20, 0],
            }}
            transition={{
              duration: heart.duration,
              repeat: Infinity,
              delay: heart.delay,
              ease: 'linear',
            }}
            style={{
              left: heart.left,
              top: heart.top,
              fontSize: heart.size,
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative z-10 px-6 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto bg-white/60 backdrop-blur-2xl border border-white/40 shadow-2xl rounded-[3rem] p-8 md:p-14 text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="text-7xl mb-6"
          >
            💐
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent leading-tight">
            Happy Mother's Day
          </h1>

          <p className="mt-6 text-xl md:text-2xl leading-relaxed text-gray-600 max-w-3xl mx-auto">
            To the woman who turned every obstacle into strength and every dream into a possibility.
          </p>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onClick={() =>
              document
                .getElementById('message')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-pink-500 text-white text-lg font-semibold shadow-lg shadow-pink-300/50"
          >
            <Heart className="w-5 h-5" fill="currentColor" />
            Open My Heart
          </motion.button>
        </motion.div>
      </section>

      {/* Main Message */}
      <section id="message" className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="bg-white/60 backdrop-blur-2xl rounded-[2.5rem] p-8 md:p-10 shadow-xl border border-white/40"
          >
            <h2 className="text-4xl font-bold text-pink-500 mb-6">Dear Mom 💕</h2>
            <p className="text-lg leading-9 text-gray-600">
              Thank you for every silent sacrifice, every sleepless night, and every prayer you made for me.
              <br /><br />
              Behind every exam, every project, and every achievement in my life, your love has always been the strongest foundation.
              <br /><br />
              As an engineering student, I learn how systems work — and I know that my life runs successfully because of you.
              <br /><br />
              No programming language can fully express how much I love you. ❤️
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="bg-white/60 backdrop-blur-2xl rounded-[2.5rem] p-8 shadow-xl border border-white/40"
          >
            <div className="text-center mb-6">
              <Code2 className="w-12 h-12 mx-auto text-rose-500 mb-3" />
              <h3 className="text-3xl font-bold text-rose-500">mom.exe</h3>
            </div>

            <div className="bg-gray-950 rounded-3xl p-6 font-mono text-green-400 text-sm md:text-base leading-8 shadow-inner">
              <p>&gt; initializing unconditional love...</p>
              <p>&gt; loading support system...</p>
              <p>&gt; fixing every bad day...</p>
              <p>&gt; compiling dreams...</p>
              <p>&gt; status: BEST MOM EVER ❤️</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reasons Grid */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-pink-500 mb-14"
          >
            Reasons Why You're Amazing ✨
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="bg-white/60 backdrop-blur-2xl border border-white/40 rounded-[2rem] p-8 shadow-lg"
              >
                <Sparkles className="w-10 h-10 mx-auto text-pink-500 mb-5" />
                <p className="text-lg font-medium leading-8">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Memory Gallery */}
      <section className="relative z-10 px-6 py-20">
      <div className="grid md:grid-cols-3 gap-6">
  {[mom1, mom2, mom3].map((photo, index) => (
    <motion.div
      key={index}
      whileHover={{ scale: 1.04 }}
      className="overflow-hidden rounded-[2rem] bg-white/60 backdrop-blur-2xl border border-white/40 shadow-lg"
    >
      <div className="w-full h-72 bg-white flex items-center justify-center">
        <img
          src={photo}
          alt={`Memory ${index + 1}`}
          className="max-w-full max-h-full object-contain"
        />
      </div>
    </motion.div>
  ))}
</div>
      </section>

      {/* Surprise */}
      <section className="relative z-10 px-6 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowSurprise(true)}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-semibold shadow-xl"
          >
            Click for a Surprise 🎁
          </motion.button>

          {showSurprise && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mt-10 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-[2.5rem] p-10 shadow-2xl"
            >
              <div className="text-6xl mb-4">❤️</div>
              <h3 className="text-4xl font-bold mb-6">I Love You Mom</h3>
              <p className="text-xl leading-10">
                No matter where life takes me, you will always be my greatest blessing,
                my strongest support, and the heart of my world.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-10 text-gray-500 text-lg">
        Built with Love by Your Engineer Child 👩‍💻💖
      </footer>
    </div>
  );
}
