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
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-300">
        {children}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-zinc-900 py-10 text-zinc-100">
      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-4">
          <Section title="Contact us">
            <div className="flex items-start gap-2">
              <Image
                src={addressIcon}
                alt="address"
                className="mt-0.5 h-4 w-4"
                sizes="16px"
              />
              <div>A1-1501, JZT International Centre, Guangzhou</div>
            </div>

            <div className="flex items-start gap-2">
              <Image
                src={emailIcon}
                alt="email"
                className="mt-0.5 h-4 w-4"
                sizes="16px"
              />
              <Link href="mailto:sales@helzenergy.com" className="hover:text-white">
                sales@helzenergy.com
              </Link>
            </div>

            <div className="flex items-start gap-2">
              <Image
                src={phoneIcon}
                alt="phone"
                className="mt-0.5 h-4 w-4"
                sizes="16px"
              />
              <Link href="tel:+8619120673683" className="hover:text-white">
                (+86) 191-2067-3683
              </Link>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Link href="#" aria-label="LinkedIn">
                <Image src={inIcon} alt="LinkedIn" className="h-6 w-6" sizes="24px" />
              </Link>
              <Link href="#" aria-label="Facebook">
                <Image src={facebookIcon} alt="Facebook" className="h-6 w-6" sizes="24px" />
              </Link>
              <Link href="#" aria-label="X">
                <Image src={xIcon} alt="X" className="h-6 w-6" sizes="24px" />
              </Link>
              <Link href="#" aria-label="YouTube">
                <Image src={youtubeIcon} alt="YouTube" className="h-6 w-6" sizes="24px" />
              </Link>
              <Link href="#" aria-label="TikTok">
                <Image src={tiktokIcon} alt="TikTok" className="h-6 w-6" sizes="24px" />
              </Link>
            </div>
          </Section>

          <Section title="Products">
            <Link href="#" className="hover:text-white">
              261kWh Energy Storage Cabinet
            </Link>
            <Link href="#" className="hover:text-white">
              522kWh Energy Storage Cabinet
            </Link>
            <Link href="#" className="hover:text-white">
              PV-BESS Diesel Cabinets
            </Link>
            <Link href="#" className="hover:text-white">
              All-in-One ESS Cabinet
            </Link>
            <Link href="#" className="hover:text-white">
              Energy Storage Container
            </Link>
          </Section>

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

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-zinc-400">
          © {new Date().getFullYear()} Helz Energy Co., Ltd. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
