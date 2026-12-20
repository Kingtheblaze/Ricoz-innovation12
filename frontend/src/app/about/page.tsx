import Link from 'next/link';
import {
  ShieldCheck,
  ArrowRight,
  Compass,
  Target,
  Eye,
  HeartHandshake,
  Layers,
  Sparkles,
  Award,
  Workflow,
  Rocket,
  Mail,
} from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      title: 'Statutory Precision',
      desc: 'Every clause is grounded in verifiable labor statutes—never generic templates.',
    },
    {
      title: 'Transparency & Trust',
      desc: 'Clear audit trails, versioned rule matrices, and explicit legal disclaimers.',
    },
    {
      title: 'Customer-First Simplicity',
      desc: 'Turning complex multi-jurisdiction legal requirements into a guided 4-step workflow.',
    },
    {
      title: 'Security by Design',
      desc: 'Tenant-isolated data, role-based access control, and encrypted authentication.',
    },
  ];

  const milestones = [
    {
      year: 'Phase 1',
      title: 'Core Rule Engine Architecture',
      desc: 'Designed the statutory rule matrix engine supporting dynamic clause injection and non-compete validation.',
    },
    {
      year: 'Phase 2',
      title: 'US-CA & GB-UK Compliance Matrices',
      desc: 'Launched full statutory coverage for California (SB 699, Bus. & Prof. Code § 16600) and United Kingdom (ERA 1996).',
    },
    {
      year: 'Phase 3',
      title: 'Dual PDF & DOCX Export Engine',
      desc: 'Built automated generation of formatted PDFs and editable Microsoft Word documents with audit logging.',
    },
    {
      year: 'Phase 4',
      title: 'Full-Stack SaaS & Admin Console',
      desc: 'Deployed multi-tenant organization workspaces, team management, risk scanning, and platform-wide reporting.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-sky-500 selection:text-white">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b border-slate-800/80">
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/25">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Juris<span className="text-sky-400">Flow</span>
          </span>
        </Link>

        <div className="flex items-center space-x-4">
          <Link href="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link
            href="/register"
            className="text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-lg transition-all shadow-md shadow-sky-500/20"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        {/* 1. Company Introduction */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-medium text-sky-400">
            <Compass className="w-3.5 h-3.5" />
            <span>About JurisFlow</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Simplifying Global Employment Compliance for{' '}
            <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Modern Distributed Teams
            </span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            JurisFlow is a LegalTech SaaS platform built to help HR teams, founders, and legal
            counsel generate jurisdiction-compliant employment contracts in minutes. By combining
            structured statutory rule matrices with automated document generation, we eliminate
            the guesswork of cross-border hiring.
          </p>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
              <div className="text-2xl font-extrabold text-sky-400">100%</div>
              <div className="text-xs text-slate-400 mt-1">Statute-Backed Clauses</div>
            </div>
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
              <div className="text-2xl font-extrabold text-indigo-400">4-Step</div>
              <div className="text-xs text-slate-400 mt-1">Guided Contract Wizard</div>
            </div>
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
              <div className="text-2xl font-extrabold text-emerald-400">PDF &amp; DOCX</div>
              <div className="text-xs text-slate-400 mt-1">Dual Instant Export</div>
            </div>
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
              <div className="text-2xl font-extrabold text-amber-400">24/7</div>
              <div className="text-xs text-slate-400 mt-1">Cloud SaaS Availability</div>
            </div>
          </div>
        </section>

        {/* 2. Our Story & Journey */}
        <section className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-8 sm:p-10 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Our Story &amp; Journey</h2>
          <p className="text-slate-300 leading-relaxed">
            Hiring across borders used to mean copying outdated templates or waiting weeks for
            manual legal reviews—often resulting in unenforceable non-compete clauses or missing
            statutory particulars. JurisFlow was created to bridge that gap: turning regional labor
            laws into living, versioned rule matrices that automatically adapt every offer letter
            and employment agreement to the candidate&apos;s jurisdiction.
          </p>
        </section>

        {/* 3. Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-8 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              To empower organizations of every size to hire globally with confidence by automating
              statutory employment compliance, reducing legal friction, and protecting both
              employers and employees through clear, enforceable agreements.
            </p>
          </div>

          <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-8 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Our Vision</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              To become the standard compliance infrastructure for global workforce operations—where
              every employment contract worldwide is accurate, transparent, and locally compliant
              from day one.
            </p>
          </div>
        </section>

        {/* 4. Our Core Values */}
        <section className="space-y-8">
          <div className="flex items-center space-x-3">
            <HeartHandshake className="w-7 h-7 text-sky-400" />
            <h2 className="text-2xl sm:text-3xl font-bold">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 space-y-2"
              >
                <h3 className="text-lg font-bold text-white">{v.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. What We Do */}
        <section className="space-y-6">
          <div className="flex items-center space-x-3">
            <Layers className="w-7 h-7 text-indigo-400" />
            <h2 className="text-2xl sm:text-3xl font-bold">What We Do</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-sky-400">Localized Contract Generation</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Generate Offer Letters, Employment Agreements, and Full Compliance Bundles tailored
                to regional labor laws with dynamic compensation, notice, and leave terms.
              </p>
            </div>
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-indigo-400">Jurisdiction Rule Matrices</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Compare and inspect statutory requirements across jurisdictions, including
                non-compete enforceability, at-will status, and mandatory disclosures.
              </p>
            </div>
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-emerald-400">Audit &amp; Risk Scanning</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Maintain organization-wide audit trails, scan clauses for compliance risks, and
                export ready-to-sign PDF or editable Word DOCX files.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Our Unique Selling Proposition (USP) */}
        <section className="bg-gradient-to-br from-slate-800/80 to-indigo-950/40 border border-indigo-500/30 rounded-2xl p-8 sm:p-10 space-y-4">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-7 h-7 text-sky-400" />
            <h2 className="text-2xl sm:text-3xl font-bold">Why Choose JurisFlow (Our USP)</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Unlike static document editors or generic AI text generators, JurisFlow enforces{' '}
            <span className="text-white font-semibold">deterministic statutory rules</span>.
            Mandatory clauses cannot be accidentally omitted, prohibited covenants (such as
            California non-competes) are automatically flagged or voided, and every generated
            document records the exact rule matrix version used.
          </p>
        </section>

        {/* 8. Our Achievements & Milestones */}
        <section className="space-y-8">
          <div className="flex items-center space-x-3">
            <Award className="w-7 h-7 text-amber-400" />
            <h2 className="text-2xl sm:text-3xl font-bold">Our Achievements &amp; Milestones</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 space-y-2"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  {m.year}
                </span>
                <h3 className="text-base font-bold text-white">{m.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Our Business Approach */}
        <section className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-8 sm:p-10 space-y-4">
          <div className="flex items-center space-x-3">
            <Workflow className="w-7 h-7 text-emerald-400" />
            <h2 className="text-2xl sm:text-3xl font-bold">Our Business Approach</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            We follow a modular, API-first methodology: every tenant organization operates in an
            isolated workspace with role-based access control (Admin, HR, Viewer), strict input
            validation, and continuous quality checks. Our focus is on reliability, speed, and
            continuous iteration driven by real HR and legal workflows.
          </p>
        </section>

        {/* 10. Our Future Goals & Commitment */}
        <section className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-8 sm:p-10 space-y-4">
          <div className="flex items-center space-x-3">
            <Rocket className="w-7 h-7 text-sky-400" />
            <h2 className="text-2xl sm:text-3xl font-bold">Our Future Goals &amp; Commitment</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            We are actively expanding our jurisdiction library to cover additional US states, EU
            member countries, and APAC regions, alongside deeper e-signature integrations and
            mobile-first workflows. Our commitment remains unchanged: delivering accurate,
            accessible, and dependable compliance tools for every team.
          </p>
        </section>

        {/* Strong Call to Action */}
        <section className="bg-gradient-to-r from-sky-600/20 to-indigo-600/20 border border-sky-500/30 rounded-2xl p-10 text-center space-y-5">
          <h2 className="text-3xl font-extrabold text-white">
            Let&apos;s Build Something Great Together.
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
            Ready to streamline your global employment contracts or want to connect with our team?
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <Link
              href="/register"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-sky-500/25 transition-all"
            >
              <span>Create Free Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:offerforge12@gmail.com?subject=JurisFlow%20Inquiry"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold flex items-center justify-center space-x-2 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Us</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
