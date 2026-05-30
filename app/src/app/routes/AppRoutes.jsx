import {
  lazy,
  Suspense,
} from "react";

import {
  Routes,
  Route,
} from "react-router-dom";

import PageLoader from "../../components/loaders/PageLoader";

// Lazy Pages
const Home = lazy(() =>
  import("../../pages/Home")
);

const Courses = lazy(() =>
  import("../../pages/Courses")
);

const CourseDetails = lazy(() =>
  import("../../pages/CourseDetails")
);

const SavedCourses = lazy(() =>
  import("../../pages/SavedCourses")
);

const About = lazy(() =>
  import("../../pages/About")
);

const NotFound = lazy(() =>
  import("../../pages/NotFound")
);

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/courses"
          element={<Courses />}
        />

        <Route
          path="/courses/:courseId"
          element={<CourseDetails />}
        />

        <Route
          path="/saved"
          element={<SavedCourses />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </Suspense>
  );
}

export default AppRoutes;