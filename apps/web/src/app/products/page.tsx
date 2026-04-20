"use client";

import Link from "next/link";
import Image from "next/image";
import bg from "@/assets/support/bg3.png";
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
      <span>Products</span>
    </div>
  );
}

const products = [
  {
    title: "261kWh Energy Storage Cabinet",
    features: [
      "Modular design, highly portable",
      "Compact model saving floor space",
      "Remote O&M"
    ]
  },
  {
    title: "40kWh/60kWh All-in-One ESS Cabinet",
    features: [
      "External Hybrid Inverter",
      "Up to 10 units in parallel",
      "4 MPP Trackers, 2 PV strings"
    ]
  },
  {
    title: "522kWh Energy Storage Cabinet",
    features: [
      "Modular design",
      "Plug & Play Installation",
      "Visualized data cloud platform"
    ]
  },
  {
    title: "104/208kWh PV-BESS-Diesel Cabinets",
    features: [
      "Multi-energy complementarity",
      "Flexible installation for various site",
      "Enables uninterrupted supply for"
    ]
  },
  {
    title: "104kWh PV-powered Charging ESS Cabinet",
    features: [
      "Single 60kW charger & Dual chargers of 90kW",
      "Capacity expansion without transformer",
      "Support various scenarios:"
    ]
  },
  {
    title: "5MWh Energy Storage Container",
    features: [
      "Modular design, highly portable",
      "Compact model saving floor space",
      "Remote O&M"
    ]
  }
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 pb-16">
      {/* Banner */}
      <section className="relative -mt-16 w-full bg-white">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1536 / 500" }}>
          <Image src={bg} alt="Products Banner" fill priority className="object-cover" />
          <div className="absolute inset-0">
            <Container>
              <div className="flex h-full items-center py-10 sm:py-14">
                <div className="max-w-xl">
                  <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-emerald-700 sm:text-4xl">
                    Full Portfolio of ESS Products
                  </h1>
                  <p className="mt-4 text-sm leading-6 text-zinc-800 sm:text-base font-medium">
                    Whether light or mass storage, meet handleability with modular design, regulable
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

      {/* Products Grid */}
      <section className="bg-zinc-50 py-12 sm:py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <div key={i} className="group flex flex-col overflow-hidden bg-white shadow-sm border border-zinc-200 hover:shadow-md transition-shadow">
                {/* Image Placeholder */}
                <div className="relative h-56 bg-[#f4f4f4] flex flex-col items-center justify-center text-zinc-400 p-6">
                  {/* Dummy Cabinet Icon */}
                  <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-2">
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <line x1="12" y1="2" x2="12" y2="22" />
                    <line x1="8" y1="6" x2="8" y2="6.01" strokeWidth="2" />
                    <line x1="16" y1="6" x2="16" y2="6.01" strokeWidth="2" />
                  </svg>
                  <span className="text-xs">Product Image</span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-base font-bold text-zinc-900 leading-snug min-h-[48px]">
                    {p.title}
                  </h3>
                  <ul className="mt-4 flex-1 space-y-2 text-xs text-zinc-600">
                    {p.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-1.5">
                        <span className="text-emerald-600 mt-0.5 font-bold">•</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* Right Arrow Button */}
                  <div className="mt-6 flex justify-end">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors group-hover:bg-emerald-700">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

      {/* Why Choose Section */}
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Why Choose Industrial Lithium BESS?
            </h2>
            <div className="mx-auto mt-4 h-1 w-10 bg-emerald-700" />
          </div>

          <div className="mx-auto mt-12 max-w-4xl space-y-10">
            {[1, 2, 3, 4].map((i) => (
              <div key={i}>
                <h3 className="text-base font-bold text-zinc-900">
                  Why Choose Industrial Lithium BESS?
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Implementing peak smoothing and load shifting, HELZ provides C&amp;I energy storage solutions that help commercial and industrial customers utilize off-peak power to reduce electricity costs, balance peak load, and decrease the demand for power supply capacity. Besides, our commercial battery storage systems facilitate load shifting, which can delay the need to expand and renovate power distribution facilities, enhancing overall power supply reliability.
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors hover:bg-emerald-700 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>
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
