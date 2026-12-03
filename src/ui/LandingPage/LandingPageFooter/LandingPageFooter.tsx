import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS, SOCIAL_ITEMS } from "../LandingPageLayout.constant";

const LandingPageFooter = () => {
  return (
    <footer className="mt-12 border-t border-zinc-800 bg-[#141417] text-slate-300">
      <div className="mx-auto grid max-w-screen-xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-12 lg:px-8 lg:py-16">
        <div className="space-y-4 lg:col-span-5">
          <Link href="/" className="inline-block">
            <Image
              src="/images/general/logo.png"
              alt="Acara home"
              className="h-10 w-auto object-contain"
              width={160}
              height={50}
            />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-slate-300">
            Discover concerts, festivals, and live gatherings across Indonesia
            with verified online ticket booking.
          </p>
          <div className="space-y-1 text-sm text-slate-300">
            <p>Jl. Jend. Sudirman No. 123, Jakarta</p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href="mailto:hello@acara.id"
                className="underline decoration-slate-500 underline-offset-4 transition-colors hover:text-white"
              >
                hello@acara.id
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="tel:+6234567890"
                className="underline decoration-slate-500 underline-offset-4 transition-colors hover:text-white"
              >
                +62 3456 7890
              </a>
            </p>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Navigation
          </h2>
          <ul className="space-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={`footer-nav-${item.label}`}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center text-slate-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/about/tech"
                className="inline-flex min-h-[36px] items-center text-slate-300 transition-colors hover:text-white"
              >
                Tech Used
              </Link>
            </li>
            <li>
              <Link
                href="/about/creator"
                className="inline-flex min-h-[36px] items-center text-slate-300 transition-colors hover:text-white"
              >
                Creator
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:items-end">
          <div className="space-y-3 lg:text-right">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Connect
            </h2>
            <div className="flex items-center gap-3 lg:justify-end">
              {SOCIAL_ITEMS.map((item) => (
                <a
                  key={`footer-social-${item.label}`}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 text-xl text-slate-300 transition-colors hover:border-white hover:text-white"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <p className="text-xs text-slate-400">
            © 2026 Acara. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default LandingPageFooter;
