export default function Loading() {
  return (
    <div className="p-6 grid md:grid-cols-2 gap-6 animate-pulse">
      <div className="h-96 bg-gray-200" />
      <div>
        <div className="h-6 bg-gray-200 mb-4" />
        <div className="h-4 bg-gray-200 mb-2" />
        <div className="h-4 bg-gray-200 w-1/2" />
      </div>
    </div>
  );
}
