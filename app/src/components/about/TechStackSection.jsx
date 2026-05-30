const techStack = [
  "React",
  "Framer Motion",
  "Tailwind CSS",
  "Context API",
  "React Router",
  "JavaScript",
  "Lenis",
  "Lucide Icons",
];

function TechStackSection() {
  return (
    <section className="overflow-hidden py-10">

      <h2 className="mb-16 text-center text-5xl font-black">
        Tech Stack
      </h2>
        <br />
      <div className="flex gap-6 whitespace-nowrap">

        {[...techStack].map(
          (tech, index) => (
            <div
              key={index}
              className="rounded-full border border-white/10 bg-white/5 px-8 py-4 text-xs font-semibold backdrop-blur-xl"
            >
              {tech}
            </div>
          )
        )}
      </div>
    </section>
  );
}

export default TechStackSection;