import {
  motion,
} from "framer-motion";

function MagneticButton({
  children,
}) {
  return (
    <motion.button
      whileHover={{
        scale: 1.001,
      }}

      whileTap={{
        scale: 0.95,
      }}

      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 font-bold text-white"
    >
      <span className="relative z-10">
        {children}
      </span>

      <motion.div
        initial={{
          x: "-100%",
        }}

        whileHover={{
          x: "100%",
        }}

        transition={{
          duration: 0.7,
        }}

        className="absolute inset-0 bg-white/20"
      />
    </motion.button>
  );
}

export default MagneticButton;