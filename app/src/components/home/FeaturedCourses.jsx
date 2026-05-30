import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const courses = [
  "React Mastery",
  "Frontend Pro",
  "Full Stack Bootcamp",
  "MERN Bootcamp"
];

function FeaturedCourses() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto max-w-6xl">
        
        <h2 className="mb-16 text-center text-5xl font-black">
          Featured Courses
        </h2>
        <br />
        {/* CENTER WRAPPER */}
        <div className="flex justify-center">
          
          {/* GRID */}
          <div className="grid gap-5 md:grid-cols-4 ">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="w-[320px] rounded-3xl border border-white/100 bg-white/15 p-8 backdrop-blur-xl border-glow "
              >
                <div className="mb-5 h-48 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 " />

                <h3 className="mb-3 text-2xl font-bold">
                  {course}
                </h3>

                <p className="mb-5 text-neutral-400">
                  Master modern development with premium
                  industry-level training.
                </p>
                <Link to={"/courses"}>
                <button className="rounded-xl bg-white px-5 py-3 font-semibold text-black transition hover:scale-105">
                  View Course
                </button>
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default FeaturedCourses;