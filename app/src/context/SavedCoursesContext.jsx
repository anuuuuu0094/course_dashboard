import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { toast } from "sonner";

export const SavedCoursesContext =
  createContext();

function SavedCoursesProvider({ children }) {
  const [savedCourses, setSavedCourses] =
    useState(() => {
      const storedCourses =
        localStorage.getItem("savedCourses");

      return storedCourses
        ? JSON.parse(storedCourses)
        : [];
    });

  // Save Course
const saveCourse = useCallback((course) => {
  setSavedCourses((prev) => {

    const alreadySaved = prev.find(
      (item) => item.id === course.id
    );

    if (alreadySaved) {

      toast.warning("Course already saved");

      return prev;
    }

    toast.success("Course saved");

    return [...prev, course];
  });
}, []);

  // Remove Course
const removeCourse = useCallback((id) => {

  toast.error("Course removed");

  setSavedCourses((prev) =>
    prev.filter((course) => course.id !== id)
  );
}, []);

  // Persist LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "savedCourses",
      JSON.stringify(savedCourses)
    );
  }, [savedCourses]);

  // Saved Summary
  const totalPrice = useMemo(() => {
    return savedCourses.reduce(
      (acc, course) => acc + course.price,
      0
    );
  }, [savedCourses]);

  return (
    <SavedCoursesContext.Provider
      value={{
        savedCourses,
        saveCourse,
        removeCourse,
        totalPrice,
      }}
    >
      {children}
    </SavedCoursesContext.Provider>
  );
}

export default SavedCoursesProvider;