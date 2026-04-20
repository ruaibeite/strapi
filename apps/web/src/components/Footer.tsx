import Image from "next/image";
import Link from "next/link";
import addressIcon from "@/assets/footer/address.png";
import emailIcon from "@/assets/footer/email.png";
import phoneIcon from "@/assets/footer/phone.png";
import inIcon from "@/assets/footer/in.png";
import facebookIcon from "@/assets/footer/Facebook.png";
import xIcon from "@/assets/footer/x.png";
import youtubeIcon from "@/assets/footer/Youtube.png";
import tiktokIcon from "@/assets/footer/tiktok.png";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-sm font-semibold text-white lg:text-[calc(16*var(--dpx))]">
        {title}
      </div>
      <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-300 lg:mt-[calc(12*var(--dpx))] lg:gap-[calc(8*var(--dpx))] lg:text-[calc(14*var(--dpx))]">
        {children}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#333333] py-10 text-zinc-100 lg:mx-auto lg:w-[calc(1536*var(--dpx))] lg:py-0">
      <div className="mx-auto w-full px-5 lg:flex lg:w-[calc(1300*var(--dpx))] lg:flex-col lg:justify-between lg:px-0 lg:pt-[calc(72*var(--dpx))] lg:pb-[calc(48*var(--dpx))]">
        <div className="flex flex-col gap-10 lg:-mt-[calc(8*var(--dpx))] lg:flex-row lg:items-start lg:gap-x-[calc(152*var(--dpx))]">
          <div className="lg:w-[calc(300*var(--dpx))]">
            <Section title="Contact us">
            <div className="flex items-start gap-2">
              <Image
                src={addressIcon}
                alt="address"
                className="mt-0.5 h-4 w-4 lg:h-[calc(16*var(--dpx))] lg:w-[calc(16*var(--dpx))]"
                sizes="16px"
              />
              <div>address：A1-1501, JZT International Centre, Huangpu District, 510000, China</div>
            </div>

            <div className="flex items-start gap-2">
              <Image
                src={emailIcon}
                alt="email"
                className="mt-0.5 h-4 w-4 lg:h-[calc(16*var(--dpx))] lg:w-[calc(16*var(--dpx))]"
                sizes="16px"
              />
              <Link href="mailto:sales@helzenergy.com" className="hover:text-white">
                email：sales@helzenergy.com
              </Link>
            </div>

            <div className="flex items-start gap-2">
              <Image
                src={phoneIcon}
                alt="phone"
                className="mt-0.5 h-4 w-4 lg:h-[calc(16*var(--dpx))] lg:w-[calc(16*var(--dpx))]"
                sizes="16px"
              />
              <Link href="tel:+8619120673683" className="hover:text-white">
               phone：(86) 191-2067-3683
              </Link>
            </div>

            <div className="mt-2 flex items-center gap-2 lg:mt-[calc(8*var(--dpx))]">
              <Link href="#" aria-label="LinkedIn">
                <Image
                  src={inIcon}
                  alt="LinkedIn"
                  className="h-6 w-6 lg:h-[calc(24*var(--dpx))] lg:w-[calc(24*var(--dpx))]"
                  sizes="24px"
                />
              </Link>
              <Link href="#" aria-label="Facebook">
                <Image
                  src={facebookIcon}
                  alt="Facebook"
                  className="h-6 w-6 lg:h-[calc(24*var(--dpx))] lg:w-[calc(24*var(--dpx))]"
                  sizes="24px"
                />
              </Link>
              <Link href="#" aria-label="X">
                <Image
                  src={xIcon}
                  alt="X"
                  className="h-6 w-6 lg:h-[calc(24*var(--dpx))] lg:w-[calc(24*var(--dpx))]"
                  sizes="24px"
                />
              </Link>
              <Link href="#" aria-label="YouTube">
                <Image
                  src={youtubeIcon}
                  alt="YouTube"
                  className="h-6 w-6 lg:h-[calc(24*var(--dpx))] lg:w-[calc(24*var(--dpx))]"
                  sizes="24px"
                />
              </Link>
              <Link href="#" aria-label="TikTok">
                <Image
                  src={tiktokIcon}
                  alt="TikTok"
                  className="h-6 w-6 lg:h-[calc(24*var(--dpx))] lg:w-[calc(24*var(--dpx))]"
                  sizes="24px"
                />
              </Link>
            </div>
            </Section>
          </div>

          <div className="lg:w-[calc(309*var(--dpx))]">
            <Section title="Products">
            <Link href="#" className="hover:text-white">
              261kWh Energy Storage Cabinet
            </Link>
            <Link href="#" className="hover:text-white">
              522kWh Energy Storage Cabinet
            </Link>
            <Link href="#" className="hover:text-white">
              104/208KWh PV-BESS-Diesel Cabinets
            </Link>
            <Link href="#" className="hover:text-white">
              40kWh/60kWh All-in-One ESS Cabinet
            </Link>
            <Link href="#" className="hover:text-white">
             104KWh PV-powered Charging ESS Cabinet
            </Link>
            <Link href="#" className="hover:text-white">
             5MWh Energy Storage Container
            </Link>
            </Section>
          </div>

          <Section title="Solution">
            <Link href="#" className="hover:text-white">
              PV ESS
            </Link>
            <Link href="#" className="hover:text-white">
              IDC ESS
            </Link>
            <Link href="#" className="hover:text-white">
              PV ESS Charging
            </Link>
            <Link href="#" className="hover:text-white">
              PV ESS Diesel
            </Link>
          </Section>

          <Section title="Quick links">
            <Link href="#about" className="hover:text-white">
              About
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact Us
            </Link>
            <Link href="#resources" className="hover:text-white">
              Case study
            </Link>
          </Section>
        </div>

        <div className="mt-8 text-center text-xs text-zinc-400 lg:mt-[calc(28*var(--dpx))] lg:text-[calc(12*var(--dpx))]">
         © Helz Energy Co., Ltd All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
