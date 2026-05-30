import { motion } from "framer-motion";

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center">

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear",
        }}
        className="h-20 w-20 rounded-full border-4 border-cyan-400 border-t-transparent"
      />
    </div>
  );
}

export default PageLoader;