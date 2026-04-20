"use client";

import Image from "next/image";
import Link from "next/link";

import logo from "@/app/logo.png";

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full px-5 lg:w-[calc(1300*var(--dpx))] lg:px-0">
      {children}
    </div>
  );
}

export default function Header() {
  const items = [
    { label: "Solutions", href: "/solutions" },
    { label: "Products", href: "/products" },
    { label: "Resources", href: "/resources" },
    { label: "Support", href: "/support" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/0 backdrop-blur-sm">
      <Container>
        <div className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-x-8 lg:gap-x-[calc(120*var(--dpx))]">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src={logo}
                alt="HELZ"
                priority
                className="h-9 w-auto"
                sizes="(max-width: 768px) 120px, 160px"
              />
            </Link>
          </div>

          <div className="hidden min-w-0 md:flex items-center justify-center">
            <nav className="flex items-center gap-8 text-sm font-medium text-zinc-800">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-zinc-950"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center justify-end gap-2 text-zinc-900">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="opacity-90"
            >
              <path
                d="M12 21c4.971 0 9-4.029 9-9s-4.029-9-9-9-9 4.029-9 9 4.029 9 9 9Zm0 0c2.5 0 4.5-4.029 4.5-9S14.5 3 12 3s-4.5 4.029-4.5 9 2 9 4.5 9Zm-7.5-9h15"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-xs font-semibold">EN</span>
          </div>
        </div>
      </Container>
    </header>
  );
}
