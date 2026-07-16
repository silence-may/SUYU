import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="bg-ink py-10 text-mist/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-2xl text-bone">{dict.brand.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed">
            {dict.footer.tagline}
          </p>
        </div>
        <div className="flex flex-col gap-1 text-sm sm:items-end">
          <p>{dict.footer.locations}</p>
          <p>
            © {new Date().getFullYear()} {dict.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
