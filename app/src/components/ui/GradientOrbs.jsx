import {
  motion,
} from "framer-motion";

function GradientOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">

      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}

        transition={{
          duration: 20,
          repeat: Infinity,
        }}

        className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}

        transition={{
          duration: 25,
          repeat: Infinity,
        }}

        className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-3xl"
      />
    </div>
  );
}

export default GradientOrbs;