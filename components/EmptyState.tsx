interface EmptyStateProps {
  hasFilters: boolean;
}

export default function EmptyState({ hasFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      {/* Empty state icon */}
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10">
        <svg
          className="h-8 w-8 text-secondary"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          aria-hidden="true"
        >
          {hasFilters ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.559a4.5 4.5 0 00-6.364-6.364L4.5 8.25l4.5 4.5"
            />
          )}
        </svg>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-foreground">
          {hasFilters ? "No links found" : "No links yet"}
        </h3>
        <p className="max-w-sm text-sm text-foreground-muted">
          {hasFilters
            ? "Try adjusting your search query or removing some tag filters."
            : "Add your first link to data/links.json to get started."}
        </p>
      </div>
    </div>
  );
}

