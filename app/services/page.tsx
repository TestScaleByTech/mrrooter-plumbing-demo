import Link from "next/link";
import {
  ArrowRight,
  CircleGauge,
  Droplets,
  Flame,
  House,
  LocateFixed,
  PhoneCall,
  ShieldCheck,
  Waves,
  Wrench
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const serviceList = [
  {
    title: "Emergency Plumbing",
    copy: "Burst pipes, active leaks, overflowing toilets, and no-water situations handled with after-hours urgency.",
    icon: PhoneCall
  },
  {
    title: "Drain Cleaning",
    copy: "Kitchen, bath, floor drain, and mainline clog work with auger and hydro jet options.",
    icon: Waves
  },
  {
    title: "Water Heaters",
    copy: "Repair, replacement, flush services, and tankless upgrade recommendations.",
    icon: Flame
  },
  {
    title: "Leak Detection",
    copy: "Pressure testing and targeted leak location for slab, wall, crawlspace, and irrigation tie-ins.",
    icon: LocateFixed
  },
  {
    title: "Fixture Installations",
    copy: "Toilets, faucets, disposals, showers, and utility-room plumbing upgrades.",
    icon: House
  },
  {
    title: "Sewer Diagnostics",
    copy: "Camera inspection, line mapping, and repair planning when the problem is deeper than a simple clog.",
    icon: CircleGauge
  }
];

const process = [
  "Dispatch confirms the issue type, urgency, and neighborhood before the visit.",
  "Technician inspects, explains the fault, and presents options before repair work starts.",
  "Work wraps with cleanup guidance, warranty reminders, and next-step recommendations."
];

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <section className="container pt-10">
        <div className="grid gap-8 rounded-[40px] border border-white/10 bg-slate-950/75 px-6 py-10 shadow-punch lg:grid-cols-[1.05fr,0.95fr] lg:px-12">
          <div className="space-y-6">
            <Badge variant="warm">Services and Service Areas</Badge>
            <h1 className="font-heading text-5xl font-semibold leading-[0.96] text-white md:text-7xl">
              Plumbing service pages should explain the fix, not just list the trade.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-200">
              This second page gives the demo a stronger sales path for paid traffic and local SEO.
              It groups real homeowner problems into service blocks, operating process, and service
              coverage.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <a href="tel:5125550136">
                  Request 24/7 Help
                  <PhoneCall className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/">
                  Back to Home
                </Link>
              </Button>
            </div>
          </div>

          <img
            src="/graphics/service-map-board.svg"
            alt="Illustrated service area and plumbing systems board"
            className="w-full rounded-[32px] border border-white/10 bg-slate-950/40"
          />
        </div>
      </section>

      <section className="container mt-24">
        <SectionHeading
          eyebrow="Full menu"
          title="A high-intent services page earns the click after the callout."
          body="The cards below are specific enough to work for conversion and broad enough to grow into dedicated landing pages later."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {serviceList.map((service) => (
            <Card key={service.title} className="soft-panel border-white/10">
              <CardHeader className="space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8">
                  <service.icon className="h-6 w-6 text-sky-200" />
                </div>
                <CardTitle className="font-heading text-2xl text-white">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-7 text-slate-300">{service.copy}</p>
                <div className="flex items-center gap-2 text-sm font-semibold text-red-200">
                  <ShieldCheck className="h-4 w-4" />
                  Clear homeowner expectations
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mt-24">
        <div className="grid gap-5 lg:grid-cols-[1.05fr,0.95fr]">
          <Card className="soft-panel border-white/10">
            <CardContent className="p-8">
              <SectionHeading
                eyebrow="How jobs flow"
                title="This page also communicates how the company operates in the field."
                body="Strong home-service sites lower anxiety by showing what happens next: response, diagnosis, option review, and clean completion."
              />
              <div className="mt-8 space-y-4">
                {process.map((step, index) => (
                  <div
                    key={step}
                    className="flex gap-4 rounded-[24px] border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-400/15 font-heading text-lg font-semibold text-sky-100">
                      {index + 1}
                    </div>
                    <p className="pt-1 text-sm leading-7 text-slate-200">{step}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="soft-panel border-white/10">
            <CardContent className="space-y-6 p-8">
              <Badge>Popular calls</Badge>
              <h2 className="font-heading text-3xl font-semibold text-white">
                The visuals can be swapped later, but the page already has a clear information
                hierarchy.
              </h2>
              <div className="grid gap-4">
                {[
                  { icon: Droplets, label: "Kitchen sink backups" },
                  { icon: Wrench, label: "Outdoor hose bib leaks" },
                  { icon: Flame, label: "No hot water this morning" }
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-[24px] border border-white/10 bg-slate-950/50 px-4 py-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-400/10">
                      <item.icon className="h-5 w-5 text-red-200" />
                    </div>
                    <p className="text-sm font-semibold text-slate-100">{item.label}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="container mt-24">
        <SectionHeading
          eyebrow="Service area"
          title="Local coverage matters on both conversion and search."
          body="These blocks give the future production site a clean place to expand neighborhood targeting without changing the design system."
          accent="warm"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            "Central Austin",
            "Round Rock",
            "Cedar Park",
            "Pflugerville"
          ].map((city) => (
            <div
              key={city}
              className="rounded-[26px] border border-white/10 bg-white/5 px-5 py-6"
            >
              <p className="font-heading text-2xl font-semibold text-white">{city}</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Same-day service messaging, neighborhood cues, and city-specific proof can land
                here.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mt-24">
        <div className="rounded-[36px] border border-white/10 bg-gradient-to-r from-red-400/15 via-slate-950/80 to-sky-400/15 px-6 py-10 md:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr] lg:items-center">
            <div className="space-y-4">
              <Badge>Conversion close</Badge>
              <h2 className="font-heading text-4xl font-semibold text-white md:text-5xl">
                Ready for a polished Vercel demo, GitHub delivery, and future expansion.
              </h2>
              <p className="text-base leading-7 text-slate-200">
                The demo is built so it can stay a lightweight static export today and still grow
                into a fuller Next.js marketing site later.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <Button asChild size="lg">
                <a href="tel:5125550136">
                  Call Dispatch
                  <PhoneCall className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/">
                  Review homepage
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
