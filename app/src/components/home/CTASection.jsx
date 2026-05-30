import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function CTASection() {
  return (
    <div className="flex , justify-center">
    <section className="px-9 py-10">
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="mx-auto max-w-9xl rounded-[20px] border border-white/10 bg-gradient-to-r from-purple-700/40 to-cyan-600/30 p-5 text-center backdrop-blur-2xl"
      >
        <h2 className="mb-6 text-5xl font-black">
          Start Your Learning Journey Today
        </h2>

        <p className="mx-auto mb-10 max-w-6xl text-lg text-neutral-400 py-1">
          Build real-world skills with modern courses and
          premium learning experience.
        </p>

        <Link to={`/courses`}>
        <button className="rounded-2xl bg-white px-10 py-5 text-lg font-bold text-black transition hover:scale-105">
          Get Started
        </button>
        </Link>
      </motion.div>
    </section>
    </div>
  );
}

export default CTASection;