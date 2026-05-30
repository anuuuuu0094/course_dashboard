import { Trash2 } from "lucide-react";

import { motion } from "framer-motion";

import { formatPrice } from "../../utils/helpers";

function SavedCourseCard({
  course,
  removeCourse,
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card flex flex-col gap-6 rounded-3xl p-6 md:flex-row md:items-center md:justify-between"
    >
      <div className="flex items-center gap-5">

        <img
          src={course.image}
          alt={course.title}
          className="h-28 w-40 rounded-2xl object-cover"
        />

        <div>

          <h2 className="mb-5 text-4xl font-black sm:text-5xl md:text-3xl">
            {course.title}
          </h2>

          <p className="text-neutral-400">
            {course.category}
          </p>

          <p className="mt-2 text-cyan-400">
            {formatPrice(course.price)}
          </p>

        </div>
      </div>

      <button
        onClick={() => removeCourse(course.id)}
        className="flex items-center gap-2 rounded-2xl bg-red-500 px-5 py-3 font-semibold transition hover:scale-105"
      >
        <Trash2 size={18} />

        Remove
      </button>
    </motion.div>
  );
}

export default SavedCourseCard;