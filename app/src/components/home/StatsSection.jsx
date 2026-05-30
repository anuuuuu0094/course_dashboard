import CountUpModule from "react-countup";
const CountUp = CountUpModule.default;
import { motion } from "framer-motion";

const stats = [
  {
    id: 1,
    number: 10000,
    suffix: "+",
    label: "Students",
  },

  {
    id: 2,
    number: 120,
    suffix: "+",
    label: "Courses",
  },

  {
    id: 3,
    number: 95,
    suffix: "%",
    label: "Success Rate",
  },
];

function StatsSection() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">

        {stats.map((stat) => (
          <motion.div
            key={stat.id}
            whileHover={{ scale: 1.05 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl"
          >
            <h2 className="mb-3 text-5xl font-black text-cyan-400">
              <CountUp
                end={stat.number}
                duration={3}
              />

              {stat.suffix}
            </h2>

            <p className="text-lg text-neutral-300">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default StatsSection;