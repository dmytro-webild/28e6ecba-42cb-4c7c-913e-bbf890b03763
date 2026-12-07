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
    imageSrc: "https://img.b2bpic.net/free-photo/3d-rendering-computer-desk_23-2151004340.jpg",
    imageAlt: "3d rendering of computer desk"
  },
  {
    title: "Fjord",
    category: "Identity & Editorial",
    description: "Digital journal, editorial platform, and field guides for cold water expeditions.",
    imageSrc: "https://img.b2bpic.net/free-photo/male-engineer-designs-3d-prototypes-modern-industrial-interface_482257-124582.jpg",
    imageAlt: "Male engineer designs 3D prototypes in a modern industrial interface"
  },
  {
    title: "Marlo",
    category: "Web Platform & Design",
    description: "Brand identity, web experience, and digital ordering platform for specialty cafes.",
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-prism-light-concept_23-2148599230.jpg",
    imageAlt: "Beautiful prism light concept"
  },
  {
    title: "Vinter",
    category: "Architecture & Portfolio",
    description: "Minimalist online portfolio and project archive showcasing sustainable alpine architecture.",
    imageSrc: "https://img.b2bpic.net/free-photo/female-editor-designer-retouches-photos-dual-monitors-desktop_482257-126858.jpg",
    imageAlt: "Female editor designer retouches photos on dual monitors desktop"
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
