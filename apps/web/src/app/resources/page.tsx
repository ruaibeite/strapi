import Link from "next/link";
import Image from "next/image";

import hero from "@/assets/support/bg3.png";
import thumb1 from "@/assets/support/bg2.png";
import thumb2 from "@/assets/support/bg.png";
import homeIcon from "@/assets/contact/home.png";
import dayuIcon from "@/assets/contact/dayu.png";

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full px-5 lg:w-[calc(1300*var(--dpx))] lg:px-0">
      {children}
    </div>
  );
}

export default function ResourcesPage() {
  const featured = [
    {
      type: "CASE STUDY",
      date: "OCT 2023",
      title: "Chilean Copper Mine Microgrid",
      desc: "How HeliZ charge reduced diesel consumption by 40% in the Atacama desert.",
      image: thumb1,
    },
    {
      type: "CASE STUDY",
      date: "JUL 2023",
      title: "Textile Factory Backup Power",
      desc: "Ensuring 24/7 uptime for a high-volume manufacturing plant in Vietnam.",
      image: thumb1,
    },
    {
      type: "CASE STUDY",
      date: "MAY 2023",
      title: "Island Resort Electrification",
      desc: "100% renewable energy transition for a luxury resort in Maldives.",
      image: thumb1,
    },
    {
      type: "CASE STUDY",
      date: "OCT 2023",
      title: "Chilean Copper Mine Microgrid",
      desc: "How HeliZ charge reduced diesel consumption by 40% in the Atacama desert.",
      image: thumb1,
    },
    {
      type: "CASE STUDY",
      date: "JUL 2023",
      title: "Textile Factory Backup Power",
      desc: "Ensuring 24/7 uptime for a high-volume manufacturing plant in Vietnam.",
      image: thumb1,
    },
    {
      type: "CASE STUDY",
      date: "MAY 2023",
      title: "Island Resort Electrification",
      desc: "100% renewable energy transition for a luxury resort in Maldives.",
      image: thumb1,
    },
  ];

  const knowledge = [
    {
      type: "BLOG",
      date: "Sep 2023",
      title: "The Future of C&I Arbitrage",
      desc: "Analyzing the role of energy storage in market-based grid services.",
      image: thumb2,
    },
    {
      type: "WHITEPAPER",
      date: "Aug 2023",
      title: "Safety Standards in LiFePO4",
      desc: "A deep dive into thermal runaway protection in C&I storage systems.",
      image: thumb2,
    },
    {
      type: "WHITEPAPER",
      date: "Aug 2023",
      title: "Safety Standards in LiFePO4",
      desc: "A deep dive into thermal runaway protection in C&I storage systems.",
      image: thumb2,
    },
    {
      type: "BLOG",
      date: "Sep 2023",
      title: "The Future of C&I Arbitrage",
      desc: "Analyzing the role of energy storage in market-based grid services.",
      image: thumb2,
    },
    {
      type: "WHITEPAPER",
      date: "Aug 2023",
      title: "Safety Standards in LiFePO4",
      desc: "A deep dive into thermal runaway protection in C&I storage systems.",
      image: thumb2,
    },
    {
      type: "WHITEPAPER",
      date: "Aug 2023",
      title: "Safety Standards in LiFePO4",
      desc: "A deep dive into thermal runaway protection in C&I storage systems.",
      image: thumb2,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="relative -mt-16 w-full">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1536 / 500" }}>
          <Image src={hero} alt="" fill priority className="object-cover" />
          <div className="absolute inset-0">
            <Container>
              <div className="flex h-full items-center py-10 sm:py-14">
                <div className="max-w-xl bg-zinc-900 px-6 py-5 shadow-sm">
                  <div className="text-sm font-semibold text-white">
                    Resources &amp; Insights
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-white py-6">
        <Container>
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
            <span>Resources</span>
          </div>
        </Container>
      </section>

      <section className="bg-white py-10 sm:py-14">
        <Container>
          <div>
            <div className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
              Featured Case Studies
            </div>
            <div className="mt-4 h-1 w-10 bg-emerald-700" />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((x, i) => (
              <div key={`${x.title}-${i}`} className="border border-zinc-200 bg-white shadow-sm">
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: "640 / 380" }}>
                  <Image src={x.image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-zinc-600">
                    {x.type} - {x.date}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-zinc-900">
                    {x.title}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-zinc-600">
                    {x.desc}
                  </div>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    Read Story →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              href="/contact"
              className="inline-flex h-9 items-center justify-center bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Learn More →
            </Link>
          </div>

          <div className="mt-14">
            <div className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
              Knowledge Hub
            </div>
            <div className="mt-4 h-1 w-10 bg-emerald-700" />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {knowledge.map((x, i) => (
              <div key={`${x.title}-${i}`} className="border border-zinc-200 bg-white shadow-sm">
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: "640 / 380" }}>
                  <Image src={x.image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-zinc-600">
                    {x.type}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-zinc-900">
                    {x.title}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-zinc-600">
                    {x.desc}
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-4">
                    <div className="text-xs font-medium text-zinc-500">
                      {x.date}
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      Read Story →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              href="/contact"
              className="inline-flex h-9 items-center justify-center bg-emerald-700 px-4 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Learn More →
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-zinc-50 py-12 sm:py-16">
        <Container>
          <div className="border border-zinc-200 bg-white shadow-sm">
            <div className="grid gap-8 p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div className="text-balance text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                Planning a Commercial Energy Storage Project?
              </div>
              <div className="flex flex-col gap-4">
                <div className="text-sm leading-7 text-zinc-600">
                  Discuss your project requirements with our engineering team and
                  explore how our energy storage systems can support your next
                  EPC deployment.
                </div>
                <div>
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center justify-center bg-emerald-700 px-5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Start a Project Discussion →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
