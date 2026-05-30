import { motion } from "framer-motion";

function MissionSection() {
  return (
    <section className="px-6 py-20">

      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:items-center">

        {/* Left */}
        <motion.div
          initial={{
            opacity: 0,
            x: -50,
          }}

          whileInView={{
            opacity: 1,
            x: 0,
          }}

          viewport={{
            once: true,
          }}
        >
          <h2 className="mb-8 text-5xl font-black">
            Our Mission
          </h2>

          <div className="space-y-6 text-lg leading-relaxed text-neutral-400">

            <p>
              We believe learning should feel modern,
              interactive, and inspiring instead of
              boring and outdated.
            </p>

            <p>
              CourseHub is built to create a premium
              learning experience using modern frontend
              technologies and immersive UI design.
            </p>

            <p>
              The goal is to combine performance,
              animations, scalability, and clean user
              experience into one futuristic platform.
            </p>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{
            opacity: 0,
            x: 50,
          }}

          whileInView={{
            opacity: 1,
            x: 0,
          }}

          viewport={{
            once: true,
          }}

          className="glass-card rounded-[40px] p-10"
        >
          <div className="space-y-8">

            <div>
              <h3 className="mb-3 text-3xl font-bold text-cyan-400">
                Innovation
              </h3>

              <p className="text-neutral-400">
                Modern frontend architecture with
                immersive UI experiences.
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-3xl font-bold text-purple-400">
                Performance
              </h3>

              <p className="text-neutral-400">
                Optimized rendering and scalable React
                architecture.
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-3xl font-bold text-cyan-300">
                Experience
              </h3>

              <p className="text-neutral-400">
                Smooth animations and intuitive user
                interactions.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default MissionSection;