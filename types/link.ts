/**
 * Data model for a single link entry in the Link Hub.
 *
 * Only `url` is required. When optional fields are missing the UI
 * gracefully derives labels, hides sections, and maintains layout balance.
 */
export interface LinkEntry {
  /** Unique identifier (auto-generated from URL hash when not provided). */
  id: string;
  /** The link URL — the only required field. */
  url: string;
  /** Human-readable title. If missing, the UI derives one from the hostname. */
  title?: string;
  /** Short description of the linked resource. */
  description?: string;
  /** Categorisation tags rendered as pills. */
  tags?: string[];
  /** Primary thumbnail URL (external or relative to /public). */
  thumbnail?: string;
  /** Gallery of preview image URLs shown as a compact strip. */
  previewImages?: string[];
  /** ISO-8601 date string used for "newest first" sorting. */
  createdAt?: string;
}

/** Supported sort strategies. */
export type SortOption = "newest" | "oldest" | "alpha" | "domain";

