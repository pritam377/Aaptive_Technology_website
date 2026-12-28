export type ServiceSlug = 'cad' | 'cae' | 'plm' | 'iot' | 'mes' | 'ai';

export type RouteKey =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'service'; slug: ServiceSlug };

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceUseCase {
  title: string;
  description: string;
}

export interface ServiceData {
  slug: ServiceSlug;
  index: string;
  kicker: string;
  shortTitle: string;
  navSubtitle: string;
  iconName: 'box' | 'analytics' | 'network' | 'sensors' | 'factory' | 'brain';
  headerCta: string;
  heroTitle: string;
  heroDescription: string;
  primaryCta: string;
  cardTitle: string;
  cardDescription: string;
  mobileCardTitle: string;
  mobileCardDescription: string;
  cardCta: string;
  formOptionLabel: string;
  overview: string;
  images?: {
    src: string;
    alt: string;
  }[];
  visualType?: 'plm-diagram' | 'ai-telemetry';
  capabilities: ServiceCapability[];
  useCases: ServiceUseCase[];
  deliverables: string[];
  bottomCtaHeading: string;
  bottomCtaBody: string;
  bottomCtaButton: string;
}

export interface AssessmentSubmission {
  id: string;
  company: string;
  email: string;
  service: string;
  notes: string;
  submittedAt: string;
}
