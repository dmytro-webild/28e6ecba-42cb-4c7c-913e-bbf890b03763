import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";

type Work = {
  title: string;
  category: string;
  description?: string;
  imageSrc?: string;
  image?: string;
  imageAlt?: string;
  alt?: string;
  href?: string;
};

type GalleryWordPanelsProps = {
  label?: string;
  title?: string;
  items?: Work[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Work[] = [
  {
    title: "Halden",
    category: "E-Commerce / Brand",
    description: "Brand identity, digital platform, and e-commerce experience for quiet goods.",
    imageSrc: "https://img.b2bpic.net/free-photo/design-white-envelope-business-cards_23-2148500504.jpg",
    imageAlt: "Design white envelope and business cards"
  },
  {
    title: "Fjord",
    category: "Identity & Editorial",
    description: "Digital journal, editorial platform, and field guides for cold water expeditions.",
    imageSrc: "https://img.b2bpic.net/free-photo/tourist-man-sitting-trolltunga-enjoys-beautiful-view-norwegian-fjord_613910-20618.jpg",
    imageAlt: "Tourist man sitting in the Trolltunga and enjoys the beautiful view of the Norwegian fjord."
  },
  {
    title: "Marlo",
    category: "Web Platform & Design",
    description: "Brand identity, web experience, and digital ordering platform for specialty cafes.",
    imageSrc: "https://img.b2bpic.net/free-photo/cafe-bar-hotel-loft-style_1150-10724.jpg",
    imageAlt: "cafe and bar in hotel loft style"
  },
  {
    title: "Vinter",
    category: "Architecture & Portfolio",
    description: "Minimalist online portfolio and project archive showcasing sustainable alpine architecture.",
    imageSrc: "https://img.b2bpic.net/free-photo/house-layout-floorplan-blueprint-sketch-concept_53876-167133.jpg",
    imageAlt: "House Layout Floorplan Blueprint Sketch Concept"
  }
];

export default function GalleryWordPanels({
  label = "04 / Selected Work",
  title = "Ideas out in the world.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryWordPanelsProps) {
  const mappedItems: LiquidGlassItem[] = items.map((item) => ({
    title: item.title,
    subtitle: item.category,
    category: item.category,
    description: item.description,
    image: item.imageSrc || item.image || "",
    alt: item.imageAlt || item.alt || item.title,
    href: item.href,
  }));

  return (
    <LiquidGlassCarousel
      label={label}
      title={title}
      items={mappedItems}
      lensColor="#10b981"
      ariaLabel={ariaLabel ?? "Gallery"}
      className={className}
    />
  );
}
