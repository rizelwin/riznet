'use client';

interface BillingToggleProps {
  isYearly: boolean;
  onToggle: (yearly: boolean) => void;
}

export function BillingToggle({ isYearly, onToggle }: BillingToggleProps) {
  return (
    <div className="flex justify-center mb-12">
      <div className="inline-flex items-center gap-3 p-1.5 bg-zinc-900 border border-zinc-800 rounded-full">
        <button
          onClick={() => onToggle(false)}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
            !isYearly ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Bulanan
        </button>
        <button
          onClick={() => onToggle(true)}
          className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
            isYearly ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Tahunan <span className="text-[#00d4aa] text-xs ml-2 font-bold">Hemat 20%</span>
        </button>
      </div>
    </div>
  );
}