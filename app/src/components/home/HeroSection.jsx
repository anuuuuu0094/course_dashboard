import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MagneticButton from "../ui/MagneticButton";

function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      
      {/* Background Gradient */}
      <motion.div
  animate={{
    y: [0, -20, 0],
  }}

  transition={{
    duration: 6,
    repeat: Infinity,
  }}

  className="absolute left-0 top-0 h-96 w-96 rounded-full bg-purple-600/30 blur-3xl"
/>

<motion.div
  animate={{
    y: [0, 20, 0],
  }}

  transition={{
    duration: 8,
    repeat: Infinity,
  }}

  className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
/>

      <div className="mx-auto max-w-6xl text-center">

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mx-auto mb-10 max-w-2xl text-base text-neutral-400 sm:text-lg md:text-8xl"
        >
          Learn Smarter
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}
            Build Faster
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-lg text-neutral-400 md:text-xl"
        >
          Explore premium development courses, track learning
          progress, and build your dream tech career.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <Link
            to="/courses"
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-0 text-lg font-semibold transition hover:scale-105"
          >
            <MagneticButton>
                Explore Courses
            </MagneticButton>
          </Link>

          <button className="rounded-xl border border-white/100 px-8 py-4 text-lg font-semibold backdrop-blur-lg transition hover:bg-neutral-600">
            Watch Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;