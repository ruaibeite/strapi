"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import banner from "@/assets/contact/bg.png";
import rightCardBg from "@/assets/contact/bg1.png";
import checkIcon from "@/assets/contact/dh.png";
import homeIcon from "@/assets/contact/home.png";
import dayuIcon from "@/assets/contact/dayu.png";
import addressIcon from "@/assets/contact/address.png";
import emailIcon from "@/assets/contact/email.png";
import phoneIcon from "@/assets/contact/phone.png";

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full px-5 lg:w-[calc(1300*var(--dpx))] lg:px-0">
      {children}
    </div>
  );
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  async function submitInquiry() {
    setSubmitError("");
    setSubmitSuccess(false);

    const fullName = details.name.trim();
    const businessEmail = details.email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail);

    if (!fullName || !businessEmail) {
      setSubmitError("Please fill in your name and email.");
      return;
    }
    if (!emailValid) {
      setSubmitError("Please enter a valid business email.");
      return;
    }

    setIsSubmitting(true);
    const res = await fetch("/api/contact-inquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          projectType: projectType || null,
          timeline: timeline || null,
          requiredCapacity: specs.powerKw || null,
          gridConnectionVoltage: specs.voltage || null,
          additionalNotes: specs.notes || null,
          fullName,
          businessEmail,
          companyName: details.company || null,
        },
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      if (text.includes("businessEmail must be a valid email")) {
        setSubmitError("Please enter a valid business email.");
      } else {
        setSubmitError("Submit failed. Please check your input and try again.");
      }
      setIsSubmitting(false);
      return;
    }

    setSubmitSuccess(true);
    setProjectType("");
    setTimeline("");
    setSpecs({ powerKw: "", voltage: "", grid: "", notes: "" });
    setDetails({ name: "", email: "", company: "", message: "" });
    setActiveStep(0);
    setIsSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="relative -mt-16 w-full">
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: "1536 / 500" }}
        >
          <Image
            src={banner}
            alt="Contact"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0">
            <Container>
              <div className="flex h-full flex-col justify-center py-10 sm:py-14">
                <div className="text-4xl font-semibold tracking-tight text-emerald-700">
                  Start Your Project
                </div>
                <div className="mt-2 max-w-2xl text-sm text-zinc-600">
                  Tell us about your requirements to get a custom engineering quote.
                </div>
              </div>
            </Container>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-white py-6">
        <Container>
          <div className="flex items-center gap-2 font-sans text-[20px] font-normal leading-[30px] tracking-[0.03em] text-[#898989] lg:gap-[calc(8*var(--dpx))] lg:text-[calc(20*var(--dpx))] lg:leading-[calc(30*var(--dpx))]">
            <span className="inline-flex items-center justify-center">
              <Image
                src={homeIcon}
                alt="Home"
                width={30}
                height={30}
                className="h-[30px] w-[30px] opacity-100 lg:h-[calc(30*var(--dpx))] lg:w-[calc(30*var(--dpx))]"
                sizes="30px"
              />
            </span>
            <Image
              src={dayuIcon}
              alt=""
              width={20}
              height={20}
              className="h-[20px] w-[20px] opacity-100 lg:h-[calc(20*var(--dpx))] lg:w-[calc(20*var(--dpx))]"
              sizes="20px"
            />
            <span>Contact</span>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[calc(794*var(--dpx))_calc(456*var(--dpx))] lg:gap-[calc(50*var(--dpx))] lg:items-start lg:justify-center">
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

              <div className="relative overflow-hidden bg-white px-6 pb-6 pt-[calc(90*var(--dpx))] shadow-[6px_10px_20px_0px_#817F7F33] hover:[&_.contact-field]:border-[#02774B] sm:px-10 sm:pb-10 sm:pt-[calc(90*var(--dpx))] lg:h-[calc(700*var(--dpx))] lg:w-[calc(818*var(--dpx))] opacity-100">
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

                      <div className="mx-auto mt-4 w-full max-w-lg lg:w-[calc(471*var(--dpx))] lg:max-w-none">
                        <div className="font-sans text-[24px] font-bold leading-[36px] tracking-[0.02em] text-center text-zinc-900 lg:text-[calc(24*var(--dpx))] lg:leading-[calc(36*var(--dpx))]">
                          Project Background
                        </div>
                        <div className="mt-3">
                          <select
                            value={projectType}
                            onChange={(e) => setProjectType(e.target.value)}
                            className="contact-field block h-12 w-full appearance-none rounded-md border border-[#E3E3E3] bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600 lg:mx-auto lg:h-[calc(51*var(--dpx))] lg:w-[calc(466*var(--dpx))]"
                          >
                            <option value="">Select type...</option>
                            <option value="commercial-building">
                              Commercial Building
                            </option>
                            <option value="industrial-factory">Industrial Factory</option>
                            <option value="utility-grid-support">
                              Utility Grid Support
                            </option>
                            <option value="microgrid-off-grid">Microgrid / Off-grid</option>
                            <option value="ev-charging-station">
                              EV Charging Station
                            </option>
                          </select>
                        </div>

                        <div className="mt-10 w-full  text-center lg:mx-auto lg:min-h-[calc(119*var(--dpx))] lg:w-[calc(471*var(--dpx))]">
                          <div className="font-sans text-[24px] font-bold leading-[36px] tracking-[0.02em] text-center text-zinc-900 lg:text-[calc(24*var(--dpx))] lg:leading-[calc(36*var(--dpx))]">
                            ESTIMATED TIMELINE
                          </div>
                          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:justify-center lg:gap-[calc(15*var(--dpx))]">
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
                                    "h-12 w-full rounded-md border px-4 text-sm font-medium transition-colors lg:h-[calc(51*var(--dpx))] lg:w-[calc(228*var(--dpx))] lg:px-[calc(16*var(--dpx))] lg:text-[calc(14*var(--dpx))]",
                                    active
                                      ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                                      : "contact-field border-[#E3E3E3] bg-white text-zinc-600 hover:bg-zinc-50",
                                  ].join(" ")}
                                >
                                  {x}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="mt-12 flex items-center justify-end gap-4 lg:mx-auto lg:w-[calc(471*var(--dpx))]">
                        <button
                          type="button"
                          onClick={() => setActiveStep(1)}
                          className="inline-flex h-9 min-w-[7.5rem] items-center justify-center gap-2 rounded-md bg-emerald-700 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800 lg:h-[calc(35*var(--dpx))] lg:min-w-[calc(119*var(--dpx))] lg:gap-[calc(8*var(--dpx))] lg:px-[calc(24*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                        >
                          Next Step
                          <span className="text-lg leading-none lg:text-[calc(18*var(--dpx))]">
                            ›
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  {activeStep === 1 && (
                    <div>
                      <div className="flex flex-col items-center text-center">
                        <div className="font-sans text-[45px] font-bold leading-[63px] tracking-[0.02em] text-zinc-950 lg:text-[calc(45*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
                          System Requirements
                        </div>
                        <div className="mt-3 h-1 w-10 rounded-full bg-[#02774B]" />
                      </div>

                      <div className="mx-auto mt-10 w-full max-w-lg space-y-6 lg:w-[calc(466*var(--dpx))] lg:max-w-none lg:space-y-[calc(24*var(--dpx))]">
                        <div className="text-center">
                          <div className="text-xs font-semibold tracking-wide text-zinc-900 lg:text-[calc(12*var(--dpx))] lg:tracking-[calc(0.06em)]">
                            REQUIRED CAPACITY (KWH/MWH)
                          </div>
                          <input
                            value={specs.powerKw}
                            onChange={(e) =>
                              setSpecs((v) => ({ ...v, powerKw: e.target.value }))
                            }
                            placeholder="500kwh"
                            className="contact-field mt-3 h-12 w-full border border-[#E3E3E3] bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600 lg:mt-[calc(12*var(--dpx))] lg:h-[calc(51*var(--dpx))] lg:px-[calc(16*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                          />
                        </div>

                        <div className="text-center">
                          <div className="text-xs font-semibold tracking-wide text-zinc-900 lg:text-[calc(12*var(--dpx))] lg:tracking-[calc(0.06em)]">
                            GRID CONNECTION VOLTAGE
                          </div>
                          <select
                            value={specs.voltage}
                            onChange={(e) =>
                              setSpecs((v) => ({ ...v, voltage: e.target.value }))
                            }
                            className="contact-field mt-3 block h-12 w-full appearance-none border border-[#E3E3E3] bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600 lg:mt-[calc(12*var(--dpx))] lg:h-[calc(51*var(--dpx))] lg:px-[calc(16*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                          >
                            <option value="">Select voltage...</option>
                            <option value="400V">400V</option>
                            <option value="10kV">10kV</option>
                            <option value="35kV">35kV</option>
                          </select>
                        </div>

                        <div className="text-center">
                          <div className="text-xs font-semibold tracking-wide text-zinc-900 lg:text-[calc(12*var(--dpx))] lg:tracking-[calc(0.06em)]">
                            ADDITIONAL NOTES
                          </div>
                          <textarea
                            value={specs.notes}
                            onChange={(e) =>
                              setSpecs((v) => ({ ...v, notes: e.target.value }))
                            }
                            rows={4}
                            placeholder="Specific load requirements, site constraints, etc."
                            className="contact-field mt-3 w-full border border-[#E3E3E3] bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600 lg:mt-[calc(12*var(--dpx))] lg:px-[calc(16*var(--dpx))] lg:py-[calc(12*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                          />
                        </div>
                      </div>

                      <div className="mx-auto mt-12 flex w-full max-w-lg items-center justify-between gap-4 lg:w-[calc(466*var(--dpx))] lg:max-w-none">
                        <button
                          type="button"
                          onClick={() => setActiveStep(0)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 lg:gap-[calc(8*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                        >
                          <span className="text-lg leading-none lg:text-[calc(18*var(--dpx))]">
                            ‹
                          </span>
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveStep(2)}
                          className="inline-flex h-9 min-w-[7.5rem] items-center justify-center gap-2 rounded-md bg-emerald-700 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800 lg:h-[calc(35*var(--dpx))] lg:min-w-[calc(119*var(--dpx))] lg:gap-[calc(8*var(--dpx))] lg:px-[calc(24*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                        >
                          Next Step
                          <span className="text-lg leading-none lg:text-[calc(18*var(--dpx))]">
                            ›
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div>
                      <div className="flex flex-col items-center text-center">
                        <div className="font-sans text-[45px] font-bold leading-[63px] tracking-[0.02em] text-zinc-950 lg:text-[calc(45*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
                          Contact Information
                        </div>
                        <div className="mt-3 h-1 w-10 rounded-full bg-[#02774B]" />
                      </div>

                      <div className="mx-auto mt-10 w-full max-w-lg space-y-6 lg:w-[calc(466*var(--dpx))] lg:max-w-none lg:space-y-[calc(24*var(--dpx))]">
                        <div className="grid gap-6 sm:grid-cols-2 lg:gap-[calc(24*var(--dpx))]">
                          <div className="text-center">
                            <div className="text-sm font-bold tracking-wide text-zinc-900 lg:text-[calc(14*var(--dpx))]">
                              FULL NAME
                            </div>
                            <input
                              value={details.name}
                              onChange={(e) =>
                                setDetails((v) => ({ ...v, name: e.target.value }))
                              }
                              className="contact-field mt-3 h-12 w-full border border-[#E3E3E3] bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600 lg:mt-[calc(12*var(--dpx))] lg:h-[calc(51*var(--dpx))] lg:px-[calc(16*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                            />
                          </div>

                          <div className="text-center">
                            <div className="text-sm font-bold tracking-wide text-zinc-900 lg:text-[calc(14*var(--dpx))]">
                              BUSINESS EMAIL
                            </div>
                            <input
                              value={details.email}
                              onChange={(e) =>
                                setDetails((v) => ({ ...v, email: e.target.value }))
                              }
                              type="email"
                              className="contact-field mt-3 h-12 w-full border border-[#E3E3E3] bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600 lg:mt-[calc(12*var(--dpx))] lg:h-[calc(51*var(--dpx))] lg:px-[calc(16*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                            />
                          </div>
                        </div>

                        <div className="text-center">
                          <div className="text-sm font-bold tracking-wide text-zinc-900 lg:text-[calc(14*var(--dpx))]">
                            COMPANY NAME
                          </div>
                          <input
                            value={details.company}
                            onChange={(e) =>
                              setDetails((v) => ({
                                ...v,
                                company: e.target.value,
                              }))
                            }
                            className="contact-field mt-3 h-12 w-full border border-[#E3E3E3] bg-white px-4 text-sm text-zinc-900 outline-none transition-colors focus:border-emerald-600 lg:mt-[calc(12*var(--dpx))] lg:h-[calc(51*var(--dpx))] lg:px-[calc(16*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                          />
                        </div>

                        <div className="bg-[#E6E6E6] px-5 py-4 text-left text-sm leading-6 text-zinc-700 lg:px-[calc(20*var(--dpx))] lg:py-[calc(16*var(--dpx))] lg:text-[calc(14*var(--dpx))] lg:leading-[calc(20*var(--dpx))]">
                          By submitting this form, you agree to Helz Energy contacting
                          you regarding your project inquiry.
                        </div>

                        {submitError ? (
                          <div className="text-sm text-zinc-700">{submitError}</div>
                        ) : null}
                        {submitSuccess ? (
                          <div className="text-sm text-zinc-700">
                            Submitted successfully.
                          </div>
                        ) : null}
                      </div>

                      <div className="mx-auto mt-12 flex w-full max-w-lg items-center justify-between gap-4 lg:w-[calc(466*var(--dpx))] lg:max-w-none">
                        <button
                          type="button"
                          onClick={() => setActiveStep(1)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-zinc-700 lg:gap-[calc(8*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                        >
                          <span className="text-lg leading-none lg:text-[calc(18*var(--dpx))]">
                            ‹
                          </span>
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={submitInquiry}
                          disabled={isSubmitting}
                          className="inline-flex h-9 items-center justify-center gap-2 bg-emerald-700 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800 disabled:opacity-60 lg:h-[calc(35*var(--dpx))] lg:gap-[calc(10*var(--dpx))] lg:px-[calc(24*var(--dpx))] lg:text-[calc(14*var(--dpx))]"
                        >
                          Submit Request
                          <Image
                            src={checkIcon}
                            alt=""
                            width={18}
                            height={18}
                            className="h-4 w-4 lg:h-[calc(18*var(--dpx))] lg:w-[calc(18*var(--dpx))]"
                          />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
          </div>

            <div className="relative overflow-hidden bg-white shadow-[6px_10px_20px_0px_#817F7F33] lg:mt-[calc(146*var(--dpx))] lg:h-[calc(702*var(--dpx))] lg:w-[calc(456*var(--dpx))]">
              <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="relative h-full w-full">
                  <Image
                    src={rightCardBg}
                    alt=""
                    fill
                    priority
                    quality={100}
                    className="object-contain object-right-bottom"
                    sizes="(min-width: 1024px) 30vw, 100vw"
                  />
                </div>
              </div>
              <div className="relative z-10 p-6 sm:p-8 lg:p-[calc(32*var(--dpx))]">
                <div className="font-sans mt-30 text-[45px] font-bold leading-[63px] tracking-[0.02em] text-zinc-950 lg:mt-[calc(30*var(--dpx))] lg:text-[calc(45*var(--dpx))] lg:leading-[calc(63*var(--dpx))]">
                  Contact Us
                </div>
                <div className="mt-4 h-2 w-8 rounded-full bg-[#02774B] lg:mt-[calc(16*var(--dpx))] lg:h-[calc(8*var(--dpx))] lg:w-[calc(32*var(--dpx))]" />
                <div className="mt-12 w-full font-sans text-[18px] font-normal leading-[24px] tracking-[0.02em] text-zinc-600 lg:mt-[calc(48*var(--dpx))] lg:text-[calc(18*var(--dpx))] lg:leading-[calc(24*var(--dpx))]">
                  If you have any feedback or suggestions, please contact us:
                </div>

                <div className="mt-22 w-full space-y-12 font-sans text-[18px] font-normal leading-[24px] tracking-[0.02em] text-zinc-800 lg:mt-[calc(22*var(--dpx))] lg:space-y-[calc(48*var(--dpx))] lg:text-[calc(18*var(--dpx))] lg:leading-[calc(24*var(--dpx))]">
                  <div className="flex items-start gap-3 lg:gap-[calc(12*var(--dpx))]">
                    <Image
                      src={addressIcon}
                      alt=""
                      width={18}
                      height={18}
                      className="mt-[3px] h-[18px] w-[18px] shrink-0 lg:mt-[calc(3*var(--dpx))] lg:h-[calc(18*var(--dpx))] lg:w-[calc(18*var(--dpx))]"
                      sizes="18px"
                    />
                    <div className="grid min-w-0 grid-cols-[auto_auto_1fr] items-baseline gap-x-2 lg:gap-x-[calc(8*var(--dpx))]">
                      <span className="whitespace-nowrap font-bold text-emerald-700">
                        address
                      </span>
                      <span className="font-bold text-emerald-700">:</span>
                      <span className="min-w-0 break-words text-zinc-800">
                        A1-1501, JZT International Centre, Huangpu District,
                        510000, China
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 lg:gap-[calc(12*var(--dpx))]">
                    <Image
                      src={emailIcon}
                      alt=""
                      width={18}
                      height={18}
                      className="mt-[3px] h-[18px] w-[18px] shrink-0 lg:mt-[calc(3*var(--dpx))] lg:h-[calc(18*var(--dpx))] lg:w-[calc(18*var(--dpx))]"
                      sizes="18px"
                    />
                    <div className="grid min-w-0 grid-cols-[auto_auto_1fr] items-baseline gap-x-2 lg:gap-x-[calc(8*var(--dpx))]">
                      <span className="whitespace-nowrap font-bold text-emerald-700">
                        email
                      </span>
                      <span className="font-bold text-emerald-700">:</span>
                      <a
                        className="min-w-0 break-words hover:text-zinc-950"
                        href="mailto:sales@helzenergy.com"
                      >
                        sales@helzenergy.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 lg:gap-[calc(12*var(--dpx))]">
                    <Image
                      src={phoneIcon}
                      alt=""
                      width={18}
                      height={18}
                      className="mt-[3px] h-[18px] w-[18px] shrink-0 lg:mt-[calc(3*var(--dpx))] lg:h-[calc(18*var(--dpx))] lg:w-[calc(18*var(--dpx))]"
                      sizes="18px"
                    />
                    <div className="grid min-w-0 grid-cols-[auto_auto_1fr] items-baseline gap-x-2 lg:gap-x-[calc(8*var(--dpx))]">
                      <span className="whitespace-nowrap font-bold text-emerald-700">
                        phone
                      </span>
                      <span className="font-bold text-emerald-700">:</span>
                      <a
                        className="min-w-0 break-words hover:text-zinc-950"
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
