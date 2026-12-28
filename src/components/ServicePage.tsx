import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/services';
import { RouteKey, ServiceData, ServiceSlug } from '../types';
import { AiTelemetryVisual } from './AiTelemetryVisual';
import { PlmArchitectureVisual } from './PlmArchitectureVisual';
import { SafeImage } from './SafeImage';

interface ServicePageProps {
  service: ServiceData;
  onNavigate: (route: RouteKey) => void;
  onBookAssessment: (preselectService: ServiceSlug) => void;
}

export function ServicePage({
  service,
  onNavigate,
  onBookAssessment,
}: ServicePageProps) {
  const scrollToCapabilities = () => {
    const el = document.getElementById('capabilities');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentIndex = SERVICES.findIndex((s) => s.slug === service.slug);
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length];

  return (
    <main className="flex-1">
      {/* Service Hero */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="self-start inline-flex items-center gap-1.5 text-[13px] font-medium text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Services</span>
            </button>

            <span className="font-mono text-[12px] font-medium text-light-secondary">
              {service.kicker}
            </span>

            <h1 className="font-display text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] lg:text-[48px] lg:leading-[54px] font-bold tracking-[-0.02em] text-light-on-surface text-balance">
              {service.heroTitle}
            </h1>

            <p className="text-[16px] md:text-[17px] leading-[26px] text-light-on-surface-variant max-w-xl">
              {service.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onBookAssessment(service.slug)}
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-light-primary text-light-on-primary text-[14px] font-semibold whitespace-nowrap hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              >
                {service.primaryCta}
              </button>
              <button
                type="button"
                onClick={scrollToCapabilities}
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[14px] font-semibold whitespace-nowrap hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              >
                View Capabilities
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            {service.images && service.images.length === 1 && (
              <div className="rounded-lg border border-light-outline-variant overflow-hidden bg-light-primary">
                <SafeImage
                  src={service.images[0].src}
                  alt={service.images[0].alt}
                  className="w-full h-64 md:h-72 object-cover block"
                />
              </div>
            )}

            {service.images && service.images.length === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.images.map((img) => (
                  <div
                    key={img.src}
                    className="rounded-lg border border-light-outline-variant overflow-hidden bg-light-primary"
                  >
                    <SafeImage
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-56 object-cover block"
                    />
                  </div>
                ))}
              </div>
            )}

            {service.visualType === 'plm-diagram' && <PlmArchitectureVisual />}
            {service.visualType === 'ai-telemetry' && <AiTelemetryVisual />}

            <div className="p-5 md:p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-mono text-[12px] font-medium text-light-secondary block mb-1.5">
                Overview
              </span>
              <p className="text-[14px] md:text-[15px] leading-[22px] text-light-on-surface-variant">
                {service.overview}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section
        id="capabilities"
        className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 scroll-mt-16"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.015em] text-light-on-surface">
            Key Capabilities
          </h2>
          <button
            type="button"
            onClick={() =>
              onNavigate({ page: 'service', slug: nextService.slug })
            }
            className="self-start md:self-auto inline-flex items-center gap-1.5 text-[14px] font-semibold text-light-secondary hover:underline whitespace-nowrap"
          >
            <span>Next: {nextService.shortTitle}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {service.capabilities.map((cap, idx) => (
            <article
              key={cap.title}
              className="h-full flex flex-col gap-2.5 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <span className="font-mono text-[12px] font-medium text-light-secondary tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="text-[18px] leading-[24px] font-semibold text-light-on-surface">
                {cap.title}
              </h3>
              <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
                {cap.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* High-Impact Use Cases & Core Deliverables */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] font-semibold tracking-[-0.015em] text-light-on-surface">
              High-Impact Use Cases
            </h2>
            <div className="flex flex-col gap-4">
              {service.useCases.map((uc) => (
                <div
                  key={uc.title}
                  className="p-5 md:p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1.5"
                >
                  <h3 className="text-[16px] leading-[22px] font-semibold text-light-on-surface">
                    {uc.title}
                  </h3>
                  <p className="text-[15px] leading-[22px] text-light-on-surface-variant">
                    {uc.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] font-semibold tracking-[-0.015em] text-light-on-surface">
              Core Deliverables
            </h2>
            <div className="p-6 md:p-8 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              {service.deliverables.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-[15px] leading-[22px] text-light-on-surface">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-display text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.015em] text-white text-balance">
              {service.bottomCtaHeading}
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[26px] text-light-on-primary-container">
              {service.bottomCtaBody}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookAssessment(service.slug)}
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-light-surface-container-lowest text-light-on-surface text-[14px] font-semibold shrink-0 whitespace-nowrap hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            {service.bottomCtaButton}
          </button>
        </div>
      </section>
    </main>
  );
}
