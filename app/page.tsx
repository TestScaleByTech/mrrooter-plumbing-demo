import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Droplets,
  Flame,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { value: "24/7", label: "Emergency dispatch" },
  { value: "Upfront", label: "Pricing before work begins" },
  { value: "Same-day", label: "Drain and leak appointments" }
];

const serviceCards = [
  {
    title: "Drain Clearing",
    copy: "HydroScrub jetting, auger service, and camera inspection for stubborn backups.",
    icon: Droplets
  },
  {
    title: "Water Heater Repair",
    copy: "Tank and tankless diagnostics with replacement options when repair is not worth it.",
    icon: Flame
  },
  {
    title: "Leak Detection",
    copy: "Hidden leak tracing for slab, wall, and yard line issues without guesswork.",
    icon: Wrench
  }
];

const testimonials = [
  {
    quote:
      "They treated the burst pipe like an emergency, not a next-week callback. Clean job, clear quote, fast finish.",
    author: "Sienna T.",
    area: "Travis Heights"
  },
  {
    quote:
      "The technician showed the camera feed, explained the clog, and fixed it the same morning. Exactly what a local service site should promise.",
    author: "Marcus R.",
    area: "Round Rock"
  }
];

const faqs = [
  {
    q: "Do you really answer emergency calls after hours?",
    a: "Yes. This concept site is built around 24/7 emergency positioning, with dispatch messaging surfaced in the hero, service CTA, and footer."
  },
  {
    q: "Can the site support local service-area SEO pages later?",
    a: "Yes. The structure is already ready for expansion into location pages, seasonal landing pages, and service-specific conversion funnels."
  },
  {
    q: "Is this designed to feel more premium than a generic contractor template?",
    a: "Yes. The visual system leans into bold typography, layered gradients, and custom SVG artwork instead of commodity stock imagery."
  }
];

export default function HomePage() {
  return (
    <div className="pb-20">
      <section className="container pt-10">
        <div className="hero-panel relative overflow-hidden rounded-[40px] border border-white/10 px-6 py-10 shadow-punch md:px-10 md:py-12 lg:px-14 lg:py-16">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-red-500/15 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-sky-400/15 blur-3xl" />
          <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="relative z-10 space-y-8">
              <Badge variant="warm">Trusted Plumbing Demo</Badge>
              <div className="space-y-5">
                <h1 className="font-heading max-w-3xl text-5xl font-semibold leading-[0.95] text-white md:text-7xl">
                  Fast help for leaks, clogs, and plumbing emergencies across Austin.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-200">
                  A two-page website concept for Mr. Rooter Plumbing built to convert high-intent
                  homeowners with visible emergency response, clear service depth, and premium trust
                  cues.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/services">
                    Explore Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <a href="tel:5125550136">
                    Call 24/7 Dispatch
                  </a>
                </Button>
              </div>

              <div className="grid gap-4 pt-4 md:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[24px] border border-white/10 bg-white/5 p-4"
                  >
                    <p className="font-heading text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <Card className="soft-panel overflow-hidden border-white/10">
                <CardContent className="grid gap-8 p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-sky-200">
                        Dispatch board
                      </p>
                      <p className="mt-2 font-heading text-3xl font-semibold text-white">
                        Ready for burst pipes, drain backups, and failing water heaters.
                      </p>
                    </div>
                    <div className="rounded-full bg-red-500/15 p-3">
                      <Sparkles className="h-6 w-6 text-red-200" />
                    </div>
                  </div>

                  <img
                    src="/graphics/hero-plumbing-grid.svg"
                    alt="Illustrated plumbing service dashboard"
                    className="w-full rounded-[28px] border border-white/10 bg-slate-950/40"
                  />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[24px] border border-sky-300/15 bg-sky-400/10 p-4">
                      <p className="text-sm font-semibold text-white">Emergency leak response</p>
                      <p className="mt-1 text-sm text-slate-200">
                        Faster reassurance for late-night pipe breaks and active water damage.
                      </p>
                    </div>
                    <div className="rounded-[24px] border border-red-300/15 bg-red-400/10 p-4">
                      <p className="text-sm font-semibold text-white">Homeowner-first copy</p>
                      <p className="mt-1 text-sm text-slate-200">
                        Service explanations that reduce hesitation before the call.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-24">
        <SectionHeading
          eyebrow="Why this works"
          title="A plumbing site that looks urgent, capable, and local."
          body="The layout balances conversion pressure with professionalism: bold response messaging up top, proof-driven service cards in the middle, and FAQ clarity below."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            {
              title: "Visible trust signals",
              copy: "Licensing, workmanship guarantees, and review sentiment are presented before the user has to hunt for them.",
              icon: ShieldCheck
            },
            {
              title: "Frictionless next step",
              copy: "Every major section gives the visitor a direct path to either call or book a service appointment.",
              icon: Clock3
            },
            {
              title: "Clear technical depth",
              copy: "The service menu speaks to real homeowner problems rather than generic trade jargon alone.",
              icon: BadgeCheck
            }
          ].map((item) => (
            <Card key={item.title} className="soft-panel border-white/10">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8">
                  <item.icon className="h-6 w-6 text-sky-200" />
                </div>
                <CardTitle className="font-heading text-2xl text-white">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-slate-300">{item.copy}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mt-24">
        <SectionHeading
          eyebrow="Core services"
          title="The homepage previews exactly what high-intent visitors need."
          body="Each card is short enough to scan quickly but specific enough to match how homeowners describe the problem in their own words."
          action={
            <Button asChild variant="secondary">
              <Link href="/services">
                Full service page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          }
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {serviceCards.map((service) => (
            <Card key={service.title} className="soft-panel border-white/10">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/70">
                  <service.icon className="h-6 w-6 text-red-200" />
                </div>
                <CardTitle className="font-heading text-2xl text-white">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-7 text-slate-300">{service.copy}</p>
                <div className="flex items-center gap-2 text-sm font-semibold text-sky-200">
                  <Star className="h-4 w-4" />
                  High-converting homeowner language
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mt-24">
        <div className="grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
          <img
            src="/graphics/service-van-scene.svg"
            alt="Illustrated service van and plumbing technician"
            className="w-full rounded-[32px] border border-white/10 bg-slate-950/40"
          />
          <Card className="soft-panel border-white/10">
            <CardContent className="p-8">
              <SectionHeading
                eyebrow="Trust and urgency"
                title="A homeowner should know within five seconds that this team can handle the problem."
                body="The copy architecture stacks emergency messaging, neighborhood coverage, and workmanship signals before the page asks for action."
                accent="warm"
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Upfront options before the wrench comes out",
                  "Clean arrival windows and dispatch updates",
                  "Local service area emphasis for SEO expansion",
                  "Review snippets positioned near primary CTAs"
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="container mt-24">
        <SectionHeading
          eyebrow="Customer confidence"
          title="Testimonials reinforce speed, clarity, and professionalism."
          body="For home services, the proof points need to sound like real job outcomes: fast response, clean work, and an explanation of the fix."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="soft-panel border-white/10">
              <CardContent className="space-y-6 p-8">
                <div className="flex gap-1 text-red-300">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-lg leading-8 text-slate-100">“{testimonial.quote}”</p>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-slate-300">{testimonial.area}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mt-24">
        <div className="grid gap-8 rounded-[36px] border border-white/10 bg-gradient-to-r from-sky-400/15 via-slate-900/70 to-red-400/15 px-6 py-10 md:px-10 lg:grid-cols-[0.9fr,1.1fr]">
          <div className="space-y-4">
            <Badge>FAQ</Badge>
            <h2 className="font-heading text-4xl font-semibold text-white">
              Questions prospects usually ask before they trust the call.
            </h2>
            <p className="text-base leading-7 text-slate-200">
              This section makes the demo feel complete and gives the future production site a
              template for handling objections without cluttering the hero.
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
