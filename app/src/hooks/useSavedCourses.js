import { useContext } from "react";

import { SavedCoursesContext } from "../context/SavedCoursesContext";

function useSavedCourses() {
  return useContext(SavedCoursesContext);
}

export default useSavedCourses;