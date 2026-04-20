import Link from "next/link";
import Image from "next/image";

import hero from "@/assets/support/bg.png";
import img1 from "@/assets/support/bg2.png";
import img2 from "@/assets/support/bg3.png";
import icon1 from "@/assets/support/1.png";
import icon2 from "@/assets/support/2.png";
import icon3 from "@/assets/support/3.png";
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
      <span>Support</span>
    </div>
  );
}

export default function SupportPage() {
  const features = [
    {
      icon: icon1,
      title: "Partner First",
      desc: "We don’t compete with our installers. Our business model is 100% channel-focused, protecting your margins.",
    },
    {
      icon: icon2,
      title: "Vertical Integration",
      desc: "From cell chemistry to EMS coding, we control the entire quality stack to ensure system reliability.",
    },
    {
      icon: icon3,
      title: "Manufacturing Scale",
      desc: "Automated production lines capable of 5GWh annual output, ensuring short lead times.",
    },
  ];

  const downloads = [
    { fileName: "261", time: "2026/03/19", size: "HZ61-125L" },
    { fileName: "261", time: "2026/03/19", size: "HZ61-125L" },
    { fileName: "261", time: "2026/03/19", size: "HZ61-125L" },
    { fileName: "261", time: "2026/03/19", size: "HZ61-125L" },
    { fileName: "261", time: "2026/03/19", size: "HZ61-125L" },
    { fileName: "261", time: "2026/03/19", size: "HZ61-125L" },
  ];

  const faqs = [
    {
      q: "Can I get customised products?",
      a: "Helz products are compliance to the main certification, IEC 62619, UN, EMC, UL9540A, UN 38.3, MSDS, ISO 9001, etc.",
    },
    { q: "Can I get customised products?", a: "Please contact us and share your project requirements and site conditions for evaluation." },
    { q: "Can I get customised products?", a: "Customization options include capacity, enclosure layout, communication protocols, and labeling." },
    { q: "Can I get customised products?", a: "Engineering drawings, interface matrix, and commissioning checklist are available for EPC workflows." },
    { q: "Can I get customised products?", a: "Lead time depends on configuration and production schedule; we provide a confirmed plan after PO." },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="relative -mt-16 w-full">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1536 / 500" }}>
          <Image src={hero} alt="" fill priority className="object-cover" />
          <div className="absolute inset-0">
            <Container>
              <div className="flex h-full items-start pb-10 pt-16 sm:pb-14 sm:pt-20 lg:pb-[calc(56*var(--dpx))] lg:pt-[calc(120*var(--dpx))]">
                <div className="w-full px-6 py-5 lg:w-[calc(576*var(--dpx))] lg:px-[calc(24*var(--dpx))] lg:py-[calc(20*var(--dpx))]">
                  <h1 className="mt-3 font-sans text-balance text-[32px] font-black leading-[38.4px] tracking-[0.02em] text-white lg:text-[calc(52*var(--dpx))] lg:leading-[calc(62.4*var(--dpx))]">
                    Resources &amp; Insights
                  </h1>
                  <p className="mt-4 font-sans text-[16px] font-normal leading-[24px] tracking-[0em] text-white lg:text-[calc(16*var(--dpx))] lg:leading-[calc(24*var(--dpx))]">
                    Explore curated reports, application cases and technical
                    whitepapers for industry insights.
                  </p>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-white py-6">
        <Container>
          <Breadcrumb />
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="grid gap-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="relative w-full overflow-hidden border border-zinc-200 bg-white shadow-sm" style={{ aspectRatio: "700 / 430" }}>
                <Image src={img1} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div>
                <div className="text-base font-semibold text-zinc-900 sm:text-lg">
                  Professional Service
                </div>
                <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
                  HyperStrong&apos;s energy storage systems facilitate the
                  integration of renewable energy by minimizing power
                  fluctuations and reducing impacts on the power grid.
                </p>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="text-base font-semibold text-zinc-900 sm:text-lg">
                  Complete Support
                </div>
                <div className="mt-4 h-1 w-10 bg-emerald-700" />
                <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
                  HyperStrong&apos;s energy storage systems facilitate the
                  integration of renewable energy by minimizing power
                  fluctuations and reducing impacts on the power grid.
                </p>
              </div>
              <div className="relative w-full overflow-hidden border border-zinc-200 bg-white shadow-sm" style={{ aspectRatio: "700 / 430" }}>
                <Image src={img2} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
          </div>

          <div className="mt-12 border border-zinc-200 bg-white shadow-sm">
            <div className="grid gap-6 p-8 lg:grid-cols-3">
              {features.map((x) => (
                <div key={x.title} className="flex items-start gap-4">
                  <Image src={x.icon} alt="" className="h-10 w-10 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">
                      {x.title}
                    </div>
                    <div className="mt-2 text-sm leading-6 text-zinc-600">
                      {x.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 overflow-x-auto border border-zinc-200 bg-white shadow-sm">
            <table className="min-w-[720px] w-full border-collapse text-sm">
              <thead>
                <tr className="bg-emerald-700 text-white">
                  <th className="px-5 py-3 text-left font-semibold">File Name</th>
                  <th className="px-5 py-3 text-left font-semibold">Time</th>
                  <th className="px-5 py-3 text-left font-semibold">File Size</th>
                  <th className="px-5 py-3 text-right font-semibold"> </th>
                </tr>
              </thead>
              <tbody>
                {downloads.map((row, i) => (
                  <tr key={`${row.fileName}-${i}`} className="border-t border-zinc-200">
                    <td className="px-5 py-3 text-zinc-700">{row.fileName}</td>
                    <td className="px-5 py-3 text-zinc-700">{row.time}</td>
                    <td className="px-5 py-3 text-zinc-700">{row.size}</td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        Download
                        <span className="ml-1">↓</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14 text-center">
            <div className="text-2xl font-semibold tracking-tight text-zinc-900">
              FAQ
            </div>
            <div className="mx-auto mt-4 h-1 w-10 bg-emerald-700" />
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((x, i) => (
              <details key={`${x.q}-${i}`} className="border border-zinc-200 bg-white shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4">
                  <span className="text-sm font-semibold text-zinc-900">
                    {x.q}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="shrink-0 text-emerald-700"
                  >
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <div className="border-t border-zinc-200 px-5 py-4 text-sm leading-7 text-zinc-600">
                  {x.a}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
