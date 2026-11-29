export type ProjectCategory = "Residential" | "Interior";
export type ProjectSize = "wide" | "tall" | "square";
export type ProjectStatus = "Completed" | "Ongoing";

export type ProjectListingItem = {
  title: string;
  type: ProjectCategory;
  image: string;
  to: string;
  slug: string;
  size: ProjectSize;
  status: ProjectStatus;
};

export type ProjectDetailItem = {
  category: ProjectCategory;
  title: string;
  subtitle: string;
  hero: string;
  gallery: string[];
  status: string;
  location: string;
  builtUpArea: string;
  plotArea: string;
};

export const PROJECT_FILTERS = [
  "All Projects",
  "Residential",
  "Interior",
  "Completed",
  "Ongoing",
] as const;

export const PROJECT_LISTING_ITEMS: ProjectListingItem[] = [
  {
    title: "Mr. Arumugam",
    type: "Residential",
    image: "/images/pro/aru1.jpg",
    to: "/projects/arumugam-residency",
    slug: "arumugam-residency",
    size: "square",
    status: "Ongoing",
  },
  {
    title: "Mr. Kannan",
    type: "Residential",
    image: "/images/pro/kan1.jpeg",
    to: "/projects/kannan-residency",
    slug: "kannan-residency",
    size: "square",
    status: "Completed",
  },
  {
    title: "Sobana",
    type: "Residential",
    image: "/images/pro/sob1.jpeg",
    to: "/projects/shobana-residency",
    slug: "shobana-residency",
    size: "square",
    status: "Completed",
  },
  {
    title: "Selvi",
    type: "Residential",
    image: "/images/pro/selvi.jpeg",
    to: "/projects/selvi",
    slug: "selvi",
    size: "square",
    status: "Completed",
  },
  {
    title: "Gomathi",
    type: "Residential",
    image: "/images/pro/go1.jpeg",
    to: "/projects/gomathi",
    slug: "gomathi",
    size: "square",
    status: "Completed",
  },
  {
    title: "Sivakumar",
    type: "Residential",
    image: "/images/pro/siva.jpg",
    to: "/projects/sivakumar",
    slug: "sivakumar",
    size: "square",
    status: "Completed",
  },
  {
    title: "Mr. Dinesh",
    type: "Residential",
    image: "/images/pro/dd%20(2).jpeg",
    to: "/projects/mr-dinesh",
    slug: "mr-dinesh",
    size: "square",
    status: "Completed",
  },
];

export const PROJECT_DETAILS: Record<string, ProjectDetailItem> = {
  "arumugam-residency": {
    category: "Residential",
    title: "Mr. Arumugam",
    subtitle: "Ongoing residential project in Puthukuppam, Puducherry.",
    hero: "/images/pro/aru1.jpg",
    gallery: ["/images/pro/aru1.jpg", "/images/pro/aru2.jpg"],
    status: "Ongoing",
    location: "Puthukuppam, Puducherry",
    builtUpArea: "1273 sq ft",
    plotArea: "804 sq ft",
  },
  "kannan-residency": {
    category: "Residential",
    title: "Mr. Kannan",
    subtitle: "Completed residential project in Moorthikuppam, Puducherry.",
    hero: "/images/pro/kan1.jpeg",
    gallery: [
      "/images/pro/kan1.jpeg",
      "/images/pro/kan2.jpeg",
      "/images/pro/kan3.jpeg",
      "/images/pro/kan4.jpeg",
    ],
    status: "Completed",
    location: "Moorthikuppam, Puducherry",
    builtUpArea: "1262 sq ft",
    plotArea: "2275 sq ft",
  },
  "shobana-residency": {
    category: "Residential",
    title: "Sobana",
    subtitle: "Completed residential project in Pinnachikuppam, Puducherry.",
    hero: "/images/pro/sob2.jpeg",
    gallery: [
      "/images/pro/sob1.jpeg",
      "/images/pro/sob2.jpeg",
      "/images/pro/sob3.jpeg",
      "/images/pro/sob4.jpeg",
      "/images/pro/sob5.jpeg",
      "/images/pro/sob6.jpg",
    ],
    status: "Completed",
    location: "Pinnachikuppam, Puducherry",
    builtUpArea: "2467 sq ft",
    plotArea: "2327 sq ft",
  },
  selvi: {
    category: "Residential",
    title: "Selvi",
    subtitle: "Completed residential project in Nannilam, Thiruvarur.",
    hero: "/images/pro/selvi.jpeg",
    gallery: ["/images/pro/selvi.jpeg"],
    status: "Completed",
    location: "Nannilam, Thiruvarur",
    builtUpArea: "2052 sq ft",
    plotArea: "1335 sq ft",
  },
  gomathi: {
    category: "Residential",
    title: "Gomathi",
    subtitle: "Completed residential project in Pinnachikuppam, Puducherry.",
    hero: "/images/pro/go1.jpeg",
    gallery: [
      "/images/pro/go1.jpeg",
      "/images/pro/go2.jpeg",
      "/images/pro/go3.jpeg",
      "/images/pro/go4.jpg",
      "/images/pro/go5.jpeg",
    ],
    status: "Completed",
    location: "Pinnachikuppam, Puducherry",
    builtUpArea: "2820 sq ft",
    plotArea: "2205 sq ft",
  },
  sivakumar: {
    category: "Residential",
    title: "Sivakumar",
    subtitle: "Completed residential project in Moorthikuppam, Puducherry.",
    hero: "/images/pro/siva.jpg",
    gallery: ["/images/pro/siva.jpg"],
    status: "Completed",
    location: "Moorthikuppam, Puducherry",
    builtUpArea: "2820 sq ft",
    plotArea: "2205 sq ft",
  },
  "mr-dinesh": {
    category: "Residential",
    title: "Mr. Dinesh",
    subtitle: "Completed residential project in Villianur, Puducherry.",
    hero: "/images/pro/dd%20(2).jpeg",
    gallery: [
      "/images/pro/dd%20(2).jpeg",
      "/images/pro/dd%20(3).jpeg",
      "/images/pro/dd%20(5).jpeg",
      "/images/pro/dd%20(8).jpeg",
    ],
    status: "Completed",
    location: "Villianur, Puducherry",
    builtUpArea: "2200 sq ft",
    plotArea: "1885 sq ft",
  },
};

export function getProjectBySlug(slug: string) {
  return PROJECT_DETAILS[slug] ?? null;
}
