"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="p-8 text-center">
      <h2 className="text-xl font-bold mb-4">Something went wrong 😢</h2>
      <button onClick={reset} className="border px-4 py-2">
        Try Again
      </button>
    </div>
  );
}
