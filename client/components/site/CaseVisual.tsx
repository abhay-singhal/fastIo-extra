import { getService, type CaseStudy } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * Cover image for a case study: the photo when there is one, otherwise a
 * branded panel built from the icons of the services the project used.
 */
export function CaseVisual({
  study,
  width = 1200,
  className,
  imgClassName,
  eager = false,
}: {
  study: CaseStudy;
  width?: number;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  if (study.image) {
    return (
      <img
        src={study.image.replace(/w=\d+/, `w=${width}`)}
        alt=""
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn("h-full w-full object-cover", imgClassName, className)}
      />
    );
  }

  const icons = study.services
    .map((slug) => getService(slug))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div
      aria-hidden
      className={cn(
        "relative h-full w-full overflow-hidden bg-[#0B0F18]",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,240,255,0.22),transparent_55%),radial-gradient(circle_at_85%_75%,rgba(99,102,241,0.32),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className={cn("absolute inset-0 flex items-center justify-center gap-4", imgClassName)}>
        {icons.map((s, i) => (
          <div
            key={s!.slug}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#07090E]/60 text-brand shadow-[0_0_30px_-8px_rgba(0,240,255,0.5)] backdrop-blur md:h-16 md:w-16"
            style={{ transform: `translateY(${i % 2 ? 10 : -10}px)` }}
          >
            <s.icon className="h-6 w-6 md:h-7 md:w-7" />
          </div>
        ))}
      </div>
    </div>
  );
}
