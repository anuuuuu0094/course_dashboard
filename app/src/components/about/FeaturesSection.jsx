import {
  motion,
} from "framer-motion";

import {
  Rocket,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Rocket,
    title: "Fast Performance",
    description:
      "Optimized React architecture with smooth interactions.",
  },

  {
    icon: Sparkles,
    title: "Premium UI",
    description:
      "Modern glassmorphism and animation-first design.",
  },

  {
    icon: Shield,
    title: "Scalable Structure",
    description:
      "Built using reusable and scalable frontend architecture.",
  },

  {
    icon: Zap,
    title: "Advanced Experience",
    description:
      "Interactive animations and futuristic user experience.",
  },
];

function FeaturesSection() {
  return (
    <section className="px-6 py-10">

      <div className="mx-auto max-w-6xl">

        <h2 className="mb-16 text-center text-5xl font-black">
          Platform Features
        </h2>
        <br />
        <div className="grid gap-8 md:grid-cols-2">

          {features.map((feature, index) => {
            const Icon =
              feature.icon;

            return (
              <motion.div
                key={index}

                whileHover={{
                  y: -10,
                }}

                className="glass-card rounded-[35px] p-10"
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-600">

                  <Icon size={36} />

                </div>

                <h3 className="mb-4 text-3xl font-bold">
                  {feature.title}
                </h3>

                <p className="text-lg text-neutral-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;