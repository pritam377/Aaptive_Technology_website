import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface ThreadStage {
  id: string;
  step: string;
  title: string;
  role: string;
  artifacts: string[];
  syncTarget: string;
}

const STAGES: ThreadStage[] = [
  {
    id: 'cad',
    step: '01',
    title: 'Multi-CAD Authoring',
    role: 'Design Engineering',
    artifacts: ['Native 3D assemblies & MBD PMI', 'Standardized material & mass properties', 'Check-in / check-out workspace locks'],
    syncTarget: 'Publishes geometry and metadata to PLM vault',
  },
  {
    id: 'ebom',
    step: '02',
    title: 'eBOM Governance',
    role: 'Configuration Control',
    artifacts: ['Single-source revision & effectivity tree', 'Option & variant matrix management', 'Approved supplier & compliance specs'],
    syncTarget: 'Drives automated impact analysis on change requests',
  },
  {
    id: 'eco',
    step: '03',
    title: 'Closed-Loop ECO',
    role: 'Cross-Functional Sign-Off',
    artifacts: ['Structured ECR/ECO routing rules', 'Automated redline markup comparison', 'Timestamped audit-ready digital approvals'],
    syncTarget: 'Releases approved baseline to downstream plants',
  },
  {
    id: 'mbom',
    step: '04',
    title: 'mBOM & ERP / MES',
    role: 'Manufacturing Execution',
    artifacts: ['Plant-specific manufacturing BOM views', 'Synchronized routing & work instructions', 'Bi-directional ERP item master updates'],
    syncTarget: 'Eliminates revision mismatch on the shop floor',
  },
];

export function PlmArchitectureVisual() {
  const [activeId, setActiveId] = useState<string>('ebom');
  const active = STAGES.find((s) => s.id === activeId) ?? STAGES[1];

  return (
    <div className="rounded-lg border border-light-outline-variant bg-light-primary text-white overflow-hidden">
      <div className="px-5 py-3 bg-light-primary-container border-b border-dark-outline-variant flex items-center justify-between gap-4">
        <span className="font-mono text-[12px] text-light-on-primary-container">
          PLM_Digital_Thread_Architecture
        </span>
        <span className="font-mono text-[12px] text-light-on-primary-container/80 tabular-nums">
          Stage {active.step} / 04
        </span>
      </div>

      <div className="p-5 flex flex-col gap-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {STAGES.map((stage, idx) => {
            const isSelected = stage.id === active.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`relative text-left p-3 rounded-md border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                  isSelected
                    ? 'bg-[#1B2B4B] border-[#316BFF] text-white'
                    : 'bg-[#131B2E] border-white/10 text-light-on-primary-container hover:border-white/30'
                }`}
              >
                <span className="font-mono text-[11px] text-[#7DA4FF] block mb-1 tabular-nums">
                  {stage.step}
                </span>
                <span className="text-[13px] font-semibold leading-snug block">
                  {stage.title}
                </span>
                {idx < STAGES.length - 1 && (
                  <ArrowRight
                    className="hidden sm:block w-3.5 h-3.5 text-white/35 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="rounded-md bg-[#131B2E] border border-white/10 p-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
            <h3 className="font-display text-[17px] font-semibold text-white">
              {active.title}
            </h3>
            <span className="text-[12px] text-light-on-primary-container/80">
              {active.role}
            </span>
          </div>

          <ul className="flex flex-col gap-2">
            {active.artifacts.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-[19px] text-light-on-primary-container"
              >
                <span className="font-mono text-[#7DA4FF] mt-0.5 shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-white/10 text-[12px] text-[#9EB8FF]">
            {active.syncTarget}
          </div>
        </div>
      </div>
    </div>
  );
}
