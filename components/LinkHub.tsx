"use client";

import { useMemo, useState, useCallback } from "react";
import type { LinkEntry, SortOption } from "@/types/link";
import {
  filterBySearch,
  filterByTags,
  sortLinks,
  paginate,
  totalPages as calcTotalPages,
  getAllTags,
  PAGE_SIZE,
} from "@/lib/links";
import SearchBar from "./SearchBar";
import TagFilter from "./TagFilter";
import SortSelect from "./SortSelect";
import LinkCard from "./LinkCard";
import Pagination from "./Pagination";
import EmptyState from "./EmptyState";

interface LinkHubProps {
  links: LinkEntry[];
}

export default function LinkHub({ links }: LinkHubProps) {
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>("newest");
  const [page, setPage] = useState(1);

  const allTags = useMemo(() => getAllTags(links), [links]);

  // Pipeline: search → tag filter → sort
  const filtered = useMemo(() => {
    let result = filterBySearch(links, search);
    result = filterByTags(result, selectedTags);
    result = sortLinks(result, sort);
    return result;
  }, [links, search, selectedTags, sort]);

  const pages = calcTotalPages(filtered.length, PAGE_SIZE);
  const safePage = Math.min(page, pages);
  const pageItems = useMemo(
    () => paginate(filtered, safePage, PAGE_SIZE),
    [filtered, safePage],
  );

  // Reset to page 1 when filters change
  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleTagChange = useCallback((tags: string[]) => {
    setSelectedTags(tags);
    setPage(1);
  }, []);

  const handleSortChange = useCallback((value: SortOption) => {
    setSort(value);
    setPage(1);
  }, []);

  const hasFilters = search.trim() !== "" || selectedTags.length > 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Controls */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar value={search} onChange={handleSearch} />
          <SortSelect value={sort} onChange={handleSortChange} />
        </div>
        <TagFilter
          allTags={allTags}
          selectedTags={selectedTags}
          onChange={handleTagChange}
        />
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs text-foreground-subtle">
        <span>
          {filtered.length} {filtered.length === 1 ? "link" : "links"}
          {hasFilters ? " found" : " total"}
        </span>
        {pages > 1 && (
          <span>
            Page {safePage} of {pages}
          </span>
        )}
      </div>

      {/* Grid or empty state */}
      {pageItems.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((link) => (
            <LinkCard key={link.id} link={link} />
          ))}
        </div>
      ) : (
        <EmptyState hasFilters={hasFilters} />
      )}

      {/* Pagination */}
      <Pagination
        currentPage={safePage}
        totalPages={pages}
        onPageChange={setPage}
      />
    </div>
  );
}

