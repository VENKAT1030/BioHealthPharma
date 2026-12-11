import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  Handshake,
  HeartHandshake,
  Layers,
  Scale,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import MoleculeBackground from "../components/MoleculeBackground";
import Reveal from "../components/Reveal";

const OVERVIEW_ITEMS = [
  {
    icon: Building2,
    title: "Company background",
    status: "Pending verification",
    description:
      "Official company history, incorporation details, and leadership background will be published here once confirmed by BIOHEALTH PHARMA.",
  },
  {
    icon: Briefcase,
    title: "Business focus",
    status: "Pending verification",
    description:
      "Verified details regarding the company's core pharmaceutical operations and therapeutic priorities will be added following company review.",
  },
  {
    icon: Layers,
    title: "Pharmaceutical industry involvement",
    status: "Pending verification",
    description:
      "Information covering regulatory compliance, quality standards, and industry scope is pending official company documentation.",
  },
  {
    icon: Handshake,
    title: "Customer and business relationships",
    status: "Pending verification",
    description:
      "Details on how BIOHEALTH PHARMA supports healthcare professionals, partners, and patients will be updated once approved.",
  },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Quality",
    description:
      "Placeholder: Commitment to consistent standards across pharmaceutical products and information.",
  },
  {
    icon: Scale,
    title: "Integrity",
    description:
      "Placeholder: Transparent, ethical, and accountable conduct in healthcare interactions.",
  },
  {
    icon: HeartHandshake,
    title: "Responsibility",
    description:
      "Placeholder: Thoughtful stewardship toward patient safety and professional healthcare support.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "Placeholder: Responsive service oriented around the practical needs of healthcare stakeholders.",
  },
];

const BUSINESS_FOCUS_AREAS = [
  {
    icon: Compass,
    title: "Therapeutic portfolio",
    description:
      "Organising product information across key therapeutic categories for clear reference by healthcare professionals. Portfolio details remain subject to company verification.",
  },
  {
    icon: CheckCircle2,
    title: "Product information & documentation",
    description:
      "Preparing structured product records to be updated with approved prescribing information, verified packaging specifications, and authentic product imagery.",
  },
  {
    icon: Handshake,
    title: "Enquiry & partner support",
    description:
      "Providing a clear channel for product information requests and business enquiries. Specific commercial capabilities will be listed only once confirmed by the company.",
  },
];

export default function About() {
  return (
    <main className="bg-surface pb-24 pt-20">
      {/* 1. About Bio Health Pharma */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <MoleculeBackground className="-right-28 top-6 w-[520px] text-white/[0.06]" />
        <div className="container-app relative grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal>
            <p className="eyebrow text-[#72c76b]">About BIOHEALTH PHARMA</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Reliable pharmaceutical care, thoughtfully presented.
            </h1>
            <p className="mt-6 max-w-2xl leading-8 text-white/75">
              This section serves as an introduction to BIOHEALTH PHARMA. An officially approved
              company profile and detailed corporate description will be published here once
              verified by the company.
            </p>
            <p className="mt-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#72c76b]">
              Company profile status: Pending official verification
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mx-auto w-full max-w-sm lg:justify-self-end">
            <div className="relative rounded-[2rem] border border-white/15 bg-white/[.07] p-7 shadow-2xl">
              <div className="absolute -right-7 -top-7 h-28 w-28 rounded-full border border-[#72c76b]/40" />
              <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-medgreen/15 blur-2xl" />
              <div className="relative rounded-2xl bg-white p-5">
                <img
                  src="/bio-health-pharma-logo.png"
                  alt="BIOHEALTH PHARMA logo"
                  className="mx-auto w-full max-w-[240px]"
                />
              </div>
              <p className="relative mt-5 text-center text-xs font-semibold uppercase tracking-[.18em] text-[#72c76b]">
                Trusted pharmaceutical solutions
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Company Overview */}
      <section className="section-pad">
        <div className="container-app">
          <Reveal>
            <p className="eyebrow">Company overview</p>
            <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
                Structured overview of our organisation.
              </h2>
              <span className="text-xs font-medium text-ink/55">
                Content below is a placeholder pending company confirmation
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {OVERVIEW_ITEMS.map(({ icon: Icon, title, status, description }) => (
              <Reveal key={title}>
                <div className="card-surface flex h-full flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-medgreen/10 text-medgreen">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                    <span className="rounded-full bg-[#edf3f4] px-3 py-1 text-[11px] font-semibold text-navy/70">
                      {status}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/65">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Vision & 4. Mission */}
      <section className="section-pad bg-[#f3f7f6]">
        <div className="container-app">
          <Reveal>
            <p className="eyebrow">Direction & purpose</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Vision and Mission</h2>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="card-surface h-full p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
                    <Eye size={22} strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full bg-[#edf3f4] px-3 py-1 text-[11px] font-semibold text-navy/70">
                    Placeholder statement
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold">Our Vision</h3>
                <p className="mt-4 leading-7 text-ink/70">
                  Placeholder for BIOHEALTH PHARMA&apos;s officially approved vision statement.
                  Once confirmed by management, this section will reflect the company&apos;s
                  long-term healthcare aspirations.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="card-surface h-full p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-medgreen text-white">
                    <Target size={22} strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full bg-[#edf3f4] px-3 py-1 text-[11px] font-semibold text-navy/70">
                    Placeholder statement
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold">Our Mission</h3>
                <p className="mt-4 leading-7 text-ink/70">
                  Placeholder for BIOHEALTH PHARMA&apos;s officially approved mission statement.
                  Once verified by the company, this section will outline how BIOHEALTH PHARMA
                  serves healthcare professionals and patients.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Core Values */}
      <section className="section-pad">
        <div className="container-app">
          <Reveal>
            <p className="eyebrow">Core values</p>
            <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="text-3xl font-semibold sm:text-4xl">Guiding principles</h2>
              <span className="text-xs font-medium text-ink/55">
                Neutral placeholder labels — subject to official company adoption
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map(({ icon: Icon, title, description }) => (
              <Reveal key={title}>
                <div className="card-surface h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-medgreen/10 text-medgreen">
                    <Icon size={21} strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-ink/65">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Business Focus */}
      <section className="section-pad bg-[#edf3f4]">
        <div className="container-app">
          <Reveal>
            <p className="eyebrow">Business focus</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
              Pharmaceutical activities and portfolio structure.
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-ink/65">
              This section is structured to present BIOHEALTH PHARMA&apos;s confirmed business
              activities. Specific operational capabilities will be published only after official
              company verification.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BUSINESS_FOCUS_AREAS.map(({ icon: Icon, title, description }) => (
              <Reveal key={title}>
                <div className="card-surface h-full p-7">
                  <Icon className="text-medgreen" size={26} strokeWidth={1.6} />
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/65">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Call-to-Action */}
      <section className="pt-16 md:pt-20">
        <Reveal className="container-app">
          <div className="rounded-[1.75rem] bg-navy px-7 py-8 text-white shadow-[0_18px_45px_rgba(16,43,69,.12)] sm:px-10 md:flex md:items-center md:justify-between md:gap-10 md:py-10">
            <div className="max-w-2xl text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <CheckCircle2 className="text-[#72c76b]" size={24} />
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
                Have a product or business enquiry?
              </h2>
              <p className="mt-3 leading-7 text-white/70">
                Connect with our team for catalogue information or general pharmaceutical
                enquiries.
              </p>
            </div>
            <Link
              to="/contact"
              className="btn-secondary mx-auto mt-6 border-white bg-white text-navy hover:border-[#72c76b] hover:text-navy md:mx-0 md:mt-0 md:shrink-0"
            >
              Contact us <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
