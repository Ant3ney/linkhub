import Image from "next/image";
import type { LinkEntry } from "@/types/link";
import { deriveTitleFromUrl, getHostname } from "@/lib/links";
import CopyButton from "./CopyButton";

interface LinkCardProps {
  link: LinkEntry;
}

export default function LinkCard({ link }: LinkCardProps) {
  const title = link.title ?? deriveTitleFromUrl(link.url);
  const hostname = getHostname(link.url);
  const hasTags = link.tags && link.tags.length > 0;
  const hasDescription = !!link.description;
  const hasPreviewImages = link.previewImages && link.previewImages.length > 0;

  return (
    <article
      className="card-glow group relative flex flex-col gap-3 rounded-[var(--radius-lg)] bg-surface p-5 transition-all duration-300 hover:bg-surface-hover"
      aria-label={`Link: ${title}`}
    >
      {/* Header: title + domain */}
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="truncate text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
          {title}
        </h3>
        <span className="flex items-center gap-1.5 text-xs text-foreground-subtle">
          {/* Globe icon */}
          <svg
            className="h-3.5 w-3.5 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 003 12c0-1.605.42-3.113 1.157-4.418"
            />
          </svg>
          <span className="truncate">{hostname}</span>
        </span>
      </div>

      {/* Description or subtle placeholder */}
      {hasDescription ? (
        <p className="line-clamp-2 text-sm leading-relaxed text-foreground-muted">
          {link.description}
        </p>
      ) : (
        <div className="flex flex-col gap-1.5" aria-hidden="true">
          <div className="h-2.5 w-full rounded-full bg-secondary/5" />
          <div className="h-2.5 w-3/4 rounded-full bg-secondary/5" />
        </div>
      )}

      {/* Tags */}
      {hasTags ? (
        <div className="flex flex-wrap gap-1.5">
          {link.tags!.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-secondary/10 px-2.5 py-0.5 text-[11px] font-medium text-secondary transition-colors hover:bg-secondary/20"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : (
        /* Balanced spacing when no tags */
        <div className="h-5" aria-hidden="true" />
      )}

      {/* Preview images strip */}
      {hasPreviewImages && (
        <div className="flex gap-2 overflow-x-auto">
          {link.previewImages!.slice(0, 4).map((src, i) => (
            <Image
              key={i}
              src={src}
              alt={`Preview ${i + 1} of ${title}`}
              width={96}
              height={64}
              className="h-16 w-24 shrink-0 rounded-lg border border-border object-cover"
              unoptimized
            />
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto flex items-center gap-2 pt-1">
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent transition-all duration-200 hover:bg-accent/20"
        >
          {/* External link icon */}
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
            />
          </svg>
          Open
        </a>
        <CopyButton text={link.url} />
      </div>
    </article>
  );
}

