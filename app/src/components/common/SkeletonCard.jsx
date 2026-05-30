function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-[30px] border border-white/10 bg-white/5">

      <div className="h-60 bg-white/10" />

      <div className="space-y-5 p-7">

        <div className="h-5 w-24 rounded bg-white/10" />

        <div className="h-10 w-2/3 rounded bg-white/10" />

        <div className="h-5 rounded bg-white/10" />

        <div className="h-5 w-4/5 rounded bg-white/10" />

        <div className="h-14 rounded-2xl bg-white/10" />
      </div>
    </div>
  );
}

export default SkeletonCard;