export default function Skeleton({ className = "h-24" }) {
  return <div className={`skeleton ${className}`} />;
}

export function JobCardSkeleton() {
  return (
    <div className="bg-white border-2 border-[#121212] shadow-[4px_4px_0_0_#121212] p-5 space-y-3">
      <div className="flex gap-3 items-center">
        <div className="skeleton w-12 h-12" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-3/4" />
          <div className="skeleton h-3 w-1/2" />
        </div>
      </div>
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-5/6" />
    </div>
  );
}