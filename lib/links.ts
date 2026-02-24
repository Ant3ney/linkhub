import type { LinkEntry, SortOption } from "@/types/link";
import linksData from "@/data/links.json";

// ---------------------------------------------------------------------------
// Validation & loading
// ---------------------------------------------------------------------------

/** Simple URL validation. */
function isValidUrl(str: string): boolean {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

/**
 * Load and validate all link entries from the JSON data file.
 * Invalid entries (missing / malformed URL) are silently dropped.
 */
export function loadLinks(): LinkEntry[] {
  return (linksData as LinkEntry[]).filter((entry) => entry.url && isValidUrl(entry.url));
}

// ---------------------------------------------------------------------------
// Derived helpers
// ---------------------------------------------------------------------------

/** Extract a human-readable label from a URL when no title is provided. */
export function deriveTitleFromUrl(url: string): string {
  try {
    const { hostname, pathname } = new URL(url);
    // Remove "www." prefix
    let label = hostname.replace(/^www\./, "");

    // If there is a meaningful path, append a summary
    const pathSegments = pathname.split("/").filter(Boolean);
    if (pathSegments.length > 0) {
      const last = decodeURIComponent(pathSegments[pathSegments.length - 1])
        .replace(/[-_]/g, " ")
        .replace(/\.\w+$/, ""); // strip file extension
      if (last) {
        label += ` / ${last}`;
      }
    }
    return label;
  } catch {
    return url;
  }
}

/** Extract the hostname from a URL for display. */
export function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Collect every unique tag across all entries, sorted alphabetically. */
export function getAllTags(links: LinkEntry[]): string[] {
  const tagSet = new Set<string>();
  for (const link of links) {
    if (link.tags) {
      for (const tag of link.tags) {
        tagSet.add(tag.toLowerCase());
      }
    }
  }
  return Array.from(tagSet).sort();
}

// ---------------------------------------------------------------------------
// Filtering / sorting
// ---------------------------------------------------------------------------

/** Filter links by a free-text query (searches title, url, description, tags). */
export function filterBySearch(links: LinkEntry[], query: string): LinkEntry[] {
  if (!query.trim()) return links;
  const q = query.toLowerCase();
  return links.filter((link) => {
    const title = (link.title ?? deriveTitleFromUrl(link.url)).toLowerCase();
    const url = link.url.toLowerCase();
    const desc = (link.description ?? "").toLowerCase();
    const tags = (link.tags ?? []).join(" ").toLowerCase();
    return title.includes(q) || url.includes(q) || desc.includes(q) || tags.includes(q);
  });
}

/** Filter links that contain ALL of the selected tags. */
export function filterByTags(links: LinkEntry[], selectedTags: string[]): LinkEntry[] {
  if (selectedTags.length === 0) return links;
  return links.filter((link) => {
    const entryTags = (link.tags ?? []).map((t) => t.toLowerCase());
    return selectedTags.every((t) => entryTags.includes(t.toLowerCase()));
  });
}

/** Sort links by the given strategy. */
export function sortLinks(links: LinkEntry[], sort: SortOption): LinkEntry[] {
  const copy = [...links];
  switch (sort) {
    case "newest":
      return copy.sort(
        (a, b) =>
          new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime(),
      );
    case "oldest":
      return copy.sort(
        (a, b) =>
          new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime(),
      );
    case "alpha":
      return copy.sort((a, b) => {
        const aTitle = (a.title ?? deriveTitleFromUrl(a.url)).toLowerCase();
        const bTitle = (b.title ?? deriveTitleFromUrl(b.url)).toLowerCase();
        return aTitle.localeCompare(bTitle);
      });
    case "domain":
      return copy.sort((a, b) => getHostname(a.url).localeCompare(getHostname(b.url)));
    default:
      return copy;
  }
}

// ---------------------------------------------------------------------------
// Pagination
// ---------------------------------------------------------------------------

export const PAGE_SIZE = 24;

export function paginate<T>(items: T[], page: number, pageSize: number = PAGE_SIZE): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function totalPages(count: number, pageSize: number = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(count / pageSize));
}

