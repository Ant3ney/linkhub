import { loadLinks } from "@/lib/links";
import LinkHub from "@/components/LinkHub";

export default function Home() {
  const links = loadLinks();

  return (
    <div className="relative z-10 mx-auto min-h-screen w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mb-10 flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Anthony&apos;s <span className="text-accent">Link</span> Hub
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-foreground-muted">
          A curated collection of bookmarks, tools, and resources. Browse, search, and filter to find exactly what you need.
        </p>
      </header>

      {/* Hub */}
      <LinkHub links={links} />

      <footer className="mt-16 border-t border-border py-6 text-center text-xs text-foreground-subtle">
      	<a href="https://anthonycavuoti.com">Anthony Cavuoti</a>
      </footer>
    </div>
  );
}
