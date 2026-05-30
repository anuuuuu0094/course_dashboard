function InstructorCard() {
  return (
    <section className="rounded-[35px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

      <h2 className="mb-8 text-4xl font-black">
        Instructor
      </h2>
      <br />

      <div className="flex flex-col gap-6 md:flex-row md:items-center">

        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
          alt="Instructor"
          className="h-32 w-32 rounded-full object-cover"
        />

        <div>

          <h3 className="mb-3 text-3xl font-bold">
            Anubhav Developer
          </h3>

          <p className="mb-4 text-neutral-300">
            Senior Full Stack Developer with 8+ years
            of industry experience building scalable
            web applications.
          </p>

          <div className="flex gap-5">

            <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-cyan-300">
              React Expert
            </span>

            <span className="rounded-full bg-purple-500/20 px-4 py-2 text-purple-300">
              Mentor
            </span>

          </div>
        </div>
      </div>
    </section>
  );
}

export default InstructorCard;