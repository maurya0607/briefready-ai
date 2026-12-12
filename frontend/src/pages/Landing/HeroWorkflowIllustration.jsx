export default function HeroWorkflowIllustration() {
  return (
    <div
      aria-label="AI project brief workflow illustration"
      className="relative w-full max-w-[540px] mx-auto lg:max-w-none animate-fade-slide-up-delay"
    >
      {/* Pastel Teal Rounded Backdrop */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#E8F3F0] via-[#D8EDE7] to-[#F3F8F6] p-4 sm:p-6 lg:p-7 border border-[#CDE3DC] shadow-inner">
        {/* Subtle SVG Dot Matrix Accent */}
        <svg
          aria-hidden="true"
          className="absolute top-3 right-3 w-28 h-28 text-[#005C55]/10 pointer-events-none"
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          {Array.from({ length: 25 }).map((_, i) => {
            const x = (i % 5) * 20 + 10;
            const y = Math.floor(i / 5) * 20 + 10;
            return <circle key={i} cx={x} cy={y} r="2.2" />;
          })}
        </svg>

        {/* Top Row: AI Badge + Client Requirements Mini Card + Analysis Complete */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#005C55] text-white shadow-sm">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-body text-[12px] font-semibold tracking-wide">
              AI Brief Engine
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] border border-[#BBF7D0] shadow-xs">
            <span className="material-symbols-outlined text-[15px] text-[#15803D]" aria-hidden="true">
              check_circle
            </span>
            <span className="font-body text-[12px] font-semibold">
              Analysis Complete · 94% Clarity
            </span>
          </div>
        </div>

        {/* Client Requirements Floating Card */}
        <div className="relative z-10 mb-4 rounded-xl bg-white/95 backdrop-blur-xs border border-[#DCE8E4] p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#E8F3F0] text-[#005C55] inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  mail
                </span>
              </span>
              <span className="font-body text-[12px] font-semibold text-[#17252B]">
                Client Requirements
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#53636A] bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E2E4E9]">
              Raw Request
            </span>
          </div>
          <p className="font-body text-[12.5px] leading-relaxed text-[#53636A]">
            &ldquo;Need a self-serve B2B onboarding portal for freight partners with tax doc uploads, approval tracking, and Q1 launch.&rdquo;
          </p>
        </div>

        {/* Large Project Brief Document Card */}
        <div className="relative z-10 rounded-2xl bg-white border border-[#DCE8E4] p-4 sm:p-5 shadow-[0_14px_34px_-12px_rgba(23,37,43,0.14)]">
          {/* Document Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E2E4E9]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#005C55] text-white flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  article
                </span>
              </div>
              <div>
                <p className="font-headline text-[14px] font-bold text-[#17252B]">
                  B2B Onboarding Portal
                </p>
                <p className="font-mono text-[11px] text-[#53636A]">
                  PROJECT BRIEF · v1.2
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F3F0] text-[#005C55] font-body text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#005C55]" aria-hidden="true" />
              Structured Brief
            </span>
          </div>

          {/* Brief Sections Grid */}
          <div className="mt-4 flex flex-col gap-3.5">
            {/* Project Overview */}
            <div className="rounded-lg bg-[#FAF9F6] border border-[#ECEAE4] p-3">
              <p className="font-headline text-[12px] font-bold text-[#17252B] mb-1">
                Project Overview
              </p>
              <p className="font-body text-[12px] leading-relaxed text-[#53636A]">
                Self-serve portal replacing manual email onboarding, cutting partner setup from 4 hours to 20 minutes.
              </p>
            </div>

            {/* Two-column inner blocks: Key Requirements & Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Key Requirements */}
              <div className="rounded-lg bg-white border border-[#E2E4E9] p-3">
                <p className="font-headline text-[12px] font-bold text-[#17252B] mb-2">
                  Key Requirements
                </p>
                <ul className="space-y-1.5 font-body text-[11.5px] text-[#53636A]">
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-[#15803D]" aria-hidden="true">
                      check
                    </span>
                    <span>Partner registration</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-[#15803D]" aria-hidden="true">
                      check
                    </span>
                    <span>Compliance doc vault</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-[#15803D]" aria-hidden="true">
                      check
                    </span>
                    <span>Real-time status sync</span>
                  </li>
                </ul>
              </div>

              {/* Timeline & Milestones */}
              <div className="rounded-lg bg-white border border-[#E2E4E9] p-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <p className="font-headline text-[12px] font-bold text-[#17252B]">
                      Timeline &amp; Milestones
                    </p>
                    <span className="font-mono text-[11px] font-medium text-[#005C55]">
                      8 wks
                    </span>
                  </div>
                  <div className="space-y-1.5 font-body text-[11.5px] text-[#53636A]">
                    <div className="flex justify-between">
                      <span>Discovery &amp; UX</span>
                      <span className="font-mono text-[11px]">W1–W2</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Build &amp; QA</span>
                      <span className="font-mono text-[11px]">W3–W8</span>
                    </div>
                  </div>
                </div>
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#E8F3F0] overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#005C55] to-[#0F766E]" />
                </div>
              </div>
            </div>

            {/* Deliverables + Small Analytics Card */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
              <div className="sm:col-span-7 rounded-lg bg-white border border-[#E2E4E9] p-3">
                <p className="font-headline text-[12px] font-bold text-[#17252B] mb-2">
                  Deliverables
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-[#E8F3F0] text-[#005C55] font-body text-[11px] font-medium">
                    Figma Prototype
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#E8F3F0] text-[#005C55] font-body text-[11px] font-medium">
                    Web Portal
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#E8F3F0] text-[#005C55] font-body text-[11px] font-medium">
                    API Docs
                  </span>
                </div>
              </div>

              {/* Small Analytics Card */}
              <div className="sm:col-span-5 rounded-lg bg-[#004B46] text-white p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-body text-[11px] text-[#BFE3DC]">
                    Brief Clarity
                  </span>
                  <span className="material-symbols-outlined text-[15px] text-[#80D5CB]" aria-hidden="true">
                    insights
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2 mt-1">
                  <div>
                    <p className="font-headline text-[20px] font-bold leading-none tabular-nums">
                      12/12
                    </p>
                    <p className="font-body text-[10.5px] text-[#BFE3DC] mt-1">
                      Sections ready
                    </p>
                  </div>
                  {/* Mini SVG Bar Sparkline */}
                  <svg
                    aria-hidden="true"
                    className="w-12 h-7 text-[#80D5CB]"
                    viewBox="0 0 48 28"
                    fill="currentColor"
                  >
                    <rect x="2" y="14" width="7" height="14" rx="2" opacity="0.45" />
                    <rect x="13" y="10" width="7" height="18" rx="2" opacity="0.65" />
                    <rect x="24" y="6" width="7" height="22" rx="2" opacity="0.85" />
                    <rect x="35" y="2" width="7" height="26" rx="2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
