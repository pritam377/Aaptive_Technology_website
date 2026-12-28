import { Factory, Gauge, Layers } from 'lucide-react';
import { METHODOLOGY_STEPS } from '../data/services';

interface AboutPageProps {
  onBookAssessment: () => void;
}

export function AboutPage({ onBookAssessment }: AboutPageProps) {
  return (
    <main className="flex-1">
      {/* About Us Hero */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-mono text-[12px] font-medium text-light-secondary">
              About Us
            </span>
            <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] lg:text-[54px] lg:leading-[60px] font-bold tracking-[-0.02em] text-light-on-surface text-balance">
              Engineering Precision Meets Industrial Intelligence
            </h1>
            <p className="text-[16px] md:text-[17px] leading-[26px] text-light-on-surface-variant max-w-2xl">
              We help manufacturing and product engineering organizations turn
              complex digital initiatives into measurable operational advantage.
              Founded by practitioners across engineering software, plant
              automation, and enterprise data systems, we bridge the gap between
              how products are designed and how they are built, monitored, and
              improved in the real world.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 md:p-8 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-4">
              <span className="font-mono text-[12px] font-medium text-light-secondary">
                Who We Are
              </span>
              <p className="text-[15px] leading-[23px] text-light-on-surface">
                Too often, digital transformation stalls in the space between
                departments. Engineering teams model and simulate in isolation,
                lifecycle data fragments across spreadsheets, and shop-floor
                telemetry sits trapped inside machines.
              </p>
              <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
                By uniting CAD/CAE, PLM, IoT, MES, and AI under one technical
                roof, we give manufacturers a single partner capable of scaling
                an end-to-end digital thread.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Philosophy */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <h2 className="font-display text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.015em] text-light-on-surface mb-8">
          Our Mission &amp; Philosophy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="h-full flex flex-col gap-3 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
            <Layers
              className="w-6 h-6 text-light-secondary"
              aria-hidden="true"
            />
            <h3 className="text-[18px] leading-[24px] font-semibold text-light-on-surface">
              Clarity Over Complexity
            </h3>
            <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
              Technology should reduce operational friction, not add another
              disconnected layer. Every architecture we design is anchored to
              clean data governance, open interoperability, and long-term
              maintainability.
            </p>
          </article>

          <article className="h-full flex flex-col gap-3 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
            <Factory
              className="w-6 h-6 text-light-secondary"
              aria-hidden="true"
            />
            <h3 className="text-[18px] leading-[24px] font-semibold text-light-on-surface">
              Domain Fluency First
            </h3>
            <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
              Great software fails without manufacturing context. Our engineers
              and solution architects understand tolerances, BOM structures,
              shop-floor takt times, and quality compliance—ensuring solutions
              fit real production environments.
            </p>
          </article>

          <article className="h-full flex flex-col gap-3 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
            <Gauge
              className="w-6 h-6 text-light-secondary"
              aria-hidden="true"
            />
            <h3 className="text-[18px] leading-[24px] font-semibold text-light-on-surface">
              Outcomes Over Hype
            </h3>
            <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
              We measure success in engineering velocity, first-pass yield,
              Overall Equipment Effectiveness (OEE), and asset uptime—not slide
              decks or isolated proofs-of-concept.
            </p>
          </article>
        </div>
      </section>

      {/* How We Work With Your Team */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h2 className="font-display text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.015em] text-light-on-surface mb-8">
            How We Work With Your Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {METHODOLOGY_STEPS.map((item) => (
              <article
                key={item.phase}
                className="h-full flex flex-col gap-3 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <h3 className="text-[18px] leading-[24px] font-semibold text-light-on-surface">
                  {item.phase}
                </h3>
                <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-display text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.015em] text-white">
              Build What’s Next With Confidence
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[26px] text-light-on-primary-container">
              Connect with our specialists to discuss your roadmap and explore
              how an integrated digital thread can strengthen your operations.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookAssessment}
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-light-surface-container-lowest text-light-on-surface text-[14px] font-semibold shrink-0 whitespace-nowrap hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            Connect With Our Specialists
          </button>
        </div>
      </section>
    </main>
  );
}
