import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import {
  BENCHMARKS,
  ENTERPRISE_PARTNERS,
  METHODOLOGY_STEPS,
  SERVICES,
} from '../data/services';
import { AssessmentSubmission, RouteKey, ServiceSlug } from '../types';
import { ServiceIcon } from './ServiceIcon';

interface HomePageProps {
  preselectedService?: ServiceSlug;
  onNavigate: (route: RouteKey) => void;
}

type SimMode = 'thermal' | 'structural' | 'production';

const SIM_MODES: Record<
  SimMode,
  {
    label: string;
    file: string;
    metrics: { label: string; value: string }[];
  }
> = {
  thermal: {
    label: 'Thermal Flow',
    file: 'Mold_Filling_Thermal_Sim.cae',
    metrics: [
      { label: 'Max Von Mises', value: '184.6 MPa' },
      { label: 'First-Pass Yield', value: '99.2%' },
      { label: 'Plant OEE Lift', value: '+18.4%' },
    ],
  },
  structural: {
    label: 'Structural Mesh',
    file: 'Chassis_LoadPath_FEA.cae',
    metrics: [
      { label: 'Min Safety Factor', value: '2.18x' },
      { label: 'Mesh Tolerance', value: '0.02 mm' },
      { label: 'Mass Reduction', value: '-14.2%' },
    ],
  },
  production: {
    label: 'Yield Impact',
    file: 'Digital_Thread_OEE.mes',
    metrics: [
      { label: 'Cycle Time Delta', value: '-11.5%' },
      { label: 'Scrap Rate', value: '0.38%' },
      { label: 'Unplanned Stops', value: '-42.0%' },
    ],
  },
};

const STORAGE_KEY = 'aaptive_assessment_requests_v1';

function loadSavedRequests(): AssessmentSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function HomePage({ preselectedService, onNavigate }: HomePageProps) {
  const [simMode, setSimMode] = useState<SimMode>('thermal');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServiceSlug, setSelectedServiceSlug] =
    useState<ServiceSlug>('cad');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [latestSubmission, setLatestSubmission] =
    useState<AssessmentSubmission | null>(null);
  const [savedCount, setSavedCount] = useState<number>(
    () => loadSavedRequests().length
  );

  useEffect(() => {
    if (preselectedService) {
      setSelectedServiceSlug(preselectedService);
      setLatestSubmission(null);
    }
  }, [preselectedService]);

  const activeSim = SIM_MODES[simMode];

  const scrollToServices = () => {
    document
      .getElementById('services-overview')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedCompany = company.trim();
    const trimmedEmail = email.trim();

    if (!trimmedCompany) {
      setFormError('Please enter your company or OEM name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid work email address.');
      return;
    }

    const serviceObj =
      SERVICES.find((s) => s.slug === selectedServiceSlug) ?? SERVICES[0];

    const record: AssessmentSubmission = {
      id: `REQ-${Date.now().toString().slice(-5)}`,
      company: trimmedCompany,
      email: trimmedEmail,
      service: serviceObj.formOptionLabel,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    try {
      const existing = loadSavedRequests();
      const updated = [record, ...existing].slice(0, 10);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedCount(updated.length);
    } catch {
      // Ignore storage errors in restricted contexts
    }

    setFormError(null);
    setLatestSubmission(record);
    setCompany('');
    setEmail('');
    setNotes('');
  };

  return (
    <main id="top" className="flex-1">
      {/* Hero Section */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] font-medium text-light-secondary">
              <span>CAD / CAE</span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span>PLM</span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span>IoT</span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span>MES</span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span>Industrial AI</span>
            </div>

            <h1 className="font-display text-[32px] leading-[38px] sm:text-[42px] sm:leading-[48px] lg:text-[56px] lg:leading-[62px] font-bold tracking-[-0.02em] text-light-on-surface text-balance">
              Engineering Precision Meets Industrial Intelligence
            </h1>

            <p className="text-[15px] md:text-[17px] leading-[24px] md:leading-[26px] text-light-on-surface-variant max-w-prose">
              We unite CAD/CAE virtual testing, PLM, Industrial IoT, MES, and AI
              under one technical roof—giving manufacturers an end-to-end
              digital thread from initial concept validation to autonomous
              production intelligence.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary text-[14px] font-semibold whitespace-nowrap hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              >
                <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Explore Engineering Services</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[14px] font-semibold whitespace-nowrap hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              >
                About Our Practice
              </button>
            </div>
          </div>

          {/* Hero Virtual Simulation Viewport */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-light-outline-variant bg-light-primary overflow-hidden shadow-sm">
              <div className="px-4 py-2.5 bg-light-primary-container border-b border-dark-outline-variant flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[12px] text-light-on-primary-container truncate">
                  {activeSim.file}
                </span>
                <div
                  className="inline-flex items-center gap-1 bg-black/25 p-0.5 rounded"
                  role="tablist"
                  aria-label="Simulation readout view"
                >
                  {(Object.keys(SIM_MODES) as SimMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      role="tab"
                      aria-selected={simMode === mode}
                      onClick={() => setSimMode(mode)}
                      className={`px-2 py-1 rounded text-[11px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-blue ${
                        simMode === mode
                          ? 'bg-[#316BFF] text-white'
                          : 'text-light-on-primary-container/75 hover:text-white'
                      }`}
                    >
                      {SIM_MODES[mode].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#ECEEF1]">
                <img
                  src="/assets/aistudio/Filling_68f4eb3f.gif"
                  alt="Animated 3D CAE mold-filling and thermal flow simulation showing part, mold, gate, and runner system"
                  className="w-full h-auto block"
                />
              </div>

              <div className="px-4 md:px-6 py-3.5 bg-light-primary grid grid-cols-3 gap-3 md:gap-4 border-t border-dark-outline-variant">
                {activeSim.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[11px] md:text-[12px] font-medium text-light-on-primary-container/80 truncate">
                      {m.label}
                    </span>
                    <span className="font-mono text-[13px] md:text-[15px] font-medium text-white tabular-nums">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Trust Strip */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-8">
          <p className="text-[12px] md:text-[13px] font-medium text-light-on-surface-variant shrink-0">
            Trusted by OEM &amp; Tier-1 manufacturing teams
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2.5">
            {ENTERPRISE_PARTNERS.map((partner) => (
              <span
                key={partner}
                className="font-display text-[18px] md:text-[20px] font-semibold tracking-[-0.015em] text-light-on-surface"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Services Overview Grid */}
      <section
        id="services-overview"
        className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 scroll-mt-16"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-display text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.015em] text-light-on-surface text-balance">
              End-to-end digital thread engineering services
            </h2>
            <p className="text-[15px] md:text-[17px] leading-[24px] md:leading-[26px] text-light-on-surface-variant">
              Select a practice area to inspect capabilities, high-impact
              industrial use cases, and core deliverables.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="self-start md:self-auto text-[14px] font-semibold text-light-secondary hover:underline whitespace-nowrap shrink-0"
          >
            See How We Work
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
          {SERVICES.map((svc) => (
            <button
              key={svc.slug}
              type="button"
              onClick={() => onNavigate({ page: 'service', slug: svc.slug })}
              className="group text-left h-full flex flex-col justify-between gap-6 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-150 hover:border-brand-blue hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-medium text-light-secondary">
                    {svc.kicker}
                  </span>
                  <ServiceIcon
                    name={svc.iconName}
                    className="w-5 h-5 text-light-secondary shrink-0"
                  />
                </div>
                <h3 className="text-[18px] leading-[24px] font-semibold text-light-on-surface">
                  <span className="hidden md:inline">{svc.cardTitle}</span>
                  <span className="md:hidden">{svc.mobileCardTitle}</span>
                </h3>
                <p className="text-[14px] md:text-[15px] leading-[22px] text-light-on-surface-variant">
                  <span className="hidden md:inline">{svc.cardDescription}</span>
                  <span className="md:hidden">{svc.mobileCardDescription}</span>
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-light-secondary">
                <span>{svc.cardCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* How We Work With Your Engineering Team */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="font-display text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.015em] text-light-on-surface">
                How we work with your engineering team
              </h2>
              <p className="text-[15px] leading-[22px] text-light-on-surface-variant">
                Outcomes over hype: measured in engineering velocity, first-pass
                yield, OEE, and asset uptime.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="self-start md:self-auto text-[14px] font-semibold text-light-secondary hover:underline whitespace-nowrap shrink-0"
            >
              Read Full About Us
            </button>
          </div>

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

      {/* Measured Benchmarks Band */}
      <section id="benchmarks" className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {BENCHMARKS.map((stat) => (
            <div
              key={stat.title}
              className="flex flex-col gap-2 border-t border-dark-outline-variant pt-5"
            >
              <span className="font-display text-[36px] leading-[42px] md:text-[44px] md:leading-[50px] font-bold tracking-[-0.02em] text-white tabular-nums">
                {stat.value}
              </span>
              <h3 className="text-[16px] leading-[22px] font-semibold text-white">
                {stat.title}
              </h3>
              <p className="text-[14px] md:text-[15px] leading-[22px] text-light-on-primary-container">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Us / Consultation Form */}
      <section
        id="demo-form"
        className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 scroll-mt-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-display text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.015em] text-light-on-surface text-balance">
              Build what’s next with confidence
            </h2>
            <p className="text-[15px] md:text-[17px] leading-[24px] md:leading-[26px] text-light-on-surface-variant">
              Connect with our specialists to discuss your roadmap and explore
              how an integrated digital thread across CAD, CAE, PLM, IoT, MES,
              and AI can strengthen your operations.
            </p>

            <ul className="flex flex-col gap-3 pt-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-[15px] leading-[22px] text-light-on-surface">
                  NDA-protected CAD &amp; plant architecture review
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-[15px] leading-[22px] text-light-on-surface">
                  Direct plugins for SolidWorks, COMSOL Multiphysics, and CATIA
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-[15px] leading-[22px] text-light-on-surface">
                  Phased deployment roadmap tailored to your sites
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            {latestSubmission ? (
              <div className="p-6 md:p-8 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
                <div className="flex items-center gap-2.5 text-success">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-[22px] font-semibold text-light-on-surface">
                    Assessment Request Logged
                  </h3>
                </div>
                <p className="text-[15px] leading-[23px] text-light-on-surface-variant">
                  Thank you, <strong className="text-light-on-surface">{latestSubmission.company}</strong>. A
                  principal engineer will reach out to{' '}
                  <span className="font-medium text-light-on-surface">
                    {latestSubmission.email}
                  </span>{' '}
                  within 1 business day.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-light-outline-variant text-[14px]">
                  <div>
                    <dt className="text-light-on-surface-variant text-[12px]">
                      Reference ID
                    </dt>
                    <dd className="font-mono font-medium text-light-on-surface tabular-nums">
                      {latestSubmission.id}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-light-on-surface-variant text-[12px]">
                      Submitted
                    </dt>
                    <dd className="text-light-on-surface">
                      {latestSubmission.submittedAt}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-light-on-surface-variant text-[12px]">
                      Practice Area
                    </dt>
                    <dd className="font-medium text-light-on-surface">
                      {latestSubmission.service}
                    </dd>
                  </div>
                  {latestSubmission.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-light-on-surface-variant text-[12px]">
                        Scope Notes
                      </dt>
                      <dd className="text-light-on-surface">
                        {latestSubmission.notes}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setLatestSubmission(null)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 md:p-8 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-light-on-surface">
                      Company or OEM Name
                    </span>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="e.g. Mahindra Automotive R&D"
                      className="w-full px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[15px] placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-light-on-surface">
                      Work Email
                    </span>
                    <div className="relative flex items-center">
                      <Mail
                        className="w-4 h-4 text-light-on-surface-variant absolute left-3 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="email"
                        required
                        inputMode="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="engineer@company.com"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[15px] placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-light-on-surface">
                    Primary Service Interest
                  </span>
                  <select
                    value={selectedServiceSlug}
                    onChange={(e) =>
                      setSelectedServiceSlug(e.target.value as ServiceSlug)
                    }
                    className="w-full px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[15px] focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.slug} value={svc.slug}>
                        {svc.formOptionLabel}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-light-on-surface">
                    Project Context (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share target CAD/PLM tools, plant lines, or simulation goals."
                    className="w-full px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-[15px] placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue resize-y"
                  />
                </label>

                {formError && (
                  <p role="alert" className="text-[13px] font-medium text-[#BA1A1A]">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-md bg-light-primary text-light-on-primary text-[14px] font-semibold whitespace-nowrap hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
                  >
                    Book Technical Assessment
                  </button>
                  {savedCount > 0 && (
                    <span className="text-[13px] text-light-on-surface-variant tabular-nums">
                      {savedCount} request{savedCount > 1 ? 's' : ''} saved in this browser
                    </span>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
