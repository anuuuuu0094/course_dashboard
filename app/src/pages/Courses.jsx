import {
  useMemo,
  useRef,
  useState,
} from "react";

import { motion } from "framer-motion";

import { pageVariants } from "../animations/pageVariants";

import { coursesData } from "../data/courses.data";

import CourseGrid from "../components/course/CourseGrid";

import CourseSearch from "../components/course/CourseSearch";

import CourseFilters from "../components/course/CourseFilters";

function Courses() {
  // Search State
  const [search, setSearch] = useState("");

  // Category Filter
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  // Level Filter
  const [selectedLevel, setSelectedLevel] =
    useState("All");

  // Search Ref
  const searchRef = useRef(null);

  // Focus Search
  const focusSearch = () => {
    searchRef.current.focus();
  };

  // Filtered Courses
  const filteredCourses = useMemo(() => {
    return coursesData.filter((course) => {

      const matchesSearch =
        course.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        course.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "All" ||
        course.level === selectedLevel;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLevel
      );
    });
  }, [
    search,
    selectedCategory,
    selectedLevel,
  ]);

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="min-h-screen bg-white px-6 py-5 text-black transition-colors duration-500 dark:bg-neutral-950  dark:text"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-5 text-4xl font-black sm:text-5xl md:text-6xl">

          <h1 className="mb-5 text-6xl font-black">
            Explore Courses
          </h1>

          <p className="max-w-2xl text-lg text-neutral-400">
            Discover modern development courses and
            improve your skills with industry-level
            learning experiences.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 py-5">
          <CourseSearch
            search={search}
            setSearch={setSearch}
            searchRef={searchRef}
            focusSearch={focusSearch}
          />
        </div>

        {/* Filters */}
        <div className="mb-10 py-5">
          <CourseFilters
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedLevel={selectedLevel}
            setSelectedLevel={setSelectedLevel}
          />
        </div>

        {/* Results Count */}
        <div className="mb-10 flex items-center justify-between py-5">

          <h2 className="text-2xl font-bold">
            Showing {filteredCourses.length} Results
          </h2>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <CourseGrid courses={filteredCourses} />
        ) : (
          <div className="flex h-60 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-2xl font-semibold">
            No courses found
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default Courses;