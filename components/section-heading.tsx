import { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body: string;
  accent?: "default" | "warm";
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  accent = "default",
  action
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-4">
        <Badge variant={accent}>{eyebrow}</Badge>
        <div className="space-y-3">
          <h2 className="font-heading text-3xl font-semibold text-white md:text-5xl">
            {title}
          </h2>
          <p className="text-base leading-7 text-slate-300 md:text-lg">{body}</p>
        </div>
      </div>
      {action}
    </div>
  );
}
