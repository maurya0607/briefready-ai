import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const DEMO_STEPS = [
  {
    id: 'step-1',
    step: '01',
    title: 'Paste Raw Client Notes',
    summary:
      'Drop messy emails, Slack threads, or RFP excerpts into New Analysis—or load the built-in Northstar Logistics sample in one click.',
    previewTitle: 'Client Input Preview',
    previewLines: [
      'Project: B2B Onboarding Portal · Client: Northstar Logistics',
      '"Need partner sign-up, tax form uploads, status tracker, and Q1 launch."',
    ],
  },
  {
    id: 'step-2',
    step: '02',
    title: 'Review Gaps & Smart Questions',
    summary:
      'BriefReady separates confirmed requirements from ambiguities and missing details, then drafts tailored questions you can copy straight to your client.',
    previewTitle: 'Detected Scope Gaps',
    previewLines: [
      '5 Confirmed · 4 Unclear · 5 Missing (68% completeness score)',
      'Auto-drafted question: "Which authentication flow (magic link vs. SAML SSO)?"',
    ],
  },
  {
    id: 'step-3',
    step: '03',
    title: 'Edit & Export 12-Section Brief',
    summary:
      'Generate a structured brief covering Objectives, Scope, Deliverables, Timeline, Budget, Assumptions, and Success Criteria—ready to edit, copy, or print as PDF.',
    previewTitle: 'Generated Brief Output',
    previewLines: [
      '12 editable sections · Saved locally in Saved Briefs',
      'One-click Copy Brief & browser Print-to-PDF support',
    ],
  },
];

export default function DemoModal({ isOpen, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = DEMO_STEPS[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17252B]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-[#DCE8E4] shadow-2xl overflow-hidden animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF9F6] border-b border-[#E2E4E9]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E8F3F0] text-[#005C55] font-body text-[12px] font-semibold">
              Interactive Demo
            </span>
            <h2 id="demo-modal-title" className="font-headline text-[18px] font-bold text-[#17252B]">
              How BriefReady AI Works
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo preview"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#53636A] hover:bg-[#E8F3F0] hover:text-[#17252B] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Step Tabs */}
        <div className="p-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {DEMO_STEPS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-3 rounded-xl border transition-all duration-150 cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#E8F3F0] border-[#005C55] text-[#17252B]'
                    : 'bg-white border-[#E2E4E9] text-[#53636A] hover:border-[#005C55]/40'
                }`}
              >
                <span className="font-mono text-[11px] font-semibold text-[#005C55]">
                  STEP {item.step}
                </span>
                <p className="font-headline text-[14px] font-bold mt-0.5 text-[#17252B]">
                  {item.title}
                </p>
              </button>
            ))}
          </div>

          {/* Active Step Preview */}
          <div className="rounded-xl bg-[#FAF9F6] border border-[#E2E4E9] p-5 flex flex-col gap-3">
            <h3 className="font-headline text-[18px] font-bold text-[#17252B]">
              {current.title}
            </h3>
            <p className="font-body text-[14px] leading-relaxed text-[#53636A]">
              {current.summary}
            </p>
            <div className="mt-1 rounded-lg bg-white border border-[#DCE8E4] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#005C55] font-semibold mb-2">
                {current.previewTitle}
              </p>
              <ul className="space-y-1.5 font-body text-[13px] text-[#17252B]">
                {current.previewLines.map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] text-[#005C55] mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="font-body text-[12.5px] text-[#53636A]">
              Demo preview runs locally in your browser with sample &amp; custom text.
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#E2E4E9] font-body text-[14px] font-medium text-[#17252B] hover:bg-[#FAF9F6] cursor-pointer"
              >
                Close
              </button>
              <Link
                to="/new-analysis"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#005C55] hover:bg-[#004B46] text-white font-body text-[14px] font-medium"
              >
                <span>Try It Live</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
