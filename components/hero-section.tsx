import { LupoButton } from "./lupo-button"
import { BlueprintTile } from "./blueprint-tile"
import { LogoMark } from "./logo"
import { AgentNote } from "./agent-note"
import { heroContent, heroFeatures } from "@/lib/content"

interface HeroSectionProps {
  onSectionChange?: (section: string) => void
}

export function HeroSection({ onSectionChange }: HeroSectionProps) {
  return (
    <div className="space-y-10">
      {/* Cinematic Hero Header */}
      <section
        aria-labelledby="hero-heading"
        className="relative isolate overflow-hidden rounded-2xl border border-foreground/10 bg-background px-6 py-16 sm:py-20 text-center"
      >
        {/* Layered cinematic lighting — decorative */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {/* Top spotlight */}
          <div className="absolute left-1/2 top-[-30%] h-[70%] w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--electric-primary)_22%,transparent),transparent_70%)] blur-2xl" />
          {/* Lower secondary glow */}
          <div className="absolute left-[15%] bottom-[-25%] h-[55%] w-[55%] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--electric-secondary)_16%,transparent),transparent_70%)] blur-3xl" />
          {/* Fine grid for depth */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `
                linear-gradient(90deg, color-mix(in oklab, var(--foreground) 25%, transparent) 1px, transparent 1px),
                linear-gradient(color-mix(in oklab, var(--foreground) 25%, transparent) 1px, transparent 1px)
              `,
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            }}
          />
          {/* Vignette to deepen the edges */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,color-mix(in_oklab,var(--background)_75%,transparent)_100%)]" />
        </div>

        <div className="mx-auto max-w-3xl">
          {/* Brand lockup: logo + wordmark sit together as one unit */}
          <div className="mb-6 inline-flex items-center gap-2.5">
            <LogoMark className="h-9 w-9 drop-shadow-[0_0_24px_color-mix(in_oklab,var(--electric-primary)_45%,transparent)]" />
            <span className="font-display text-xl font-semibold tracking-tight text-foreground">
              {heroContent.wordmark}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mb-5 text-balance font-display text-4xl leading-[1.1] text-foreground sm:text-5xl lg:text-6xl"
          >
            {heroContent.title}
          </h1>

          <p className="mx-auto mb-10 max-w-md text-balance text-base leading-relaxed text-foreground/65 sm:text-lg">
            {heroContent.description}
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <LupoButton
              variant="primary"
              size="lg"
              onClick={() => onSectionChange?.(heroContent.primaryCta.section)}
              aria-label="Browse the component library"
            >
              {heroContent.primaryCta.label}
            </LupoButton>
            <LupoButton
              variant="secondary"
              size="lg"
              onClick={() => onSectionChange?.(heroContent.secondaryCta.section)}
              aria-label="See the color and typography foundations"
            >
              {heroContent.secondaryCta.label}
            </LupoButton>
          </div>
        </div>
      </section>

      <AgentNote section="overview" />

      {/* Feature Grid */}
      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="sr-only">Key features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {heroFeatures.map((feature) => {
            const Icon = feature.icon
            return (
              <BlueprintTile
                key={feature.title}
                icon={<Icon className="w-5 h-5" aria-hidden="true" />}
                title={feature.title}
                description={feature.description}
                label={feature.label}
                onClick={() => onSectionChange?.(feature.section)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    onSectionChange?.(feature.section)
                  }
                }}
                aria-label={`${feature.title} — go to ${feature.section}`}
              />
            )
          })}
        </div>
      </section>
    </div>
  )
}
