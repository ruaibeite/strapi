import Link from "next/link";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-5">{children}</div>;
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm">
      <div className="text-xs text-zinc-500">{k}</div>
      <div className="mt-2 text-base font-semibold text-zinc-900">{v}</div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Container>
        <div className="py-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-emerald-700">HELZ</div>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                About
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">
                Built for EPC teams: clear deliverables, predictable interfaces,
                and engineering discipline.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
            >
              返回首页
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat k="Documentation" v="EPC-ready" />
            <Stat k="Interfaces" v="Explicit" />
            <Stat k="Testing" v="FAT/SAT aligned" />
            <Stat k="Handover" v="As-built package" />
          </div>

          <div className="mt-10 rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm">
            <div className="text-base font-semibold text-zinc-900">
              What we deliver
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Single-line diagrams",
                "Interface matrix",
                "Commissioning plan",
                "As-built handover",
                "Controls integration",
                "Compliance support",
              ].map((x) => (
                <div
                  key={x}
                  className="rounded-xl border border-zinc-200/70 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-700"
                >
                  {x}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

