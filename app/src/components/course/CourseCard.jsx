import { memo } from "react";

import { motion } from "framer-motion";

import { Star, Users } from "lucide-react";

import SaveButton from "./SaveButton";

import useSavedCourses from "../../hooks/useSavedCourses";

import { Link } from "react-router-dom";

import { formatPrice } from "../../utils/helpers";

function CourseCard({ course }) {
  const { savedCourses, saveCourse } = useSavedCourses();

  const isSaved = savedCourses.some((item) => item.id === course.id);

  return (
    <motion.div
      whileHover={{
        y: -10,
        rotateX: 5,
        rotateY: 5,
      }}
      transition={{ duration: 0.3 }}
      className="border-glow glow-effect group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      {/* Image */}
      <div className="relative h-60 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute right-5 top-5">
          <SaveButton isSaved={isSaved} onSave={() => saveCourse(course)} />
        </div>

        <div className="absolute bottom-5 left-5 rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-black">
          {course.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-full border border-purple-500/30 bg-purple-500/20 px-4 py-2 text-sm text-purple-300">
            {course.level}
          </span>

          <div className="flex items-center gap-2 text-yellow-400">
            <Star size={18} fill="currentColor" />

            <span>{course.rating}</span>
          </div>
        </div>

        <h3 className="mb-4 text-3xl font-black">{course.title}</h3>

        <p className="mb-6 line-clamp-3 text-neutral-300">
          {course.description}
        </p>

        <div className="mb-6 flex items-center justify-between text-sm text-neutral-400">
          <span>{course.duration}</span>

          <div className="flex items-center gap-2">
            <Users size={16} />

            <span>{course.students} students</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h4 className="text-3xl font-black text-cyan-400">
            {formatPrice(course.price)}
          </h4>

          <Link
            to={`/courses/${course.id}`}
            className="rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-3 font-semibold transition hover:scale-105"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default memo(CourseCard);
