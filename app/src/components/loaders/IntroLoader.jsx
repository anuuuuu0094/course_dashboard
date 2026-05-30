import { motion } from "framer-motion";

import {
  loaderContainer,
  loaderText,
} from "../../animations/loaderVariants";

function IntroLoader() {
  return (
    <motion.div
      variants={loaderContainer}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-50 overflow-hidden bg-black"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Content */}
      <div className="relative flex h-full flex-col items-center justify-center">

        <motion.h1
          variants={loaderText}
          className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-7xl font-black text-transparent md:text-8xl"
        >
          CourseHub
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-lg tracking-[0.3em] text-neutral-400"
        >
          BUILD YOUR FUTURE
        </motion.p>

        {/* Loading Bar */}
        <div className="mt-12 h-2 w-72 overflow-hidden rounded-full bg-white/10">

          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "linear",
            }}
            className="h-full w-1/2 bg-gradient-to-r from-cyan-400 to-purple-500"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default IntroLoader;