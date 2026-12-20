export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category?: string;
  // Intrinsic dimensions control the masonry aspect ratio cleanly
  width: number;
  height: number;
}

/**
 * ============================================================
 * GALLERY DATA — ADD OR SWAP PHOTOS HERE
 * ============================================================
 * How to replace placeholders with real photos:
 * 1. Drop your image files (JPG, PNG, or WebP) into `/public/gallery/`.
 * 2. Update the `src` path below (e.g. "/gallery/devfest-stage.jpg").
 * 3. Match `width` and `height` roughly to the photo's natural aspect ratio
 *    (e.g. 1200x800 for landscape, 900x1200 for portrait) so masonry flows smoothly.
 */
export const galleryData: GalleryItem[] = [
  {
    id: "gallery-01",
    src: "/gallery/gallery-01.svg",
    alt: "Neon placeholder artwork representing DevFest Haripur 2026 keynote moments",
    caption: "DevFest Haripur 2026 — Keynote & Community Highlights",
    category: "Tech Events",
    width: 600,
    height: 800,
  },
  {
    id: "gallery-02",
    src: "/gallery/gallery-02.svg",
    alt: "Neon placeholder artwork representing PAF-IAST Welfare Society fundraising drive",
    caption: "PAF-IAST Welfare Society — Relief & Fundraising Drive",
    category: "Welfare",
    width: 820,
    height: 540,
  },
  {
    id: "gallery-03",
    src: "/gallery/gallery-03.svg",
    alt: "Neon placeholder artwork representing Breast Cancer Awareness Symposium 2026",
    caption: "Breast Cancer Awareness Symposium 2026 — Auditorium Session",
    category: "Awareness",
    width: 720,
    height: 720,
  },
  {
    id: "gallery-04",
    src: "/gallery/gallery-04.svg",
    alt: "Neon placeholder artwork representing International Students Convention and Expo 2026",
    caption: "International Students Convention & Expo 2026 — Best Ambassador Award",
    category: "Awards",
    width: 600,
    height: 840,
  },
  {
    id: "gallery-05",
    src: "/gallery/gallery-05.svg",
    alt: "Neon placeholder artwork representing Project Rahmat community outreach",
    caption: "Project Rahmat — Community Outreach & Orphan Support",
    category: "Welfare",
    width: 860,
    height: 560,
  },
  {
    id: "gallery-06",
    src: "/gallery/gallery-06.svg",
    alt: "Neon placeholder artwork representing GDGoC PAF-IAST workshop session",
    caption: "GDGoC PAF-IAST — Hands-on Developer Workshop",
    category: "Tech Events",
    width: 700,
    height: 520,
  },
  {
    id: "gallery-07",
    src: "/gallery/gallery-07.svg",
    alt: "Neon placeholder artwork representing Healthcare Information Management System design",
    caption: "Software Engineering Lab — UML & System Architecture Sprint",
    category: "Projects",
    width: 640,
    height: 780,
  },
  {
    id: "gallery-08",
    src: "/gallery/gallery-08.svg",
    alt: "Neon placeholder artwork representing volunteer leadership team",
    caption: "500+ Volunteers — Collaboration & Event Coordination Team",
    category: "Leadership",
    width: 840,
    height: 580,
  },
  {
    id: "gallery-09",
    src: "/gallery/gallery-09.svg",
    alt: "Neon placeholder artwork representing campus tech meetup at Haripur",
    caption: "PAF-IAST Campus — Building & Lifting Together",
    category: "Community",
    width: 700,
    height: 700,
  },
];
