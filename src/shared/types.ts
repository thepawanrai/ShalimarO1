export type ProjectCategory =
  | 'Apartments'
  | 'Villas'
  | 'Premium Residences'
  | 'Commercial';

export type PublishedStatus = 'Ongoing' | 'Completed';

export interface SpecificationGroup {
  area: string;
  details: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  subCategories: ProjectCategory[];
  publishedStatus: PublishedStatus;
  shortDescription: string;
  overview: string;
  phaseNote?: string | null;
  reraNumber: string;
  configuration: string;
  projectHighlights: string[];
  towers: string | null;
  units: string | null;
  floors: string | null;
  amenities: string[];
  specifications: SpecificationGroup[] | null;
  logoImage: string;
  cardImage: string;
  heroImage: string;
  floorPlanImages: string[];
  galleryImages: string[];
  brochureUrl: string | null;
  constructionUpdateUrl: string | null;
  officialProjectUrl: string;
  lastVerifiedDate: string;
}

export interface DesignPartner {
  name: string;
  role: string;
  note: string;
  logoImage: string;
  logoTheme: 'dark' | 'light';
}

export interface LifestyleFeature {
  id: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  image: string;
  imageNote: string;
}

export interface ClubOneData {
  name: string;
  classification: string;
  promoterRera: string;
  headline: string;
  overview: string;
  facilities: string[];
  logoImage: string;
  coverImage: string;
  bannerImage: string;
  officialUrl: string;
  lastVerifiedDate: string;
}

export interface TownshipHighlight {
  label: string;
  value: string;
  note: string;
}
