import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/5 w-full py-section-gap mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto px-margin-safe">
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <div className="font-headline-md text-primary mb-2">KW</div>
          <p className="font-label-mono text-label-mono text-secondary">
            © {new Date().getFullYear()} Ketan Wachkar. Engineered for the web.
          </p>
        </div>
        <div className="flex gap-8 font-label-mono text-label-mono">
          <Link
            className="text-outline hover:text-primary transition-colors hover:-translate-y-0.5 transition-transform"
            href="#"
          >
            GitHub
          </Link>
          <Link
            className="text-outline hover:text-primary transition-colors hover:-translate-y-0.5 transition-transform"
            href="#"
          >
            LinkedIn
          </Link>
          <Link
            className="text-outline hover:text-primary transition-colors hover:-translate-y-0.5 transition-transform"
            href="#"
          >
            Twitter
          </Link>
          <Link
            className="text-outline hover:text-primary transition-colors hover:-translate-y-0.5 transition-transform"
            href="#"
          >
            Codepen
          </Link>
        </div>
      </div>
    </footer>
  );
}
