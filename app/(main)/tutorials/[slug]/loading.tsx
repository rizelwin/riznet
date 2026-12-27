import { Skeleton } from "@/components/ui/skeleton";

export default function TutorialLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-16 border-b border-zinc-800/60">
        <div className="container mx-auto px-4 max-w-4xl">
          <Skeleton className="h-4 w-64 mb-6 bg-zinc-800" />
          <Skeleton className="h-6 w-32 mb-4 bg-zinc-800" />
          <Skeleton className="h-16 w-full mb-6 bg-zinc-800" />
          <Skeleton className="h-8 w-full mb-8 bg-zinc-800" />
          <div className="flex gap-6">
            <Skeleton className="h-10 w-40 bg-zinc-800" />
            <Skeleton className="h-10 w-32 bg-zinc-800" />
            <Skeleton className="h-10 w-32 bg-zinc-800" />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-[1fr_280px] gap-12">
            <div className="space-y-6">
              <Skeleton className="aspect-video w-full bg-zinc-800 rounded-xl" />
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-8 w-1/2 bg-zinc-800" />
                  <Skeleton className="h-4 w-full bg-zinc-800" />
                  <Skeleton className="h-4 w-full bg-zinc-800" />
                  <Skeleton className="h-4 w-3/4 bg-zinc-800" />
                </div>
              ))}
            </div>
            <div className="hidden lg:block">
              <Skeleton className="h-96 bg-zinc-800 rounded-xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}