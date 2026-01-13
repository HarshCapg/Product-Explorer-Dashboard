export default function Loading() {
  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="border p-4 rounded shadow animate-pulse">
          <div className="h-40 bg-gray-200 mb-4" />
          <div className="h-4 bg-gray-200 mb-2" />
          <div className="h-4 bg-gray-200 w-1/2" />
        </div>
      ))}
    </div>
  );
}
