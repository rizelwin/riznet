// app/loading.tsx
export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black transition-colors">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl animate-pulse shadow-lg shadow-teal-500/20"/>
        
        <div className="flex flex-col items-center gap-2">
          <div className="h-3 w-32 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse"/>
          <div className="h-2 w-24 bg-gray-100 dark:bg-gray-900 rounded-full animate-pulse"/>
        </div>
      </div>
    </div>
  );
}