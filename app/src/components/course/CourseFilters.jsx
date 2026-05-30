const categories = [
  "All",
  "Frontend",
  "Backend",
  "Full Stack",
  "Design",
];

const levels = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

function CourseFilters({
  selectedCategory,
  setSelectedCategory,
  selectedLevel,
  setSelectedLevel,
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2">

      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={(e) =>
          setSelectedCategory(e.target.value)
        }
        className="h-14 rounded-2xl border border-black/10 bg-white/70 px-5 text-lg text-black outline-none backdrop-blur-xl transition dark:border-white/10 dark:bg-white/5 dark:text-white"
      >
        {categories.map((category) => (
          <option
            key={category}
            value={category}
            className="bg-white text-black dark:bg-neutral-900 dark:text-white"
          >
            {category}
          </option>
        ))}
      </select>

      {/* Level Filter */}
      <select
        value={selectedLevel}
        onChange={(e) =>
          setSelectedLevel(e.target.value)
        }
        className="h-14 rounded-2xl border border-black/10 bg-white/70 px-5 text-lg text-black outline-none backdrop-blur-xl transition dark:border-white/10 dark:bg-white/5 dark:text-white"
      >
        {levels.map((level) => (
          <option
            key={level}
            value={level}
            className="bg-white text-black dark:bg-neutral-900 dark:text-white"
          >
            {level}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CourseFilters;