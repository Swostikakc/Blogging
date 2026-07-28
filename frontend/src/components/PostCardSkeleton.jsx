export default function PostCardSkeleton() {
  return (
    <div className="border-b border-hairline pb-6 mb-6">
      <div className="skeleton w-full h-40 rounded-sm mb-3" />
      <div className="skeleton h-3 w-24 rounded mb-3" />
      <div className="skeleton h-6 w-3/4 rounded mb-2" />
      <div className="skeleton h-4 w-full rounded mb-1" />
      <div className="skeleton h-4 w-5/6 rounded" />
    </div>
  );
}
