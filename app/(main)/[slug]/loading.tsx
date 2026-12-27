export default function ArtikelLoading() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="h-10 w-3/4 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse mb-4" />
      
      <div className="h-4 w-1/3 bg-gray-100 dark:bg-gray-900 rounded animate-pulse mb-8" />
      
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-5/6" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-4/6" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-6/6" />
      </div>
    </div>
  );
}