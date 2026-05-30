import { useState } from "react";

import { NavLink } from "react-router-dom";

import { Menu, X } from "lucide-react";

import { motion } from "framer-motion";

import ThemeToggle from "../common/ThemeToggle";

import MobileMenu from "./MobileMenu";

const navItems = [
  {
    path: "/",
    label: "Home",
  },

  {
    path: "/courses",
    label: "Courses",
  },

  {
    path: "/saved",
    label: "Saved",
  },

  {
    path: "/about",
    label: "About",
  },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur-2xl dark:border-white/10 dark:bg-black/50">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-2xl font-black text-transparent"
        >
          CourseHub
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex">

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative text-sm font-semibold transition ${
                  isActive
                    ? "text-cyan-400"
                    : "text-neutral-200 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}

                  {isActive && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute -bottom-2 left-0 h-[2px] w-full bg-cyan-400"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <ThemeToggle />
        </div>

       {/* Mobile Menu Button */}
<button
  onClick={() => setIsOpen(!isOpen)}
  className="flex items-center md:hidden"
>
  {isOpen ? <X size={28} /> : <Menu size={28} />}
</button>
      </nav>

      <MobileMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </header>
  );
}

export default Navbar;