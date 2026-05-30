import { motion } from "framer-motion";

import { pageVariants } from "../animations/pageVariants";

import useSavedCourses from "../hooks/useSavedCourses";

import SavedCourseCard from "../components/saved/SavedCourseCard";

function SavedCourses() {
  const {
    savedCourses,
    removeCourse,
    totalPrice,
  } = useSavedCourses();

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="min-h-screen bg-white px-6 py-5 text-black transition-colors duration-500 dark:bg-neutral-950 dark:text-white"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-14 py-5">

          <h1 className="mb-5 text-6xl font-black ">
            Saved Courses
          </h1>

          <p className="text-lg text-neutral-400">
            Manage your favourite learning courses.
          </p>
        </div>

        {/* Summary */}
        <div className="mb-10 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">

          <h2 className="mb-4 text-3xl font-bold">
            Saved Summary
          </h2>

          <div className="flex flex-wrap gap-8">

            <div>
              <p className="text-neutral-400">
                Total Saved Courses
              </p>

              <h3 className="text-4xl font-black text-cyan-400">
                {savedCourses.length}
              </h3>
            </div>

            <div>
              <p className="text-neutral-400">
                Total Price
              </p>

              <h3 className="text-4xl font-black text-purple-400">
                ₹{totalPrice}
              </h3>
            </div>
          </div>
        </div>

        {/* Saved Courses */}
        {savedCourses.length > 0 ? (
          <div className="space-y-6">

            {savedCourses.map((course) => (
              <SavedCourseCard
                key={course.id}
                course={course}
                removeCourse={removeCourse}
              />
            ))}

          </div>
        ) : (
          <div className="flex h-72 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-3xl font-bold">
            No saved courses yet
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default SavedCourses;