import { useState } from 'react';
import { Link } from 'react-router-dom';
import LandingNavbar from './LandingNavbar';
import HeroWorkflowIllustration from './HeroWorkflowIllustration';
import DemoModal from './DemoModal';

const HERO_HIGHLIGHTS = [
  {
    icon: 'psychology',
    title: 'Smart Analysis',
    subtitle: 'Understand requirements.',
  },
  {
    icon: 'quiz',
    title: 'Get Clarifications',
    subtitle: 'Ask the right questions.',
  },
  {
    icon: 'article',
    title: 'Generate Brief',
    subtitle: 'Structured and ready.',
  },
];

const FEATURES = [
  {
    icon: 'fact_check',
    title: 'AI Requirement Analysis',
    description:
      'Parse raw client emails, meeting notes, and RFP documents into confirmed, actionable scope items in seconds.',
  },
  {
    icon: 'help_center',
    title: 'Ambiguity Detection',
    description:
      'Automatically spot vague phrases, unconfirmed integration details, and hidden assumptions before development starts.',
  },
  {
    icon: 'error_outline',
    title: 'Missing Information Detection',
    description:
      'Flag absent essentials such as budget ceilings, authentication flows, timelines, and measurable success metrics.',
  },
  {
    icon: 'view_quilt',
    title: 'Structured Brief Generation',
    description:
      'Produce an editable 12-section project brief covering Objectives, Deliverables, Scope, Exclusions, and KPIs.',
  },
];

const WORKFLOW_STEPS = [
  {
    number: '01',
    icon: 'upload_file',
    title: 'Upload project details.',
    description:
      'Paste client messages, Slack threads, or upload .txt/.md requirement notes into New Project Analysis.',
  },
  {
    number: '02',
    icon: 'manage_search',
    title: 'AI analyzes and identifies gaps.',
    description:
      'Review confirmed scope, ambiguities, missing details, and ready-to-copy client clarification questions.',
  },
  {
    number: '03',
    icon: 'task_alt',
    title: 'Generate a structured project brief.',
    description:
      'Refine your 12-section brief inline, save it to your workspace, copy formatted text, or export to PDF.',
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter Preview',
    price: '$0',
    period: 'Demo access',
    description: 'Explore the full BriefReady workflow locally with sample projects and custom text.',
    features: [
      'Local Demo Mode analysis',
      '12-section editable brief builder',
      'Clarification question checklist',
      'Copy & Print-to-PDF export',
    ],
    ctaLabel: 'Get Started',
    ctaTo: '/login',
    highlighted: false,
  },
  {
    name: 'Studio Pro',
    price: '$29',
    period: 'per seat / month (planned)',
    description: 'Built for independent consultants and product studios managing active client intake.',
    features: [
      'AI-backed requirement extraction',
      'PDF & DOCX document parsing',
      'Cloud brief storage & version history',
      'Custom brief templates',
    ],
    ctaLabel: 'Try Demo Flow',
    ctaTo: '/new-analysis',
    highlighted: true,
  },
  {
    name: 'Agency Team',
    price: '$79',
    period: 'up to 5 seats (planned)',
    description: 'Shared workspace for agencies standardizing client discovery across multiple teams.',
    features: [
      'Everything in Studio Pro',
      'Shared team brief library',
      'Role-based workspace permissions',
      'Standardized client intake links',
    ],
    ctaLabel: 'Sign In to Workspace',
    ctaTo: '/login',
    highlighted: false,
  },
];

export default function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#17252B] font-body antialiased selection:bg-[#E8F3F0] selection:text-[#005C55]">
      {/* Pastel Teal Hero Canvas with Large Rounded White Container */}
      <div className="relative bg-gradient-to-b from-[#E8F3F0] via-[#E8F3F0] to-[#FAF9F6] px-3 sm:px-6 lg:px-10 pt-4 sm:pt-7 pb-12 sm:pb-16 overflow-x-clip">
        {/* Soft Decorative Radial Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#005C55]/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-0 w-96 h-96 rounded-full bg-[#0F766E]/10 blur-3xl"
        />

        {/* Large White Rounded Main Container */}
        <div className="relative max-w-[1220px] mx-auto bg-white rounded-[24px] sm:rounded-[28px] border border-[#D4E6E1] shadow-[0_24px_64px_-16px_rgba(0,92,85,0.12)] overflow-hidden">
          <LandingNavbar />

          {/* Two-Column Hero Section */}
          <section className="px-5 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Copy, CTAs, Feature Highlights */}
              <div className="lg:col-span-6 flex flex-col items-start gap-6 animate-fade-slide-up">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F3F0] text-[#005C55] border border-[#C8E2DB] font-body text-[13px] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#005C55]" aria-hidden="true" />
                  <span>AI-Powered Project Brief Generator</span>
                </span>

                <h1 className="font-headline text-[34px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] tracking-[-0.02em] text-[#17252B] text-balance">
                  Turn Client Requirements into Clear, Structured{' '}
                  <span className="text-[#005C55]">Project Briefs</span>
                </h1>

                <p className="font-body text-[16px] sm:text-[17px] leading-[1.6] text-[#53636A] max-w-[540px]">
                  Analyze, clarify and organize project requirements with the power of AI. Get accurate briefs, ask smart questions, and start projects with confidence.
                </p>

                {/* Primary & Secondary Action Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto pt-1">
                  <Link
                    to="/login"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#005C55] to-[#004B46] hover:from-[#004B46] hover:to-[#003C38] text-white font-body text-[15px] font-semibold shadow-sm hover:shadow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] focus-visible:ring-offset-2"
                  >
                    <span>Get Started</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-[#E8F3F0]/60 text-[#17252B] border border-[#D4E6E1] font-body text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[19px] text-[#005C55]" aria-hidden="true">
                      play_circle
                    </span>
                    <span>Watch Demo</span>
                  </button>
                </div>

                {/* Feature Highlights */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 mt-1 border-t border-[#E6EFEC]">
                  {HERO_HIGHLIGHTS.map((item) => (
                    <div key={item.title} className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#E8F3F0] text-[#005C55] flex items-center justify-center shrink-0 mt-0.5">
                        <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                          {item.icon}
                        </span>
                      </div>
                      <div>
                        <p className="font-headline text-[14px] font-bold text-[#17252B]">
                          {item.title}
                        </p>
                        <p className="font-body text-[12.5px] text-[#53636A] leading-snug">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: AI Workflow Illustration */}
              <div className="lg:col-span-6">
                <HeroWorkflowIllustration />
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Main Content Sections */}
      <main className="px-4 sm:px-6 lg:px-10">
        {/* Features Section */}
        <section id="features" className="max-w-[1220px] mx-auto py-14 sm:py-20 scroll-mt-6">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8F3F0] text-[#005C55] font-body text-[12px] font-semibold">
              Features
            </span>
            <h2 className="font-headline text-[28px] sm:text-[34px] font-bold text-[#17252B] mt-3 leading-tight">
              Built to eliminate scope guesswork before kickoff
            </h2>
            <p className="font-body text-[15.5px] text-[#53636A] mt-3 leading-relaxed">
              BriefReady AI turns scattered client messages into structured clarity so your team never starts building on unverified assumptions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="group bg-white border border-[#E2E8E6] hover:border-[#005C55]/40 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E8F3F0] text-[#005C55] group-hover:bg-[#005C55] group-hover:text-white flex items-center justify-center transition-colors duration-200">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {feature.icon}
                  </span>
                </div>
                <div>
                  <h3 className="font-headline text-[18px] font-bold text-[#17252B]">
                    {feature.title}
                  </h3>
                  <p className="font-body text-[14px] leading-relaxed text-[#53636A] mt-2">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="max-w-[1220px] mx-auto py-14 sm:py-20 scroll-mt-6">
          <div className="bg-[#E8F3F0]/75 border border-[#D4E6E1] rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="max-w-2xl mb-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[#005C55] font-body text-[12px] font-semibold border border-[#C8E2DB]">
                How It Works
              </span>
              <h2 className="font-headline text-[28px] sm:text-[34px] font-bold text-[#17252B] mt-3 leading-tight">
                From messy client request to clear brief in three steps
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WORKFLOW_STEPS.map((step) => (
                <article
                  key={step.number}
                  className="bg-white rounded-2xl border border-[#DCE8E4] p-6 shadow-xs flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[13px] font-semibold text-[#005C55] px-2.5 py-1 rounded-md bg-[#E8F3F0]">
                        Step {step.number}
                      </span>
                      <span className="material-symbols-outlined text-[22px] text-[#005C55]" aria-hidden="true">
                        {step.icon}
                      </span>
                    </div>
                    <h3 className="font-headline text-[18px] font-bold text-[#17252B]">
                      {step.title}
                    </h3>
                    <p className="font-body text-[14px] leading-relaxed text-[#53636A] mt-2">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="max-w-[1220px] mx-auto py-14 sm:py-20 scroll-mt-6">
          <div className="bg-white border border-[#E2E8E6] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-[#E8F3F0] text-[#005C55] font-body text-[12px] font-semibold">
                About BriefReady AI
              </span>
              <h2 className="font-headline text-[28px] sm:text-[34px] font-bold text-[#17252B] leading-tight">
                Clarity first, so teams ship with confidence
              </h2>
              <p className="font-body text-[15.5px] leading-relaxed text-[#53636A]">
                Most project delays start before a single line of code or design is created—when requirements arrive as incomplete emails, scattered notes, or ambiguous goals.
              </p>
              <p className="font-body text-[15.5px] leading-relaxed text-[#53636A]">
                BriefReady AI bridges that gap by organizing what is confirmed, surfacing what is unclear or missing, drafting practical client clarification questions, and assembling a clean 12-section project brief your team and client can align on immediately.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-[#005C55] hover:text-[#004B46] hover:underline"
                >
                  <span>Explore Overview Dashboard</span>
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  to="/templates"
                  className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-[#53636A] hover:text-[#17252B]"
                >
                  <span>Browse Sample Templates</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FAF9F6] border border-[#E2E4E9] p-5">
                <p className="font-headline text-[28px] font-bold text-[#005C55] tabular-nums">
                  12
                </p>
                <p className="font-body text-[13.5px] font-medium text-[#17252B] mt-1">
                  Structured brief sections
                </p>
                <p className="font-body text-[12.5px] text-[#53636A] mt-1">
                  From Objectives to Exclusions &amp; Success Criteria.
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF9F6] border border-[#E2E4E9] p-5">
                <p className="font-headline text-[28px] font-bold text-[#005C55] tabular-nums">
                  3x
                </p>
                <p className="font-body text-[13.5px] font-medium text-[#17252B] mt-1">
                  Clearer client handoffs
                </p>
                <p className="font-body text-[12.5px] text-[#53636A] mt-1">
                  Separate confirmed scope from missing items upfront.
                </p>
              </div>
              <div className="col-span-2 rounded-2xl bg-[#E8F3F0] border border-[#C8E2DB] p-5 flex items-center gap-3.5">
                <span className="material-symbols-outlined text-[24px] text-[#005C55] shrink-0" aria-hidden="true">
                  verified_user
                </span>
                <p className="font-body text-[13.5px] text-[#17252B]">
                  No unverified assumptions—every requirement stays traceable to the client&apos;s original request.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="max-w-[1220px] mx-auto py-14 sm:py-20 scroll-mt-6">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E8F3F0] text-[#005C55] font-body text-[12px] font-semibold">
              Pricing
            </span>
            <h2 className="font-headline text-[28px] sm:text-[34px] font-bold text-[#17252B] mt-3">
              Simple plans for studios and product teams
            </h2>
            <p className="font-body text-[15px] text-[#53636A] mt-2">
              Start right away in free Demo Preview mode—no credit card required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-shadow duration-200 ${
                  tier.highlighted
                    ? 'bg-white border-2 border-[#005C55] shadow-lg'
                    : 'bg-white border border-[#E2E8E6] shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-[19px] font-bold text-[#17252B]">
                      {tier.name}
                    </h3>
                    {tier.highlighted && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E8F3F0] text-[#005C55] font-body text-[11px] font-semibold">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-headline text-[34px] font-bold text-[#17252B] tabular-nums">
                      {tier.price}
                    </span>
                    <span className="font-body text-[13px] text-[#53636A]">
                      {tier.period}
                    </span>
                  </div>
                  <p className="font-body text-[14px] text-[#53636A] mt-2.5 leading-relaxed">
                    {tier.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#E2E4E9] pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 font-body text-[13.5px] text-[#17252B]">
                        <span className="material-symbols-outlined text-[17px] text-[#005C55]" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={tier.ctaTo}
                  className={`w-full text-center px-4 py-3 rounded-xl font-body text-[14px] font-semibold transition-colors duration-150 ${
                    tier.highlighted
                      ? 'bg-[#005C55] hover:bg-[#004B46] text-white'
                      : 'bg-[#E8F3F0] hover:bg-[#D5EAE4] text-[#005C55]'
                  }`}
                >
                  {tier.ctaLabel}
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="max-w-[1220px] mx-auto pb-16 sm:pb-20">
          <div className="rounded-3xl bg-gradient-to-br from-[#005C55] to-[#004B46] text-white px-6 sm:px-12 py-12 sm:py-14 shadow-lg text-center flex flex-col items-center gap-5">
            <h2 className="font-headline text-[28px] sm:text-[36px] font-bold max-w-2xl leading-tight text-balance">
              Ready to turn unclear requirements into clear briefs?
            </h2>
            <p className="font-body text-[15.5px] text-[#D7ECE7] max-w-xl">
              Paste your next client request or load our sample workspace to see structured requirements, clarification questions, and a complete brief in seconds.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#E8F3F0] text-[#004B46] font-body text-[15px] font-semibold shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Get Started</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white font-body text-[15px] font-semibold transition-colors duration-150"
              >
                <span>Sign In</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E2E8E6] px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
        <div className="max-w-[1220px] mx-auto flex flex-col gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="sm:col-span-2 flex flex-col gap-3">
              <Link to="/" className="inline-flex items-center gap-2.5 w-fit">
                <div className="w-8 h-8 rounded-lg bg-[#005C55] text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    description
                  </span>
                </div>
                <span className="font-headline text-[17px] font-bold text-[#17252B]">
                  BriefReady AI
                </span>
              </Link>
              <p className="font-body text-[14px] text-[#53636A] max-w-sm leading-relaxed">
                Analyze client messages, identify missing scope details, and generate structured project briefs with confidence.
              </p>
            </div>

            <div>
              <h3 className="font-headline text-[14px] font-bold text-[#17252B] mb-3">
                Product
              </h3>
              <ul className="space-y-2 font-body text-[14px] text-[#53636A]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('features')}
                    className="hover:text-[#005C55] cursor-pointer"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('how-it-works')}
                    className="hover:text-[#005C55] cursor-pointer"
                  >
                    How It Works
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('pricing')}
                    className="hover:text-[#005C55] cursor-pointer"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <Link to="/templates" className="hover:text-[#005C55]">
                    Templates
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-headline text-[14px] font-bold text-[#17252B] mb-3">
                Navigation
              </h3>
              <ul className="space-y-2 font-body text-[14px] text-[#53636A]">
                <li>
                  <Link to="/dashboard" className="hover:text-[#005C55]">
                    Overview Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/new-analysis" className="hover:text-[#005C55]">
                    New Analysis
                  </Link>
                </li>
                <li>
                  <Link to="/saved-briefs" className="hover:text-[#005C55]">
                    Saved Briefs
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-[#005C55]">
                    Sign In
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E2E4E9] flex flex-wrap items-center justify-between gap-3">
            <p className="font-body text-[13px] text-[#53636A]">
              &copy; {new Date().getFullYear()} BriefReady AI. All rights reserved.
            </p>
            <p className="font-body text-[13px] text-[#53636A]">
              Built for clear client discovery &amp; structured project briefs.
            </p>
          </div>
        </div>
      </footer>

      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
