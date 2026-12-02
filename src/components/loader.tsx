export function Loader({ label, className = "size-4" }: { label?: string; className?: string }) {
  return (
    <span className="inline-flex items-center justify-center gap-2" role="status">
      <span
        className={`${className} motion-safe:animate-spin rounded-full border-2 border-current border-t-transparent`}
        aria-hidden
      />
      {label ? <span>{label}</span> : <span className="sr-only">Loading</span>}
    </span>
  );
}

export function PageLoader({ label }: { label: string }) {
  return (
    <div className="grid min-h-40 place-items-center gap-3 px-5 py-10 text-sm text-muted-foreground anim-fade-in">
      <Loader label={label} className="size-6 text-primary" />
    </div>
  );
}

/** Shimmering stand-in for a screen while its data streams in. */
export function PageSkeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div className="h-full overflow-hidden px-5 pt-8 anim-fade-in" role="status" aria-busy="true" aria-label={label}>
      <span className="sr-only">{label}</span>
      <div className="flex items-center gap-3">
        <div className="skeleton size-9 rounded-full" />
        <div className="skeleton h-8 w-40 rounded-full" />
      </div>
      <div className="skeleton mt-4 h-4 w-56 rounded-full" />
      <div className="skeleton mt-5 h-12 w-full rounded-full" />
      <div className="skeleton mt-8 h-7 w-32 rounded-full" />
      <div className="mt-4 flex gap-4 overflow-hidden">
        {[0, 1].map((item) => (
          <div key={item} className="w-[calc(100%-3rem)] max-w-sm shrink-0 overflow-hidden rounded-3xl ring-1 ring-border">
            <div className="skeleton aspect-[16/9] w-full" />
            <div className="grid gap-2 p-4">
              <div className="skeleton h-6 w-3/4 rounded-full" />
              <div className="skeleton h-4 w-1/2 rounded-full" />
            </div>
          </div>
        ))}
      </div>
      <div className="skeleton mt-8 h-7 w-28 rounded-full" />
      <div className="mt-4 flex gap-3 overflow-hidden">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="skeleton aspect-[9/16] w-28 shrink-0 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
