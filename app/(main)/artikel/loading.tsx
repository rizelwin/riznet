export default function ArtikelLoading() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <div className="h-10 w-1/2 mx-auto bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse mb-4" />
          <div className="h-4 w-1/3 mx-auto bg-slate-100 dark:bg-slate-900 rounded animate-pulse" />
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="h-14 bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-pulse">
              <div className="aspect-[16/9] bg-slate-200 dark:bg-slate-800" />
              <div className="p-5 space-y-3">
                <div className="h-3 w-1/4 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-5 w-full bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-5 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-900 rounded mt-4" />
                <div className="h-3 w-2/3 bg-slate-100 dark:bg-slate-900 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}