import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function MobileMenu({ isOpen, setIsOpen }) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="absolute left-0 top-full w-full border-b border-white/10 bg-black/95 backdrop-blur-2xl md:hidden"
    >
      <div className="flex flex-col gap-6 p-8 text-lg text-white">

        <NavLink to="/" onClick={() => setIsOpen(false)}>
          Home
        </NavLink>

        <NavLink to="/courses" onClick={() => setIsOpen(false)}>
          Courses
        </NavLink>

        <NavLink to="/saved" onClick={() => setIsOpen(false)}>
          Saved
        </NavLink>

        <NavLink to="/about" onClick={() => setIsOpen(false)}>
          About
        </NavLink>
      </div>
    </motion.div>
  );
}

export default MobileMenu;