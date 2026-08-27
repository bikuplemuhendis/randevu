import { cn } from "@/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("k-pulse rounded-k-sm bg-muted", className)} />;
}

export function ScreenSkeleton() {
  return (
    <div className="flex flex-col gap-4 p-5">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-36 w-full rounded-k-lg" />
      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-28 rounded-k-lg" />
        <Skeleton className="h-28 rounded-k-lg" />
      </div>
      <Skeleton className="h-24 w-full rounded-k-lg" />
    </div>
  );
}
