import { motion } from "framer-motion";

function AboutHero() {
  return (
    <section className="relative overflow-hidden px-6 py-32">

      {/* Glow Background */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-10xl text-center">

        <motion.h1
          initial={{
            opacity: 0,
            y: 50,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.8,
          }}

          className="mb-8 text-5xl font-black leading-tight sm:text-6xl md:text-7xl"
        >
          About
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}
            CourseHub
          </span>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}

          animate={{
            opacity: 1,
          }}

          transition={{
            delay: 0.4,
          }}

          className="mx-auto max-w-9xl text-lg leading-relaxed text-neutral-400 sm:text-xl "
        >
          A premium modern learning dashboard designed
          to help developers explore courses, track
          learning, and build industry-level skills
          with futuristic user experience.
        </motion.p>
      </div>
    </section>
  );
}

export default AboutHero;