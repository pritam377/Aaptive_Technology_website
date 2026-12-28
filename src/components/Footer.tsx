import { RouteKey, ServiceSlug } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (route: RouteKey) => void;
  onBookAssessment: (preselectService?: ServiceSlug) => void;
}

export function Footer({ onNavigate, onBookAssessment }: FooterProps) {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="self-start rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            aria-label="Aaptive Technologies Home"
          >
            <BrandMark size="sm" />
          </button>
          <p className="text-[13px] leading-[20px] text-light-on-surface-variant max-w-sm">
            Uniting CAD/CAE, PLM, IoT, MES, and Industrial AI into an end-to-end
            digital thread for modern manufacturing.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <span className="text-[12px] font-semibold text-light-on-surface tracking-wide">
            Services
          </span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'cad' })}
            className="self-start text-[13px] text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            CAD Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'cae' })}
            className="self-start text-[13px] text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            CAE Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'plm' })}
            className="self-start text-[13px] text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            PLM Services
          </button>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2">
          <span className="text-[12px] font-semibold text-light-on-surface tracking-wide">
            Operations
          </span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'iot' })}
            className="self-start text-[13px] text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            IoT Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'mes' })}
            className="self-start text-[13px] text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            MES Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'service', slug: 'ai' })}
            className="self-start text-[13px] text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            Industrial AI
          </button>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <span className="text-[12px] font-semibold text-light-on-surface tracking-wide">
            Company
          </span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="self-start text-[13px] text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => onBookAssessment()}
            className="self-start text-[13px] text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            Contact Us
          </button>
          <span className="text-[13px] text-light-on-surface-variant pt-1">
            © 2026 Aaptive Technologies
          </span>
        </div>
      </div>
    </footer>
  );
}
