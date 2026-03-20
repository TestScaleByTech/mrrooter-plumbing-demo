import Link from "next/link";
import { Clock3, MapPin, PhoneCall } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="container grid gap-10 py-12 lg:grid-cols-[1.2fr,0.8fr,0.8fr]">
        <div className="space-y-4">
          <p className="font-heading text-2xl font-semibold text-white">
            Clean workmanship. Fast dispatch. No guesswork.
          </p>
          <p className="max-w-xl text-sm text-slate-300">
            Demo concept for a local plumbing company focused on emergency response, clear
            pricing cues, and high-trust service messaging.
          </p>
        </div>

        <div className="space-y-3 text-sm text-slate-300">
          <p className="font-semibold uppercase tracking-[0.22em] text-sky-200">Contact</p>
          <p className="flex items-center gap-2">
            <PhoneCall className="h-4 w-4 text-red-300" />
            (512) 555-0136
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-red-300" />
            Austin, Round Rock, Cedar Park, Pflugerville
          </p>
          <p className="flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-red-300" />
            24/7 emergency plumbing dispatch
          </p>
        </div>

        <div className="space-y-3 text-sm text-slate-300">
          <p className="font-semibold uppercase tracking-[0.22em] text-sky-200">Explore</p>
          <Link href="/" className="block transition hover:text-white">
            Home
          </Link>
          <Link href="/services" className="block transition hover:text-white">
            Services
          </Link>
        </div>
      </div>
    </footer>
  );
}
