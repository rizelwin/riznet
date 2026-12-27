import { Skeleton } from "@/components/ui/skeleton";

export default function TutorialsLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-20 border-b border-zinc-800/60">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Skeleton className="h-8 w-48 mx-auto mb-6 bg-zinc-800" />
          <Skeleton className="h-16 w-full max-w-2xl mx-auto mb-6 bg-zinc-800" />
          <Skeleton className="h-6 w-3/4 mx-auto mb-8 bg-zinc-800" />
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-24 bg-zinc-800" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex gap-4 mb-8">
            <Skeleton className="h-11 flex-1 bg-zinc-800" />
            <Skeleton className="h-11 w-40 bg-zinc-800" />
            <Skeleton className="h-11 w-40 bg-zinc-800" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-zinc-800/60 bg-zinc-900/40">
                <Skeleton className="aspect-video bg-zinc-800" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-6 w-3/4 bg-zinc-800" />
                  <Skeleton className="h-4 w-full bg-zinc-800" />
                  <Skeleton className="h-4 w-2/3 bg-zinc-800" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}