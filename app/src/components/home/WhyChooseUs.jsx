import { motion } from "framer-motion";

const reasons = [
  {
    title: "Modern Architecture",
    description:
      "Built with scalable React architecture and reusable components.",
  },

  {
    title: "Smooth Experience",
    description:
      "Advanced animations and smooth interactions for immersive experience.",
  },

  {
    title: "Performance Optimized",
    description:
      "Optimized rendering with React.memo, useMemo, and lazy loading.",
  },

  {
    title: "Future Ready",
    description:
      "Structured for future backend integration and scalability.",
  },
];

function WhyChooseUs() {
  return (
    <section className="px-6 py-10">

      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-20 text-center">

          <h2 className="mb-6 text-5xl font-black">
            Why Choose Us
          </h2>

          <p className="mx-auto max-w-6xl text-lg text-neutral-400">
            Designed with modern frontend engineering,
            premium UI experience, and scalable
            architecture principles.
          </p>
        </div>
            <br />
        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2">

          {reasons.map((reason, index) => (
            <motion.div
              key={index}

              whileHover={{
                y: -10,
                scale: 1.02,
              }}

              className="glass-card border-glow rounded-[35px] p-10"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-2xl font-black">
                {index + 1}
              </div>

              <h3 className="mb-4 text-3xl font-bold">
                {reason.title}
              </h3>

              <p className="text-lg leading-relaxed text-neutral-400">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;