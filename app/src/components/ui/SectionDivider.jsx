function SectionDivider() {
  return (
    <div className="relative my-24 flex items-center justify-center">

      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

      <div className="absolute h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_20px_#06b6d4]" />
    </div>
  );
}

export default SectionDivider;