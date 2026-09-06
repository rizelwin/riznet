'use client';

export function PopularBadge() {
  return (
    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
      <span className="inline-flex items-center gap-1 px-4 py-1 bg-[#00d4aa] text-black font-bold text-xs rounded-full shadow-lg shadow-[#00d4aa]/30">
        Recommended
      </span>
    </div>
  );
}