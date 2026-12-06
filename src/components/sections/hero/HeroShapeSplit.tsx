import ScreenWellHero from "@/components/showcase/ScreenWellHero";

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

const SITE_SCREENS = [
  "https://img.b2bpic.net/free-photo/minimalist-black-office-desk-with-notebook_23-2151968893.jpg",
  "https://img.b2bpic.net/free-photo/road-swiss-alps-mountains-summer-cloudy-weather_8353-6433.jpg",
  "https://img.b2bpic.net/free-photo/cookies-treats-coffee-shop-counter-with-defocused-male-barista_23-2148824380.jpg",
  "https://img.b2bpic.net/free-photo/architecture-plan-blueprint-layout-work-concept_53876-124264.jpg",
  "https://img.b2bpic.net/free-photo/brunette-businesswoman-posing_23-2148142801.jpg",
  "https://img.b2bpic.net/free-photo/young-dark-haired-man-glasses-is-standing-near-whiteboard-office-he-wears-blue-shirt-dark-jacket-he-is-smiling-showing-sign-camera_197531-553.jpg",
  "https://img.b2bpic.net/free-photo/businesswoman-office-engages-communication-virtual-presentation-talking_482257-133582.jpg",
];

const HeroShapeSplit = ({
  tag = "00 / Intro",
  title = "Brands people remember.",
  description = "We craft interactive web experiences with 3D motion, smooth interactions, and performant code that elevate modern brands.",
  primaryButton = { text: "Start your project", href: "#contact" },
  secondaryButton = { text: "Explore work", href: "#gallery" },
  scrollLabel = "Scroll to discover",
  ariaLabel = "Intro",
  className,
}: HeroShapeSplitProps) => {
  return (
    <ScreenWellHero
      tag={tag}
      title={title}
      description={description}
      primaryButton={primaryButton}
      secondaryButton={secondaryButton}
      scrollLabel={scrollLabel}
      screens={SITE_SCREENS}
      ariaLabel={ariaLabel}
      className={className}
    />
  );
};

export default HeroShapeSplit;
