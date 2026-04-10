"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import banner from "@/assets/contact/bg.png";
import rightCardBg from "@/assets/contact/bg1.png";
import homeIcon from "@/assets/contact/home.png";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-screen-2xl px-5">{children}</div>;
}

export default function ContactPage() {
  const steps = useMemo(
    () => [
      { key: "scope", label: "PROJECT SCOPE" },
      { key: "specs", label: "SYSTEM SPECS" },
      { key: "details", label: "YOUR DETAILS" },
    ],
    [],
  );
  const [activeStep, setActiveStep] = useState(0);
  const [projectType, setProjectType] = useState("");
  const [timeline, setTimeline] = useState("");
  const [specs, setSpecs] = useState({
    powerKw: "",
    voltage: "",
    grid: "",
    notes: "",
  });
  const [details, setDetails] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <section className="relative -mt-16 h-[284px] overflow-hidden pt-16 sm:h-[324px]">
        <Image
          src={banner}
          alt="Contact"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <Container>
          <div className="relative flex h-[220px] flex-col justify-center py-10 sm:h-[260px]">
            <div className="text-4xl font-semibold tracking-tight text-emerald-700">
              Start Your Project
            </div>
            <div className="mt-2 max-w-2xl text-sm text-zinc-600">
              Tell us about your requirements to get a custom engineering quote.
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-zinc-200/70 bg-white py-3">
        <Container>
          <div className="flex items-center gap-2 text-sm text-zinc-600 h-[calc(31*var(--dpx))] w-[calc(134*var(--dpx))] opacity-100">
            <span className="inline-flex items-center justify-center">
              <Image
                src={homeIcon}
                alt="Home"
                width={30}
                height={30}
                className="opacity-100"
              />
            </span>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-900">Contact</span>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[calc(818*var(--dpx))_calc(456*var(--dpx))] lg:gap-[calc(50*var(--dpx))] lg:items-start">
            <div className="grid gap-8 lg:gap-[calc(32*var(--dpx))]">
              <div className="grid grid-cols-3 gap-2">
                {steps.map((s, idx) => {
                  const isActive = idx === activeStep;
                  const isDone = idx < activeStep;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={[
                        "flex flex-col items-center gap-3 text-center opacity-100",
                        idx === 0
                          ? "w-[calc(155*var(--dpx))] h-[calc(114*var(--dpx))]"
                          : "",
                        idx === 1
                          ? "w-[calc(136*var(--dpx))] h-[calc(114*var(--dpx))] "
                          : "",
                        idx === 2
                          ? "w-[calc(128*var(--dpx))] h-[calc(114*var(--dpx))] "
                          : "",
                      ].join(" ")}
                    >
                      <div
                        className={[
                          "flex h-[calc(77*var(--dpx))] w-[calc(77*var(--dpx))] items-center justify-center rounded-full border font-sans text-lg font-black leading-none tracking-[0.02em] transition-colors lg:text-[calc(52*var(--dpx))] lg:leading-[calc(62.4*var(--dpx))]",
                          isDone || isActive
                            ? "border-emerald-700 bg-emerald-700 text-white"
                            : "border-emerald-700/40 bg-white text-emerald-800",
                        ].join(" ")}
                      >
                        {idx + 1}
                      </div>
                      <div className="text-xs font-semibold tracking-wide text-zinc-700">
                        {s.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="relative overflow-hidden bg-white px-6 pb-6 pt-[calc(90*var(--dpx))] shadow-[6px_10px_20px_0px_#817F7F33] sm:px-10 sm:pb-10 sm:pt-[calc(90*var(--dpx))] lg:h-[calc(700*var(--dpx))] lg:w-[calc(818*var(--dpx))] opacity-100">
                <div className="absolute inset-x-0 top-0 grid h-[15px] grid-cols-3 gap-[4px]">
                  {steps.map((s, idx) => (
                    <div
                      key={s.key}
                      className={idx <= activeStep ? "bg-[#02774B]" : "bg-zinc-200"}
                    />
                  ))}
                </div>
                  {activeStep === 0 && (
                    <div>
                      <div className="flex flex-col items-center text-center">
                        <div className="font-sans text-[45px] font-bold leading-[63px] tracking-[0.02em] text-zinc-950 lg:text-[calc(45*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
                          Project Background
                        </div>
                        <div className="mt-3 h-1 w-10 rounded-full bg-[#02774B]" />
                      </div>

                      <div className="mx-auto mt-10 max-w-lg">
                        <div className="text-sm font-semibold text-zinc-900">
                          Project Background
                        </div>
                        <div className="mt-3">
                          <select
                            value={projectType}
                            onChange={(e) => setProjectType(e.target.value)}
                            className="h-11 w-full rounded-md border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          >
                            <option value="">Select type...</option>
                            <option value="bess">BESS</option>
                            <option value="pv">PV + Storage</option>
                            <option value="microgrid">Microgrid</option>
                            <option value="ems">EMS / SCADA</option>
                          </select>
                        </div>

                        <div className="mt-10 text-center">
                          <div className="text-sm font-semibold tracking-wide text-zinc-900">
                            ESTIMATED TIMELINE
                          </div>
                          <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            {[
                              "Immediate",
                              "1-3 Months",
                              "3-6 Months",
                              "6+ Months",
                            ].map((x) => {
                              const active = timeline === x;
                              return (
                                <button
                                  key={x}
                                  type="button"
                                  onClick={() => setTimeline(x)}
                                  className={[
                                    "h-11 rounded-md border px-4 text-sm font-medium transition-colors",
                                    active
                                      ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                                      : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50",
                                  ].join(" ")}
                                >
                                  {x}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="mt-12 flex items-center justify-end gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveStep(1)}
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800"
                        >
                          Next Step
                          <span className="text-lg leading-none">›</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {activeStep === 1 && (
                    <div>
                      <div className="flex flex-col items-center text-center">
                        <div className="font-sans text-[45px] font-bold leading-[63px] tracking-[0.02em] text-zinc-950 lg:text-[calc(45*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
                          System Specs
                        </div>
                        <div className="mt-3 h-1 w-10 rounded-full bg-[#02774B]" />
                      </div>

                      <div className="mx-auto mt-10 max-w-lg space-y-4">
                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            Power (kW)
                          </div>
                          <input
                            value={specs.powerKw}
                            onChange={(e) =>
                              setSpecs((v) => ({ ...v, powerKw: e.target.value }))
                            }
                            placeholder="e.g. 500"
                            className="mt-3 h-11 w-full rounded-md border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            Voltage
                          </div>
                          <input
                            value={specs.voltage}
                            onChange={(e) =>
                              setSpecs((v) => ({ ...v, voltage: e.target.value }))
                            }
                            placeholder="e.g. 400V / 10kV / 35kV"
                            className="mt-3 h-11 w-full rounded-md border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            Grid Connection
                          </div>
                          <input
                            value={specs.grid}
                            onChange={(e) =>
                              setSpecs((v) => ({ ...v, grid: e.target.value }))
                            }
                            placeholder="e.g. On-grid / Off-grid / Hybrid"
                            className="mt-3 h-11 w-full rounded-md border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            Notes
                          </div>
                          <textarea
                            value={specs.notes}
                            onChange={(e) =>
                              setSpecs((v) => ({ ...v, notes: e.target.value }))
                            }
                            rows={4}
                            placeholder="Any constraints, site conditions, or compliance requirements..."
                            className="mt-3 w-full rounded-md border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          />
                        </div>
                      </div>

                      <div className="mt-12 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveStep(0)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-zinc-950"
                        >
                          <span className="text-lg leading-none">‹</span>
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveStep(2)}
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800"
                        >
                          Next Step
                          <span className="text-lg leading-none">›</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div>
                      <div className="flex flex-col items-center text-center">
                        <div className="font-sans text-[45px] font-bold leading-[63px] tracking-[0.02em] text-zinc-950 lg:text-[calc(45*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
                          Your Details
                        </div>
                        <div className="mt-3 h-1 w-10 rounded-full bg-[#02774B]" />
                      </div>

                      <div className="mx-auto mt-10 max-w-lg space-y-4">
                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            Name
                          </div>
                          <input
                            value={details.name}
                            onChange={(e) =>
                              setDetails((v) => ({ ...v, name: e.target.value }))
                            }
                            className="mt-3 h-11 w-full rounded-md border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            Email
                          </div>
                          <input
                            value={details.email}
                            onChange={(e) =>
                              setDetails((v) => ({ ...v, email: e.target.value }))
                            }
                            type="email"
                            className="mt-3 h-11 w-full rounded-md border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            Company
                          </div>
                          <input
                            value={details.company}
                            onChange={(e) =>
                              setDetails((v) => ({
                                ...v,
                                company: e.target.value,
                              }))
                            }
                            className="mt-3 h-11 w-full rounded-md border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-zinc-900">
                            Message
                          </div>
                          <textarea
                            value={details.message}
                            onChange={(e) =>
                              setDetails((v) => ({
                                ...v,
                                message: e.target.value,
                              }))
                            }
                            rows={4}
                            className="mt-3 w-full rounded-md border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600"
                          />
                        </div>
                      </div>

                      <div className="mt-12 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveStep(1)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-zinc-950"
                        >
                          <span className="text-lg leading-none">‹</span>
                          Back
                        </button>
                        <a
                          href="mailto:sales@helzenergy.com"
                          className="inline-flex h-11 items-center justify-center rounded-md bg-emerald-700 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800"
                        >
                          Submit
                        </a>
                      </div>
                    </div>
                  )}
                </div>
          </div>

            <div className="relative overflow-hidden bg-white shadow-[6px_10px_20px_0px_#817F7F33] lg:mt-[calc(146*var(--dpx))] lg:h-[calc(702*var(--dpx))] lg:w-[calc(456*var(--dpx))]">
              <div className="absolute inset-0 z-0 opacity-[0.15]">
                <Image
                  src={rightCardBg}
                  alt=""
                  fill
                  className="object-contain object-right-bottom "
                  sizes="(min-width: 1024px) 456px, 100vw"
                />
              </div>
              <div className="relative z-10 p-6 sm:p-8">
                <div className="text-3xl font-semibold tracking-tight text-zinc-950">
                  Contact Us
                </div>
                <div className="mt-3 h-1 w-10 rounded-full bg-[#02774B]" />
                <div className="mt-6 text-sm leading-6 text-zinc-600">
                  If you have any feedback or suggestions, please contact us:
                </div>

                <div className="mt-6 space-y-5 text-sm text-zinc-800">
                  <div className="flex gap-3">
                    <span className="mt-0.5 text-emerald-700">
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M12 13.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </span>
                    <div className="leading-6">
                      <span className="font-semibold text-emerald-700">
                        address：
                      </span>{" "}
                      A1-1501, JZT International Centre, Huangpu District,
                      510000, China
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <span className="mt-0.5 text-emerald-700">
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-11Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M6 7l6 5 6-5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div className="leading-6">
                      <span className="font-semibold text-emerald-700">
                        email：
                      </span>{" "}
                      <a
                        className="hover:text-zinc-950"
                        href="mailto:sales@helzenergy.com"
                      >
                        sales@helzenergy.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <span className="mt-0.5 text-emerald-700">
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M8.5 11.5c1.5 3 4 5.5 7 7l2.2-2.2a1.8 1.8 0 0 1 1.8-.5l2.2.7c.8.3 1.3 1.1 1.2 1.9-.4 2.6-2.6 4.6-5.2 4.6C10 23 1 14 1 3.8 1 1.2 3 0 5.6.6c.8.2 1.3 1 1.2 1.9l-.7 2.2c-.2.7 0 1.4.5 1.8L8.5 11.5Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div className="leading-6">
                      <span className="font-semibold text-emerald-700">
                        phone：
                      </span>{" "}
                      <a
                        className="hover:text-zinc-950"
                        href="tel:+8619120673683"
                      >
                        (86) 191-2067-3683
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
