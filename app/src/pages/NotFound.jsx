import { motion } from "framer-motion";

import { Link } from "react-router-dom";

function NotFound() {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}

      animate={{
        opacity: 1,
      }}

      className="flex min-h-screen flex-col items-center justify-center gap-8 bg-white px-6 text-center text-black dark:bg-neutral-950 dark:text-white"
    >
      <h1 className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-8xl font-black text-transparent">
        404
      </h1>

      <p className="max-w-xl text-xl text-neutral-400">
        The page you are looking for does not exist
        or may have been moved.
      </p>

      <Link
        to="/"
        className="rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 text-lg font-bold transition hover:scale-105"
      >
        Back To Home
      </Link>
    </motion.div>
  );
}

export default NotFound;