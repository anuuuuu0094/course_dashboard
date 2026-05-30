import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white/60 px-6 py-16 backdrop-blur-2xl dark:border-white/10 dark:bg-black/40">

      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-center md:justify-between">

        {/* Left */}
        <div>

          <h2 className="mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-4xl font-black text-transparent">
            CourseHub
          </h2>

          <p className="max-w-md text-neutral-300">
            Premium learning dashboard built with
            modern React architecture and advanced UI
            animations.
          </p>
        </div>

        {/* Right */}
        <div className="flex gap-5">

          <button className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:scale-110 hover:bg-cyan-500">
            <FaGithub  />
          </button>

          <button className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:scale-110 hover:bg-purple-500">
            <FaLinkedin  />
          </button>

          <button className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:scale-110 hover:bg-cyan-400">
            <FaXTwitter  />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;