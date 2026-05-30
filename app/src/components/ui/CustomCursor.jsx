import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  useEffect,
} from "react";

function CustomCursor() {
  const cursorX = useMotionValue(-100);

  const cursorY = useMotionValue(-100);

  const springConfig = {
    damping: 25,
    stiffness: 300,
  };

  const x = useSpring(
    cursorX,
    springConfig
  );

  const y = useSpring(
    cursorY,
    springConfig
  );

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);

      cursorY.set(e.clientY - 16);
    };

    window.addEventListener(
      "mousemove",
      moveCursor
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );
    };
  }, []);

  return (
    <motion.div
      style={{
        x,
        y,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 rounded-full border border-cyan-400 bg-cyan-400/10 backdrop-blur-xl md:block"
    />
  );
}

export default CustomCursor;