import { Search } from "lucide-react";

function CourseSearch({
  search,
  setSearch,
  searchRef,
  focusSearch,
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

      {/* Search Input */}
      <div className="relative flex-1">

        <Search
          className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400"
          size={20}
        />

        <input
          ref={searchRef}
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-14 w-full rounded-2xl border border-black/10 bg-white/70 pl-14 pr-5 text-lg text-black outline-none backdrop-blur-xl transition focus:border-cyan-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
        />
      </div>

      {/* Focus Button */}
      <button
        onClick={focusSearch}
        className="rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-4 font-semibold transition hover:scale-105"
      >
        Focus Search
      </button>
    </div>
  );
}

export default CourseSearch;