import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container-page pt-28 sm:pt-36" aria-busy aria-label="Загрузка программы">
      <Skeleton className="h-4 w-32" />
      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
        <Skeleton className="size-20 rounded-[22px]" />
        <div className="space-y-3">
          <Skeleton className="h-12 w-64" />
          <Skeleton className="h-6 w-80 max-w-full" />
        </div>
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
        <Skeleton className="h-[26rem] rounded-3xl lg:order-2" />
        <div className="space-y-4 lg:order-1">
          <Skeleton className="aspect-[16/10] rounded-2xl" />
          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="aspect-[16/10] rounded-xl" />
            ))}
          </div>
          <Skeleton className="mt-10 h-8 w-48" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-11/12" />
          <Skeleton className="h-5 w-3/4" />
        </div>
      </div>
    </div>
  );
}
