import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "pf-heading",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow ? <p className="pf-section-label">{eyebrow.replace(/^\d+\s*\/\s*/, "")}</p> : null}
      <h2 className="pf-section-title">
        {title}
      </h2>
      {description ? (
        <p className="pf-heading-description">
          {description}
        </p>
      ) : null}
    </div>
  );
}
