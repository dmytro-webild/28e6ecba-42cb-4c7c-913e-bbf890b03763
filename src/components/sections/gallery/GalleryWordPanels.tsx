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
    imageSrc: "https://images.pexels.com/photos/3851165/pexels-photo-3851165.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Halden brand identity design"
  },
  {
    title: "Fjord",
    category: "Identity & Editorial",
    description: "Digital journal, editorial platform, and field guides for cold water expeditions.",
    imageSrc: "https://images.pexels.com/photos/31783554/pexels-photo-31783554.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Fjord route field guide"
  },
  {
    title: "Marlo",
    category: "Web Platform & Design",
    description: "Brand identity, web experience, and digital ordering platform for specialty cafes.",
    imageSrc: "https://images.pexels.com/photos/8327756/pexels-photo-8327756.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Marlo coffee shop design"
  },
  {
    title: "Vinter",
    category: "Architecture & Portfolio",
    description: "Minimalist online portfolio and project archive showcasing sustainable alpine architecture.",
    imageSrc: "https://images.pexels.com/photos/14055666/pexels-photo-14055666.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Vinter architects portfolio"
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
