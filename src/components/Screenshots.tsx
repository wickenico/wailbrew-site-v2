import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import casksDark from "@/assets/1.0/casks-dark.webp";
import casksLight from "@/assets/1.0/casks-light.webp";
import dashboardDark from "@/assets/1.0/dashboard-dark.webp";
import dashboardLight from "@/assets/1.0/dashboard-light.webp";
import installedDark from "@/assets/1.0/installed-dark.webp";
import installedLight from "@/assets/1.0/installed-light.webp";
import outdatedDark from "@/assets/1.0/outdated-dark.webp";
import packageInspectorDark from "@/assets/1.0/package-inspector-dark.webp";
import securityDark from "@/assets/1.0/security-dark.webp";
import settingsDark from "@/assets/1.0/settings-dark.webp";
import trendingDark from "@/assets/1.0/trending-dark.webp";
import { Button } from "@/components/ui/button";

const screenshots = [
  {
    src: dashboardDark,
    alt: "WailBrew dashboard showing installed packages, updates and library statistics in dark mode",
    caption: "Dashboard — see your Homebrew library and available updates at a glance.",
  },
  {
    src: installedDark,
    alt: "Installed Homebrew formulae with versions, sizes and package actions in dark mode",
    caption: "Installed formulae — search, filter and manage your packages.",
  },
  {
    src: casksDark,
    alt: "Installed Homebrew casks in grid view with app icons in dark mode",
    caption: "Installed casks — browse your Mac apps in a visual grid.",
  },
  {
    src: outdatedDark,
    alt: "Outdated packages with installed and latest versions and bulk update selection",
    caption: "Updates — review available versions and select packages to upgrade.",
  },
  {
    src: packageInspectorDark,
    alt: "Node.js package inspector with version, license, aliases and dependencies",
    caption: "Package Inspector — explore detailed package information and dependencies.",
  },
  {
    src: trendingDark,
    alt: "Trending Homebrew formulae ranked by installation count",
    caption: "Trending — discover popular packages from Homebrew's public analytics.",
  },
  {
    src: securityDark,
    alt: "Security scan with vulnerability findings, severity filters and an incomplete-scan warning",
    caption: "Security — review known vulnerability findings and scan coverage.",
  },
  {
    src: settingsDark,
    alt: "WailBrew general settings with appearance, language, startup behavior and system information",
    caption: "Settings — personalize appearance, language and startup behavior.",
  },
  {
    src: dashboardLight,
    alt: "WailBrew dashboard in light mode",
    caption: "Dashboard in light mode.",
  },
  {
    src: installedLight,
    alt: "Installed Homebrew formulae in light mode",
    caption: "Installed formulae in light mode.",
  },
  {
    src: casksLight,
    alt: "Installed Homebrew casks in grid view in light mode",
    caption: "Installed casks in light mode.",
  },
];

export const Screenshots = () => {
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    const next = (index + direction + screenshots.length) % screenshots.length;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: next * track.clientWidth, behavior: reduceMotion ? "instant" : "smooth" });
  };

  return (
    <section id="screenshots" className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">See it in action</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the WailBrew 1.0 interface in dark and light mode.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <section
            ref={trackRef}
            aria-label="WailBrew screenshots"
            // biome-ignore lint/a11y/noNoninteractiveTabindex: the scroll container must be focusable for arrow-key navigation
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                scroll(event.key === "ArrowRight" ? 1 : -1);
              }
            }}
            onScroll={(event) => {
              const track = event.currentTarget;
              if (track.clientWidth > 0) {
                setActiveIndex(
                  Math.max(0, Math.min(screenshots.length - 1, Math.round(track.scrollLeft / track.clientWidth))),
                );
              }
            }}
            className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-primary"
          >
            {screenshots.map((screenshot) => (
              <figure key={screenshot.alt} className="w-full shrink-0 snap-center">
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  loading="lazy"
                  decoding="async"
                  width={1545}
                  height={993}
                  className="w-full h-auto"
                />
                <figcaption className="mt-5 text-center text-base text-muted-foreground">
                  {screenshot.caption}
                </figcaption>
              </figure>
            ))}
          </section>
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous screenshot"
            onClick={() => scroll(-1)}
            className="absolute top-[40%] -translate-y-1/2 left-3 lg:-left-12 h-8 w-8 rounded-full"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next screenshot"
            onClick={() => scroll(1)}
            className="absolute top-[40%] -translate-y-1/2 right-3 lg:-right-12 h-8 w-8 rounded-full"
          >
            <ArrowRight className="h-4 w-4" />
          </Button>
          <p aria-live="polite" className="mt-3 text-center text-sm text-muted-foreground tabular-nums">
            {activeIndex + 1} / {screenshots.length}
          </p>
        </div>
      </div>
    </section>
  );
};
