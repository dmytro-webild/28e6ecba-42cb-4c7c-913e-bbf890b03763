import GlowTrailHero from "@/components/showcase/GlowTrailHero";

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const HeroShapeSplit = ({
  tag = "00 / Intro",
  title = "Brands people remember.",
  description = "We craft interactive web experiences with 3D motion, smooth interactions, and performant code that elevate modern brands.",
  primaryButton = { text: "Start your project", href: "#contact" },
  secondaryButton = { text: "Explore work", href: "#gallery" },
  scrollLabel = "Scroll to discover",
  introDelay = 0,
  ariaLabel,
  className,
}: HeroShapeSplitProps) => {
  return (
    <GlowTrailHero
      tag={tag}
      title={title}
      description={description}
      primaryButton={primaryButton}
      secondaryButton={secondaryButton}
      scrollLabel={scrollLabel}
      introDelay={introDelay}
      ariaLabel={ariaLabel ?? "Intro"}
      className={className}
    />
  );
};

export default HeroShapeSplit;
