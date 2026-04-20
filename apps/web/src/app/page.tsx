import Image, { type StaticImageData } from "next/image";
import { getProducts } from "@/lib/strapi";
import banner from "@/assets/home/banner.png";
import dayuWhite from "@/assets/home/dayuwhite.png";
import dayuGreen from "@/assets/home/dayugreen.png";
import icon1 from "@/assets/home/icon1.png";
import icon2 from "@/assets/home/icon2.png";
import icon3 from "@/assets/home/icon3.png";

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full px-5 lg:w-[calc(1300*var(--dpx))] lg:px-0">
      {children}
    </div>
  );
}

function SectionTitle({
  title,
  subtitle,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : ""}>
      <h2 className="text-balance text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-pretty text-sm leading-6 text-zinc-600 sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: StaticImageData;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-6 px-6 py-10 lg:gap-[calc(24*var(--dpx))] lg:px-[calc(48*var(--dpx))] lg:py-[calc(44*var(--dpx))]">
      <Image
        src={icon}
        alt=""
        width={60}
        height={60}
        className="mt-1 h-[60px] w-[60px] shrink-0 lg:mt-[calc(16*var(--dpx))] lg:h-[calc(60*var(--dpx))] lg:w-[calc(60*var(--dpx))]"
      />
      <div>
        <div className="whitespace-nowrap font-sans text-[24px] font-bold leading-[36px] tracking-[0.02em] text-[#000000] lg:text-[calc(24*var(--dpx))] lg:leading-[calc(36*var(--dpx))]">
          {title}
        </div>
        <div className="mt-2 font-sans text-[16px] font-normal leading-[24px] tracking-[0em] text-[#333333] lg:text-[calc(16*var(--dpx))] lg:leading-[calc(24*var(--dpx))]">
          {description}
        </div>
      </div>
    </div>
  );
}

function SolutionCard({
  title,
  description,
  tags,
}: {
  title: string;
  description: string;
  tags: string[];
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-zinc-200/70 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-44">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-sky-500/10 to-zinc-900/5" />
        <div className="absolute inset-0 opacity-70">
          <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.35),transparent_50%),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.30),transparent_55%),radial-gradient(circle_at_50%_90%,rgba(12,74,110,0.18),transparent_55%)]" />
        </div>
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-zinc-800 backdrop-blur"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-base font-semibold text-zinc-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">{description}</p>
        <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-700">
          Explore
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform group-hover:translate-x-0.5"
          >
            <path
              d="M5 12h14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  title,
  subtitle,
  meta,
}: {
  title: string;
  subtitle: string;
  meta: string;
}) {
  return (
    <div className="min-w-[260px] rounded-2xl border border-zinc-200/70 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-zinc-900">{title}</div>
          <div className="mt-1 text-sm text-zinc-600">{subtitle}</div>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 4h10v6H7V4Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M5 10h14v10H5V10Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M9 14h6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
        <span>{meta}</span>
        <span className="rounded-full bg-zinc-50 px-2 py-1 text-zinc-700">
          Ready
        </span>
      </div>
    </div>
  );
}

function Step({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-semibold text-white">
        {index}
      </div>
      <div>
        <div className="text-sm font-semibold text-zinc-900">{title}</div>
        <p className="mt-2 text-sm leading-6 text-zinc-600">{description}</p>
      </div>
    </div>
  );
}

export default async function Home() {
  const cmsProducts = await getProducts({ pageSize: 20 }).catch(() => []);
  const productCards =
    cmsProducts.length > 0
      ? cmsProducts
          .map((p) => ({
            title: p.title?.trim() || `Product #${p.id}`,
            subtitle: "From CMS",
            meta: `ID: ${p.id}`,
          }))
          .slice(0, 12)
      : [
          {
            title: "215kWh Energy Storage",
            subtitle: "C&I module",
            meta: "Battery + enclosure",
          },
          {
            title: "250kWh Battery System",
            subtitle: "Outdoor ready",
            meta: "Safety optimized",
          },
          {
            title: "1.8MWh Container",
            subtitle: "Utility scale",
            meta: "Integrated BMS",
          },
          {
            title: "4MWh BESS Block",
            subtitle: "EPC package",
            meta: "PCS + EMS ready",
          },
          {
            title: "SCADA Gateway",
            subtitle: "Data & control",
            meta: "Protocols supported",
          },
        ];
  return (
    <div className="min-h-screen bg-white text-zinc-900">

      <main className="flex-1">
        <section className="relative -mt-16">
          <div
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: "1536 / 770" }}
          >
            <Image
              src={banner}
              alt=""
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0">
              <div className="absolute left-6 top-24 w-[calc(100%-48px)] lg:left-[calc(117*var(--dpx))] lg:top-[calc(288*var(--dpx))] lg:w-[calc(640*var(--dpx))]">
                <h1 className="font-sans text-[32px] font-black leading-[38.4px] tracking-[0.02em] text-[#02774B] lg:text-[calc(52*var(--dpx))] lg:leading-[calc(62.4*var(--dpx))]">
                  <span className="block whitespace-nowrap">
                    Commercial &amp; Industrial
                  </span>
                  <span className="block whitespace-nowrap">
                    Energy Storage Systems
                  </span>
                  <span className="block whitespace-nowrap">for EPC Projects</span>
                </h1>
                <p className="mt-4 font-sans text-[16px] font-normal leading-[24px] tracking-[0em] text-[#2A2A2A] lg:text-[calc(16*var(--dpx))] lg:leading-[calc(24*var(--dpx))]">
                  Engineering-driven ESS solutions for EPC contractors, system
                  integrators. We are not only a factory-direct ESS manufacturer,
                  but also your trusted technical and project consultant.
                </p>
                <div className="mt-7 flex flex-col gap-4 sm:flex-row lg:gap-[calc(32*var(--dpx))]">
                  <a
                    href="/contact"
                    className="inline-flex h-[34px] w-[220px] items-center overflow-hidden bg-[#02774B] font-sans text-[18px] font-normal leading-[27px] text-white opacity-100 lg:h-[calc(34*var(--dpx))] lg:w-[calc(220*var(--dpx))] lg:text-[calc(18*var(--dpx))] lg:leading-[calc(27*var(--dpx))]"
                  >
                    <span className="min-w-0 flex-1 whitespace-nowrap px-2 text-center">
                      Request a proposal
                    </span>
                    <span
                      className="flex h-full w-[34px] items-center justify-center lg:w-[calc(34*var(--dpx))]"
                      style={{ background: "var(--Color, #02774B)" }}
                    >
                      <Image
                        src={dayuWhite}
                        alt=""
                        width={16}
                        height={16}
                        className="h-[16px] w-[16px] lg:h-[calc(16*var(--dpx))] lg:w-[calc(16*var(--dpx))]"
                      />
                    </span>
                  </a>
                  <a
                    href="#solutions"
                    className="inline-flex h-[34px] w-[220px] items-center overflow-hidden bg-white font-sans text-[18px] font-normal leading-[27px] text-[#02774B] opacity-100 lg:h-[calc(34*var(--dpx))] lg:w-[calc(220*var(--dpx))] lg:text-[calc(18*var(--dpx))] lg:leading-[calc(27*var(--dpx))]"
                  >
                    <span className="min-w-0 flex-1 whitespace-nowrap px-2 text-center">
                      Explore solutions
                    </span>
                    <span className="flex h-full w-[34px] items-center justify-center bg-white lg:w-[calc(34*var(--dpx))]">
                      <Image
                        src={dayuGreen}
                        alt=""
                        width={16}
                        height={16}
                        className="h-[16px] w-[16px] lg:h-[calc(16*var(--dpx))] lg:w-[calc(16*var(--dpx))]"
                      />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-200/70 bg-white py-14 sm:py-16">
          <Container>
            <div className="mx-auto text-center">
              <h2 className="font-sans text-[32px] font-bold leading-[44.8px] tracking-[0em] text-[#000000] lg:text-[calc(36*var(--dpx))] lg:leading-[calc(50.4*var(--dpx))]">
                <span className="block whitespace-nowrap">
                  Energy Storage Projects Require
                </span>
                <span className="block whitespace-nowrap">
                  Engineering Coordination
                </span>
              </h2>
              <div className="mx-auto mt-4 h-[3px] w-[40px] bg-[#02774B] lg:mt-[calc(16*var(--dpx))] lg:h-[calc(3*var(--dpx))] lg:w-[calc(40*var(--dpx))]" />
              <p className="mx-auto mt-4 w-full px-6 font-sans text-[14px] font-normal leading-[21px] tracking-[0em] text-[#333333] lg:mt-[calc(16*var(--dpx))] lg:w-[calc(760*var(--dpx))] lg:px-0 lg:text-[calc(14*var(--dpx))] lg:leading-[calc(21*var(--dpx))]">
                <span className="block">
                  Successful projects require close collaboration between
                </span>
                <span className="block">EPC teams and experienced ESS manufacturers.</span>
              </p>
            </div>
            <div className="mt-12 overflow-hidden bg-white shadow-[6px_10px_20px_0px_#817F7F33] lg:mt-[calc(48*var(--dpx))] lg:shadow-[calc(6*var(--dpx))_calc(10*var(--dpx))_calc(20*var(--dpx))_0px_#817F7F33]">
              <div className="grid md:grid-cols-3">
                {[
                  {
                    icon: icon1,
                    title: "System Architecture",
                    description:
                      "Must match real load profiles and project requirements.",
                  },
                  {
                    icon: icon2,
                    title: "Installation Conditions",
                    description:
                      "Grid access and site environment vary across projects.",
                  },
                  {
                    icon: icon3,
                    title: "Project Timeline",
                    description:
                      "Equipment selection directly affects delivery and commissioning.",
                  },
                ].map((x, idx) => (
                  <div key={x.title} className="relative">
                    {idx === 0 ? null : (
                      <>
                        <div className="absolute left-6 right-6 top-0 h-px bg-[#E5E5E5] md:hidden" />
                        <div className="absolute left-0 hidden w-px bg-[#E5E5E5] md:block md:bottom-8 md:top-8 lg:bottom-[calc(26*var(--dpx))] lg:top-[calc(26*var(--dpx))]" />
                      </>
                    )}
                    <FeatureCard
                      icon={x.icon}
                      title={x.title}
                      description={x.description}
                    />
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section id="solutions" className="py-14 sm:py-16">
          <Container>
            <SectionTitle
              title="Engineering-Driven Energy Storage Solutions"
              subtitle="Turn complex requirements into buildable systems with reliable design, integration, and delivery workflows."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <SolutionCard
                title="Peak Shaving & Energy"
                description="Reduce demand charges and stabilize site loads with predictable operational strategies."
                tags={["C&I", "ROI", "Dispatch"]}
              />
              <SolutionCard
                title="Solar + Storage Integration"
                description="Improve PV utilization with coordinated control and grid-compliant interconnection."
                tags={["PV", "EMS", "Grid"]}
              />
              <SolutionCard
                title="Microgrid Energy Systems"
                description="Enable resilience and islanding capability with integrated protection and controls."
                tags={["Microgrid", "Resilience", "Controls"]}
              />
              <SolutionCard
                title="EV & Backup Power"
                description="Support fast charging and backup scenarios with engineered power conversion pathways."
                tags={["EV", "Backup", "PCS"]}
              />
            </div>
          </Container>
        </section>

        <section
          id="products"
          className="border-t border-zinc-200/70 bg-zinc-50/60 py-14 sm:py-16"
        >
          <Container>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <SectionTitle
                  align="left"
                  title="Engineering-Ready Building Blocks"
                  subtitle="Configurable components designed to fit EPC workflows and speed up delivery."
                />
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  Talk to an engineer
                </a>
              </div>
            </div>

            <div className="mt-10 overflow-x-auto">
              <div className="flex w-max gap-4 pb-2">
                {productCards.map((p) => (
                  <ProductCard
                    key={`${p.title}-${p.meta}`}
                    title={p.title}
                    subtitle={p.subtitle}
                    meta={p.meta}
                  />
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="py-14 sm:py-16">
          <Container>
            <SectionTitle
              title="From Blueprint to Power: Your Seamless Engineering Journey"
              subtitle="A delivery process that keeps requirements, interfaces, and milestones aligned end-to-end."
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <Step
                index="01"
                title="Project Planning & Analysis"
                description="Clarify use cases, constraints, site conditions, and target performance metrics."
              />
              <Step
                index="02"
                title="Propose System Design"
                description="Finalize architecture, single-line diagrams, and control strategy baselines."
              />
              <Step
                index="03"
                title="Engineering & Procurement"
                description="Lock interfaces, document sets, and component selections for consistent integration."
              />
              <Step
                index="04"
                title="Integrated Delivery"
                description="Coordinate factory tests, site installation, and commissioning readiness."
              />
              <Step
                index="05"
                title="Commissioning & Support"
                description="Complete acceptance testing and ensure stable operations with support workflows."
              />
              <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 3v18"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M3 12h18"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-emerald-900">
                      EPC-friendly deliverables
                    </div>
                    <div className="mt-1 text-sm text-emerald-900/70">
                      Drawings, checklists, and test plans aligned to your
                      workflow.
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    "Single-line diagrams",
                    "Interface matrix",
                    "Commissioning plan",
                    "As-built handover",
                  ].map((x) => (
                    <div
                      key={x}
                      className="rounded-xl border border-emerald-200/70 bg-white px-4 py-3 text-sm font-medium text-emerald-900 shadow-sm"
                    >
                      {x}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="border-t border-zinc-200/70 bg-zinc-50/60 py-14 sm:py-16">
          <Container>
            <SectionTitle
              title="Proven in the World’s Most Demanding Market"
              subtitle="Reference-style project highlights and engineering capability snapshots."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm lg:col-span-2">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { t: "Field-tested engineering excellence", d: "EPC-ready documentation and validation workflows." },
                    { t: "Data-driven commissioning", d: "Clear procedures and measurable acceptance criteria." },
                    { t: "Operational transparency", d: "Interfaces and telemetry aligned to your SCADA stack." },
                    { t: "Delivery confidence", d: "Milestones tracked and risks surfaced early." },
                  ].map((x) => (
                    <div
                      key={x.t}
                      className="overflow-hidden rounded-2xl border border-zinc-200/70 bg-white"
                    >
                      <div className="h-28 bg-gradient-to-br from-emerald-600/20 via-sky-500/10 to-zinc-900/5" />
                      <div className="p-5">
                        <div className="text-sm font-semibold text-zinc-900">
                          {x.t}
                        </div>
                        <div className="mt-2 text-sm leading-6 text-zinc-600">
                          {x.d}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm">
                <div className="text-sm font-semibold text-zinc-900">
                  Planning a Commercial Energy Storage Project?
                </div>
                <div className="mt-2 text-sm leading-6 text-zinc-600">
                  Share your requirements and site context. We’ll respond with a
                  clear engineering path and proposal-ready scope.
                </div>
                <div className="mt-6 rounded-2xl border border-zinc-200/70 bg-white">
                  <div className="px-5 py-4">
                    <div className="text-xs text-zinc-500">Email</div>
                    <div className="mt-1 text-sm font-medium text-zinc-900">
                      sales@helz.example
                    </div>
                  </div>
                  <div className="h-px bg-zinc-200/70" />
                  <div className="px-5 py-4">
                    <div className="text-xs text-zinc-500">Phone</div>
                    <div className="mt-1 text-sm font-medium text-zinc-900">
                      +1 (000) 000-0000
                    </div>
                  </div>
                </div>
                <a
                  href="/contact"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  Get in touch
                </a>
                <div className="mt-6 flex items-center justify-center">
                  <Image
                    src="/globe.svg"
                    alt="Global"
                    width={48}
                    height={48}
                    className="opacity-60"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section
          id="about"
          className="border-t border-zinc-200/70 bg-white py-14 sm:py-16"
        >
          <Container>
            <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
              <div>
                <SectionTitle
                  align="left"
                  title="Built for EPC Teams"
                  subtitle="Clear deliverables, predictable interfaces, and engineering discipline—so site teams and stakeholders stay aligned."
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { k: "Documentation", v: "EPC-ready" },
                    { k: "Interfaces", v: "Explicit" },
                    { k: "Testing", v: "FAT/SAT aligned" },
                    { k: "Handover", v: "As-built package" },
                  ].map((x) => (
                    <div
                      key={x.k}
                      className="rounded-2xl border border-zinc-200/70 bg-white p-5 shadow-sm"
                    >
                      <div className="text-xs text-zinc-500">{x.k}</div>
                      <div className="mt-1 text-sm font-semibold text-zinc-900">
                        {x.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div id="support" className="rounded-3xl bg-zinc-50 p-6 sm:p-8">
                <div className="text-sm font-semibold text-zinc-900">Support</div>
                <div className="mt-2 text-sm leading-6 text-zinc-600">
                  Keep projects moving with engineering support during design,
                  integration, commissioning, and early operations.
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      t: "Integration review",
                      d: "Single-line, comms, and control strategy alignment.",
                    },
                    {
                      t: "Commissioning playbook",
                      d: "Test sequences and acceptance criteria.",
                    },
                    {
                      t: "Issue response",
                      d: "Triage and corrective actions with clear ownership.",
                    },
                    {
                      t: "Operational tuning",
                      d: "Control parameter refinement and telemetry validation.",
                    },
                  ].map((x) => (
                    <div
                      key={x.t}
                      className="rounded-2xl border border-zinc-200/70 bg-white p-5 shadow-sm"
                    >
                      <div className="text-sm font-semibold text-zinc-900">
                        {x.t}
                      </div>
                      <div className="mt-2 text-sm leading-6 text-zinc-600">
                        {x.d}
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href="/contact"
                  className="mt-7 inline-flex h-11 w-full items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  Contact support
                </a>
              </div>
            </div>
          </Container>
        </section>

        <section id="contact" className="py-14 sm:py-16">
          <Container>
            <div className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
              <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <div className="text-sm font-semibold text-zinc-900">
                    Start your next project
                  </div>
                  <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-zinc-950">
                    Need a proposal-ready scope?
                  </h2>
                  <p className="mt-4 text-pretty text-sm leading-6 text-zinc-600 sm:text-base">
                    Use the contact page to share requirements and get a custom
                    engineering quote.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="/contact"
                      className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
                    >
                      Go to Contact
                    </a>
                    <a
                      href="#solutions"
                      className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
                    >
                      View solutions
                    </a>
                  </div>
                </div>

                <div className="rounded-3xl bg-zinc-50 p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { k: "Typical lead time", v: "8–16 weeks" },
                      { k: "Commissioning", v: "On-site support" },
                      { k: "Integration", v: "EMS / SCADA" },
                      { k: "Scope", v: "Design to delivery" },
                    ].map((x) => (
                      <div
                        key={x.k}
                        className="rounded-2xl border border-zinc-200/70 bg-white p-5 shadow-sm"
                      >
                        <div className="text-xs text-zinc-500">{x.k}</div>
                        <div className="mt-1 text-sm font-semibold text-zinc-900">
                          {x.v}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-2xl border border-zinc-200/70 bg-white p-5 shadow-sm">
                    <div className="text-xs text-zinc-500">Capability</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        "EPC interfaces",
                        "Safety design",
                        "FAT/SAT",
                        "Documentation",
                        "Controls",
                        "Compliance",
                      ].map((x) => (
                        <span
                          key={x}
                          className="rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </div>
  );
}
