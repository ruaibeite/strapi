import Link from "next/link";
import Image from "next/image";
import bgBanner from "@/assets/home/banner.png";
import bg2 from "@/assets/support/bg3.png";
import homeIcon from "@/assets/contact/home.png";
import dayuIcon from "@/assets/contact/dayu.png";

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full px-5 lg:w-[calc(1300*var(--dpx))] lg:px-0">
      {children}
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="flex items-center gap-2 font-sans text-[20px] font-normal leading-[30px] tracking-[0.03em] text-[#898989] lg:gap-[calc(8*var(--dpx))] lg:text-[calc(20*var(--dpx))] lg:leading-[calc(30*var(--dpx))]">
      <Link href="/" className="inline-flex items-center gap-2 hover:text-[#898989]">
        <Image
          src={homeIcon}
          alt="Home"
          width={30}
          height={30}
          className="h-[30px] w-[30px] opacity-100 lg:h-[calc(30*var(--dpx))] lg:w-[calc(30*var(--dpx))]"
          sizes="30px"
        />
      </Link>
      <Image
        src={dayuIcon}
        alt=""
        width={20}
        height={20}
        className="h-[20px] w-[20px] opacity-100 lg:h-[calc(20*var(--dpx))] lg:w-[calc(20*var(--dpx))]"
        sizes="20px"
      />
      <span>Solutions</span>
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 pb-16">
      {/* Banner */}
      <section className="relative -mt-16 w-full bg-white">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1536 / 500" }}>
          <Image src={bgBanner} alt="Solutions Banner" fill priority className="object-cover" />
          <div className="absolute inset-0">
            <Container>
              <div className="flex h-full items-center py-10 sm:py-14">
                <div className="max-w-2xl">
                  <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                    Utility-scale ESS Solution
                  </h1>
                  <p className="mt-5 text-sm leading-6 text-white/90 sm:text-base font-medium">
                    With advanced technologies and expertise, HELZ offers a wide range of utility-scale energy storage solutions, which are designed to support a transition to a more sustainable and stable electricity system by integrating renewable energy resources, optimizing thermal power, and enhancing grid stability.
                  </p>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="border-t border-zinc-200 bg-white py-6">
        <Container>
          <Breadcrumb />
        </Container>
      </section>

      {/* Alternate Image/Text Rows */}
      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-16 sm:gap-24">
            {[1, 2, 3, 4].map((i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className={`flex flex-col gap-10 lg:items-center ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                  {/* Image Side */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative w-full overflow-hidden border border-zinc-200 shadow-sm" style={{ aspectRatio: "16 / 9" }}>
                      <Image src={bg2} alt="Solution" fill className="object-cover" />
                    </div>
                  </div>
                  
                  {/* Text Side */}
                  <div className="w-full lg:w-1/2 lg:px-8">
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                      Renewable Energy Storage
                    </h2>
                    <div className="mt-4 h-1 w-10 bg-emerald-700" />
                    <p className="mt-6 text-sm leading-7 text-zinc-600 sm:text-base">
                      HELZ&apos;s energy storage systems facilitate the integration of renewable energy by minimizing power fluctuations and reducing impacts on the power grid.
                    </p>
                    <div className="mt-8">
                      <Link
                        href="/products"
                        className="inline-flex h-10 items-center justify-center bg-emerald-700 px-6 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
                      >
                        Learn More <span className="ml-2">›</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Our Cases Section */}
      <section className="bg-zinc-50 py-16 sm:py-24">
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                Our Cases
              </h2>
              <div className="mx-auto mt-4 h-1 w-10 bg-emerald-700 sm:mx-0" />
            </div>
            <Link
              href="/resources"
              className="inline-flex h-10 items-center justify-center bg-emerald-700 px-6 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
            >
              Learn More <span className="ml-2">›</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group flex flex-col overflow-hidden bg-white shadow-sm border border-zinc-200 hover:shadow-md transition-shadow">
                {/* Image Placeholder */}
                <div className="relative h-48 bg-[#f4f4f4]">
                   {/* Dummy Roof Icon */}
                   <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#ccc" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <polygon points="1 10 12 2 23 10" />
                    <rect x="4" y="10" width="16" height="12" />
                  </svg>
                </div>
                
                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-sm font-bold text-zinc-900 leading-snug">
                    Field-Tested Engineering Excellence: Our Domestic Track Record
                  </h3>
                  <p className="mt-3 text-xs leading-5 text-zinc-600 flex-1">
                    China leads the global energy storage transition with the strictest grid requirements and most diverse industrial applications.
                  </p>
                  
                  {/* Right Arrow Button */}
                  <div className="mt-6 flex justify-end">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors group-hover:bg-emerald-700">
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="border-t border-zinc-200/70 bg-white py-16 sm:py-24">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Planning a Commercial<br />Energy Storage Project?
            </h2>
            <div className="flex flex-col items-center gap-4 md:items-start">
              <p className="max-w-md text-sm leading-6 text-zinc-600">
                Discuss your project requirements with our engineering team and
                explore how our energy storage systems can support your next
                EPC deployment.
              </p>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center bg-emerald-700 px-6 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
              >
                Start a Project Discussion <span className="ml-2">›</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
