export default function LoginIllustrationPanel() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full min-h-[360px] lg:min-h-[620px] bg-gradient-to-br from-[#359B91] via-[#0C6A62] to-[#003D38] overflow-hidden flex flex-col justify-between p-6 sm:p-8 lg:pl-16 lg:pr-9 lg:py-9 select-none"
    >
      {/* Organic White-to-Teal Transition Edge (Desktop) */}
      <svg
        viewBox="0 0 120 800"
        preserveAspectRatio="none"
        className="hidden lg:block absolute inset-y-0 -left-1 w-20 h-full text-white z-10 pointer-events-none"
        fill="currentColor"
      >
        <path d="M0,0 L72,0 C58,48 82,92 64,142 C48,188 76,232 58,284 C42,334 74,382 54,432 C38,476 70,524 52,576 C36,626 68,676 48,726 C38,754 56,780 62,800 L0,800 Z" />
      </svg>

      {/* Soft Studio Desk Light Glow */}
      <div className="absolute top-12 right-12 w-72 h-72 rounded-full bg-[#9CF2E8]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 left-10 w-80 h-60 rounded-full bg-[#002824]/45 blur-2xl pointer-events-none" />

      {/* Top Stage: Floating Client Requirements + Laptop Mockup + Analysis Complete */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center pt-2 pb-4">
        {/* Top Floating Chips */}
        <div className="w-full max-w-[430px] flex items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/92 backdrop-blur-md shadow-lg border border-white/60 -rotate-2">
            <span className="w-6 h-6 rounded-full bg-[#E8F3F0] text-[#005C55] inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[15px]">person</span>
            </span>
            <div className="leading-tight">
              <p className="font-headline text-[11px] font-bold text-[#17252B]">Client</p>
              <p className="font-body text-[10.5px] text-[#53636A]">Requirements</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/92 backdrop-blur-md shadow-lg border border-white/60 rotate-2">
            <span className="w-5 h-5 rounded-full bg-[#15803D] text-white inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[13px]">check</span>
            </span>
            <span className="font-headline text-[11px] font-bold text-[#17252B]">
              Analysis Complete
            </span>
          </div>
        </div>

        {/* Laptop Frame */}
        <div className="w-full max-w-[390px] flex flex-col items-center">
          {/* Laptop Screen */}
          <div className="w-[92%] rounded-t-2xl bg-[#162226] p-2 sm:p-2.5 shadow-[0_20px_45px_-10px_rgba(0,25,22,0.55)] border border-white/15">
            <div className="rounded-lg bg-white p-3.5 sm:p-4">
              {/* Browser/App Bar */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FCA5A5]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FCD34D]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />
                </div>
                <span className="font-mono text-[9px] text-[#64748B]">briefready.ai</span>
              </div>

              <div className="grid grid-cols-12 gap-2.5 items-center">
                {/* Left Brief Checklist */}
                <div className="col-span-7">
                  <p className="font-headline text-[14px] font-bold text-[#17252B] mb-2">
                    Project Brief
                  </p>
                  <ul className="space-y-1.5 font-body text-[10.5px] text-[#3C475A]">
                    {[
                      'Project Overview',
                      'Key Requirements',
                      'Timeline & Milestones',
                      'Deliverables',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <span className="w-3.5 h-3.5 rounded bg-[#005C55] text-white inline-flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[10px]">check</span>
                        </span>
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right AI Document Card inside Laptop */}
                <div className="col-span-5 rounded-xl bg-[#E8F3F0] border border-[#C6E1DA] p-2.5 flex flex-col items-center justify-center text-center">
                  <div className="w-10 h-11 rounded-lg bg-[#005C55] text-white flex items-center justify-center font-headline text-[16px] font-bold shadow-xs">
                    AI
                  </div>
                  <div className="w-full space-y-1 mt-2">
                    <div className="h-1 rounded-full bg-[#005C55]/25 w-full" />
                    <div className="h-1 rounded-full bg-[#005C55]/20 w-4/5 mx-auto" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Laptop Keyboard Base */}
          <div className="w-full h-4 sm:h-5 rounded-b-xl bg-gradient-to-b from-[#CBD5E1] to-[#94A3B8] shadow-lg flex items-center justify-center border-t border-white/60">
            <div className="w-14 h-1 rounded-full bg-[#64748B]/60" />
          </div>
        </div>

        {/* Lower Floating Props: Spiral Notebook + Mug */}
        <div className="w-full max-w-[430px] flex items-end justify-between gap-3 mt-4 px-1">
          {/* Spiral Notebook Card */}
          <div className="relative bg-white rounded-xl shadow-xl border border-white/80 pl-5 pr-4 py-3 -rotate-3 max-w-[190px]">
            {/* Spiral Rings */}
            <div className="absolute left-1.5 inset-y-2 flex flex-col justify-between">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="w-2 h-1 rounded-full bg-[#475569]" />
              ))}
            </div>
            <p className="font-headline italic text-[12px] leading-snug text-[#17252B] font-semibold">
              From ideas to actionable <span className="text-[#005C55]">briefs...</span>
            </p>
          </div>

          {/* Minimalist Ceramic Mug with B Logo */}
          <div className="hidden sm:flex items-center gap-1 pr-2">
            <div className="relative w-11 h-11 rounded-b-xl rounded-t-sm bg-gradient-to-b from-white to-[#E2ECE9] shadow-lg flex items-center justify-center border border-white">
              <div className="w-5 h-5 rounded bg-[#005C55] text-white font-headline font-bold text-[11px] flex items-center justify-center">
                B
              </div>
              <span className="absolute -right-2.5 top-2 w-2.5 h-5 rounded-r-full border-2 border-[#E2ECE9]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Display Headline */}
      <div className="relative z-10 pt-2 text-right">
        <p className="font-headline text-[26px] sm:text-[32px] font-bold leading-[1.1] text-white tracking-tight">
          Build Better
          <br />
          <span className="relative inline-block">
            Project Briefs
            <svg
              viewBox="0 0 220 14"
              className="w-full h-3 mt-0.5 text-[#5CE1CC]"
              fill="none"
            >
              <path
                d="M3 10C65 3 150 2 217 8"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </p>
      </div>
    </div>
  );
}
