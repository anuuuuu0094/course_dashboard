const lessons = [
  "Introduction",
  "Core Fundamentals",
  "Project Architecture",
  "Advanced Components",
  "Animations",
  "Optimization",
  "Deployment",
];

function CourseCurriculum() {
  return (
    <section className="rounded-[35px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

      <h2 className="mb-10 text-4xl font-black">
        Course Curriculum
      </h2>

      <div className="space-y-5">

        {lessons.map((lesson, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-5"
          >
            <div className="flex items-center gap-5">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 font-bold text-black">
                {index + 1}
              </div>

              <h3 className="text-xl font-semibold">
                {lesson}
              </h3>
            </div>

            <span className="text-neutral-400">
              15 mins
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CourseCurriculum;