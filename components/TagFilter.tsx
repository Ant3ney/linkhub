"use client";

interface TagFilterProps {
  allTags: string[];
  selectedTags: string[];
  onChange: (tags: string[]) => void;
}

export default function TagFilter({
  allTags,
  selectedTags,
  onChange,
}: TagFilterProps) {
  const toggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onChange(selectedTags.filter((t) => t !== tag));
    } else {
      onChange([...selectedTags, tag]);
    }
  };

  if (allTags.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium uppercase tracking-wider text-foreground-subtle">
        Filter by tag
      </span>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Tag filters">
        {allTags.map((tag) => {
          const isSelected = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggle(tag)}
              className={`focus-ring rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                isSelected
                  ? "bg-accent/20 text-accent ring-1 ring-accent/40"
                  : "bg-secondary/10 text-foreground-muted hover:bg-secondary/20 hover:text-foreground"
              }`}
              aria-pressed={isSelected}
            >
              {tag}
            </button>
          );
        })}
        {selectedTags.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="focus-ring rounded-full px-3 py-1 text-xs font-medium text-foreground-subtle transition-colors hover:text-foreground"
            aria-label="Clear all tag filters"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}

