export type PageType = 'home' | 'seo-service' | 'dev-service';

export interface NavProps {
  activePage: PageType;
  setActivePage: (page: PageType) => void;
  handleCTAClick: () => void;
}

export interface BentoGridProps {
  setActivePage: (page: PageType) => void;
}

export interface ServicePageProps {
  onBack: () => void;
  onCTA: () => void;
}
