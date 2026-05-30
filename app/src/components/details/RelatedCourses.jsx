import CourseGrid from "../course/CourseGrid";

function RelatedCourses({
  courses,
}) {
  return (
    <section>

      <h2 className="mb-10 text-5xl font-black">
        Related Courses
      </h2>

      <CourseGrid courses={courses} />
    </section>
  );
}

export default RelatedCourses;