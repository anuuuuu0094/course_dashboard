import CourseCard from "./CourseCard";

function CourseGrid({ courses }) {
  return (
    <div className="grid gap-8 sm:grid-cols-3 xl:grid-cols-3">

      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
        />
      ))}
    </div>
  );
}

export default CourseGrid;