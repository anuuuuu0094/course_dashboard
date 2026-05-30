import { motion } from "framer-motion";

function DeveloperVision() {
  return (
    <section className="px-6 py-10">

      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        viewport={{
          once: true,
        }}

        className="glass-card mx-auto max-w-7xl rounded-[40px] p-8 text-center"
      >
        <h2 className="mb-8 text-5xl font-black">
          Developer Vision
        </h2>

        <p className="mx-auto max-w-6xl text-xl leading-relaxed text-neutral-400">
          CourseHub was designed not just as a learning
          platform but as a showcase of advanced
          frontend engineering, premium UI/UX design,
          scalable React architecture, and immersive
          animation systems.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

          <span className="rounded-full bg-cyan-500/20 px-6 py-3 text-cyan-300">
            React Architecture
          </span>

          <span className="rounded-full bg-purple-500/20 px-6 py-3 text-purple-300">
            Motion Design
          </span>

          <span className="rounded-full bg-cyan-500/20 px-6 py-3 text-cyan-300">
            Scalable UI
          </span>

          <span className="rounded-full bg-purple-500/20 px-6 py-3 text-purple-300">
            Premium UX
          </span>
        </div>
      </motion.div>
    </section>
  );
}

export default DeveloperVision;