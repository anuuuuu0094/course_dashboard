import { motion } from "framer-motion";

const particles = Array.from(
  { length: 20 },
  (_, index) => index
);

function FloatingParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

      {particles.map((particle) => (
        <motion.div
          key={particle}
          animate={{
            y: [
              0,
              -100,
              0,
            ],

            x: [
              0,
              50,
              0,
            ],
          }}
          transition={{
            duration: 10 + particle,
            repeat: Infinity,
          }}
          className="absolute h-3 w-3 rounded-full bg-cyan-400/20 blur-sm"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

export default FloatingParticles;