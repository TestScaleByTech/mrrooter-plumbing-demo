import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";

import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur">
      <div className="container pt-4">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-slate-950/75 px-5 py-3 shadow-punch">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-red-500 text-sm font-black text-white">
              MR
            </div>
            <div>
              <p className="font-heading text-lg font-semibold text-white">
                Mr. Rooter Plumbing
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-sky-200/80">
                Greater Austin
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-200 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="tel:5125550136"
              className="flex items-center gap-2 text-sm font-semibold text-slate-100"
            >
              <PhoneCall className="h-4 w-4 text-sky-300" />
              (512) 555-0136
            </a>
            <Button asChild size="sm">
              <Link href="/services">
                Book Service
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
