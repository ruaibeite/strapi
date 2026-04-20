import Link from "next/link";
import Image from "next/image";

import bg from "@/assets/about/bg.png";
import bg2 from "@/assets/about/bg2.png";
import icon1 from "@/assets/about/1.png";
import icon2 from "@/assets/about/2.png";
import icon3 from "@/assets/about/3.png";
import icon4 from "@/assets/about/4.png";
import icon5 from "@/assets/about/5.png";
import icon6 from "@/assets/about/6.png";
import icon7 from "@/assets/about/7.png";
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
      <span>About</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="relative -mt-16 w-full">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1536 / 500" }}>
          <Image src={bg2} alt="" fill priority className="object-cover" />
          <div className="absolute inset-0">
            <Container>
              <div className="flex h-full items-start pb-10 pt-16 sm:pb-14 sm:pt-20 lg:pb-[calc(56*var(--dpx))] lg:pt-[calc(120*var(--dpx))]">
                <div className="w-full px-6 py-5 lg:w-[calc(576*var(--dpx))] lg:px-[calc(24*var(--dpx))] lg:py-[calc(20*var(--dpx))]">
                  <h1 className="mt-3 font-sans text-balance text-[32px] font-black leading-[38.4px] tracking-[0.02em] text-white lg:text-[calc(52*var(--dpx))] lg:leading-[calc(62.4*var(--dpx))]">
                    Engineering the Storage Revolution
                  </h1>
                  <p className="mt-4 font-sans text-[16px] font-normal leading-[24px] tracking-[0em] text-white lg:text-[calc(16*var(--dpx))] lg:leading-[calc(24*var(--dpx))]">
                    Helz Energy is a premier B2B manufacturer dedicated to
                    solving the world&apos;s industrial energy challenges
                    through advanced lithium technology.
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

      <section className="bg-white pb-12 pt-6 sm:pb-16 sm:pt-8 lg:pb-[calc(64*var(--dpx))] lg:pt-[calc(4*var(--dpx))]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="font-sans text-[32px] font-bold leading-[44.8px] tracking-[0.02em] text-zinc-900 lg:text-[calc(45*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
                Who We Are
              </div>
              <div className="mt-4 h-1 w-10 bg-emerald-700" />
              <div className="mt-6 space-y-5 font-sans text-[18px] font-normal leading-[27px] tracking-[0em] text-zinc-600 lg:text-[calc(18*var(--dpx))] lg:leading-[calc(27*var(--dpx))]">
                <p>
                  Founded in 2018, Helz Energy has rapidly grown into a global
                  leader in the Commercial &amp; Industrial (C&amp;I) energy
                  storage sector. We focus exclusively on B2B partnerships,
                  supplying EPCs, developers, and distributors with high-grade,
                  pre-integrated storage systems.
                </p>
                <p>
                  Headquartered in Singapore with manufacturing hubs in Southeast
                  Asia, we combine precision engineering with supply chain
                  efficiency to deliver Tier-1 technology at competitive price
                  points.
                </p>
              </div>
            </div>

            <div className="w-full lg:flex lg:justify-end">
              <div
                className="relative w-full overflow-hidden border border-zinc-200 bg-white shadow-sm lg:w-[calc(650*var(--dpx))]"
                style={{ aspectRatio: "650 / 409" }}
              >
                <Image src={bg} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:mt-[calc(80*var(--dpx))] lg:grid-cols-[repeat(4,auto)] lg:justify-center lg:gap-x-[calc(140*var(--dpx))] lg:gap-y-[calc(24*var(--dpx))]">
            {[
              { icon: icon1, value: "2.4+", label: "GWH DELIVERED" },
              { icon: icon2, value: "18", label: "COUNTRIES" },
              { icon: icon3, value: "120+", label: "R&D ENGINEERS" },
              { icon: icon4, value: "45", label: "PATENTS" },
            ].map((x) => (
              <div key={x.label} className="flex w-fit flex-col items-center text-center">
                <Image
                  src={x.icon}
                  alt=""
                  className="h-[90px] w-[90px] lg:h-[calc(115*var(--dpx))] lg:w-[calc(115*var(--dpx))]"
                />
                <div className="mt-3 font-sans text-[32px] font-black leading-[27px] tracking-[0.03em] text-[#000000] lg:text-[calc(45*var(--dpx))]">
                  {x.value}
                </div>
                <div className="mt-2 whitespace-nowrap font-sans text-[16px] font-normal leading-[27px] tracking-[0em] text-[#333333] lg:text-[calc(18*var(--dpx))] lg:leading-[calc(27*var(--dpx))]">
                  {x.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 overflow-hidden bg-white shadow-[6px_10px_20px_0px_#817F7F33] sm:mt-20 lg:mt-[calc(96*var(--dpx))] lg:h-[calc(321*var(--dpx))] lg:w-[calc(1297*var(--dpx))] lg:shadow-[calc(6*var(--dpx))_calc(10*var(--dpx))_calc(20*var(--dpx))_0px_#817F7F33]">
            <div className="grid h-full lg:grid-cols-3">
              {[
                {
                  icon: icon5,
                  title: "Partner First",
                  desc: "We don’t compete with our installers. Our business model is 100% channel-focused, protecting your margins.",
                },
                {
                  icon: icon6,
                  title: "Vertical Integration",
                  desc: "From cell chemistry to EMS coding, we control the entire quality stack to ensure system reliability.",
                },
                {
                  icon: icon7,
                  title: "Manufacturing Scale",
                  desc: "Automated production lines capable of 5GWh annual output, ensuring short lead times.",
                },
              ].map((x, idx) => (
                <div
                  key={x.title}
                  className="relative flex h-full items-center justify-center p-8 lg:p-[calc(44*var(--dpx))]"
                >
                  {idx === 0 ? null : (
                    <div className="absolute left-0 hidden w-px bg-[#E5E5E5] lg:block lg:bottom-[calc(26*var(--dpx))] lg:top-[calc(26*var(--dpx))]" />
                  )}
                  <div className="flex items-start gap-4 lg:gap-[calc(16*var(--dpx))]">
                    <Image src={x.icon} alt="" className="-mt-1 h-[80px] w-[80px] shrink-0 lg:-mt-[calc(8*var(--dpx))] lg:h-[calc(80*var(--dpx))] lg:w-[calc(80*var(--dpx))]" />
                    <div className="text-left">
                      <div className="font-sans text-[20px] font-bold leading-[30px] tracking-[0.02em] text-[#000000] lg:text-[calc(24*var(--dpx))] lg:leading-[calc(36*var(--dpx))]">
                        {x.title}
                      </div>
                      <div className="mt-2 font-sans text-[14px] font-normal leading-[21px] tracking-[0em] text-[#333333] lg:text-[calc(16*var(--dpx))] lg:leading-[calc(24*var(--dpx))]">
                        {x.desc}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-zinc-50 pb-12 pt-16 sm:pb-16 sm:pt-20 lg:pb-[calc(64*var(--dpx))] lg:pt-[calc(96*var(--dpx))]">
        <Container>
          <div className="text-center">
            <div className="font-sans text-balance text-[32px] font-bold leading-[44.8px] tracking-[0.02em] text-[#000000] lg:text-[calc(45*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
              How We Work With EPC Partners
            </div>
            <div className="mx-auto mt-4 h-1 w-10 bg-emerald-700" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-[calc(48*var(--dpx))] lg:gap-[calc(24*var(--dpx))]">
            {[
              {
                idx: "01",
                title: "Design & Sizing",
                desc: "We assist with single-line diagrams (SLD) and capacity simulation to win the bid.",
              },
              {
                idx: "02",
                title: "Logistics & Commissioning",
                desc: "DDP shipping options and on-site commissioning engineers available globally.",
              },
              {
                idx: "03",
                title: "O&M Support",
                desc: "Cloud-based monitoring platform and spare parts guarantee for 20 years.",
              },
            ].map((x) => (
              <div key={x.idx} className="border border-zinc-200 bg-white p-7 text-left shadow-sm lg:p-[calc(28*var(--dpx))]">
                <div className="font-sans text-[48px] font-black leading-[48px] tracking-[0.02em] text-[#02774B] lg:text-[calc(64*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
                  {x.idx}
                </div>
                <div className="mt-4 font-sans text-[18px] font-black leading-[27px] tracking-[0.02em] text-[#000000] lg:mt-[calc(16*var(--dpx))] lg:text-[calc(24*var(--dpx))] lg:leading-[calc(36*var(--dpx))]">
                  {x.title}
                </div>
                <div className="mt-2 font-sans text-[14px] font-normal leading-[21px] tracking-[0.02em] text-[#000000] lg:mt-[calc(8*var(--dpx))] lg:text-[calc(16*var(--dpx))] lg:leading-[calc(24*var(--dpx))]">
                  {x.desc}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
