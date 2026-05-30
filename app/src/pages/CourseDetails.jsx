import { useMemo } from "react";

import { Link, useParams } from "react-router-dom";

import { motion } from "framer-motion";

import { pageVariants } from "../animations/pageVariants";

import { coursesData } from "../data/courses.data";

import CourseHero from "../components/details/CourseHero";

import CourseOverview from "../components/details/CourseOverview";

import CourseCurriculum from "../components/details/CourseCurriculum";

import InstructorCard from "../components/details/InstructorCard";

import RelatedCourses from "../components/details/RelatedCourses";

function CourseDetails() {
  const { courseId } = useParams();

  // Find Course
  const course = coursesData.find(
    (item) => item.id === Number(courseId)
  );

  // Related Courses
  const relatedCourses = useMemo(() => {
    return coursesData.filter(
      (item) =>
        item.category === course?.category &&
        item.id !== course?.id
    );
  }, [course]);

  // Invalid Course
  if (!course) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-8">

        <h1 className="text-6xl font-black">
          Course Not Found
        </h1>

        <Link
          to="/courses"
          className="rounded-2xl bg-cyan-500 px-8 py-4 font-bold text-black"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="min-h-screen bg-white px-6 py-20 text-black transition-colors duration-500 dark:bg-neutral-950 dark:text-white"
    >
      <div className="mx-auto max-w-7xl space-y-16">

        {/* Hero */}
        <CourseHero course={course} />

        {/* Overview */}
        <CourseOverview />

        {/* Curriculum */}
        <CourseCurriculum />

        {/* Instructor */}
        <InstructorCard />

        {/* Related */}
        <RelatedCourses
          courses={relatedCourses}
        />
      </div>
    </motion.div>
  );
}

export default CourseDetails;