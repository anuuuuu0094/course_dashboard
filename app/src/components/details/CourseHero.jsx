import { motion } from "framer-motion";

import SaveButton from "../course/SaveButton";

import useSavedCourses from "../../hooks/useSavedCourses";

function CourseHero({ course }) {
  const {
    savedCourses,
    saveCourse,
  } = useSavedCourses();

  const isSaved = savedCourses.some(
    (item) => item.id === course.id
  );

  return (
    <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl">

      {/* Background Glow */}
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative grid gap-10 lg:grid-cols-2">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="mb-5 flex items-center gap-4">

            <span className="rounded-full bg-cyan-500 px-5 py-2 font-semibold text-black">
              {course.category}
            </span>

            <span className="rounded-full border border-purple-500/30 bg-purple-500/20 px-5 py-2 text-purple-300">
              {course.level}
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
            {course.title}
          </h1>

          <p className="mb-8 text-lg text-neutral-300">
            {course.description}
          </p>

          <div className="mb-8 flex flex-wrap gap-6">

            <div>
              <p className="text-neutral-400">
                Duration
              </p>

              <h3 className="text-2xl font-bold">
                {course.duration}
              </h3>
            </div>

            <div>
              <p className="text-neutral-400">
                Students
              </p>

              <h3 className="text-2xl font-bold">
                {course.students}
              </h3>
            </div>

            <div>
              <p className="text-neutral-400">
                Rating
              </p>

              <h3 className="text-2xl font-bold">
                {course.rating}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-5">

            <button className="rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 text-lg font-bold transition hover:scale-105">
              Enroll Now
            </button>

            <SaveButton
              isSaved={isSaved}
              onSave={() => saveCourse(course)}
            />
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="overflow-hidden rounded-[30px]"
        >
          <img
            src={course.image}
            alt={course.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default CourseHero;