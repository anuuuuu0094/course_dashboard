import CountUpModule from "react-countup";
const CountUp = CountUpModule.default;

import { motion } from "framer-motion";

const stats = [
  {
    number: 15000,
    suffix: "+",
    label: "Active Learners",
  },

  {
    number: 120,
    suffix: "+",
    label: "Premium Courses",
  },

  {
    number: 98,
    suffix: "%",
    label: "Positive Feedback",
  },

  {
    number: 24,
    suffix: "/7",
    label: "Support System",
  },
];

function AchievementStats() {
  return (
    <section className="px-6 py-10">

      <div className="mx-auto max-w-6xl">

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat, index) => (
            <motion.div
              key={index}

              whileHover={{
                y: -10,
              }}

              className="glass-card rounded-[35px] p-10 text-center"
            >
              <h2 className="mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-5xl font-black text-transparent">

                <CountUp
                  end={stat.number}
                  duration={3}
                />

                {stat.suffix}

              </h2>

              <p className="text-lg text-neutral-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AchievementStats;