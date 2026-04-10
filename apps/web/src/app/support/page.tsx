import Link from "next/link";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-5">{children}</div>;
}

function Item({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm">
      <div className="text-base font-semibold text-zinc-900">{title}</div>
      <div className="mt-2 text-sm leading-6 text-zinc-600">{desc}</div>
    </div>
  );
}

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Container>
        <div className="py-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-emerald-700">HELZ</div>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                Support
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">
                Engineering support during design, integration, commissioning,
                and early operations.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
            >
              返回首页
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Item
              title="Integration review"
              desc="Single-line, comms, and control strategy alignment."
            />
            <Item
              title="Commissioning playbook"
              desc="Test sequences and acceptance criteria."
            />
            <Item
              title="Issue response"
              desc="Triage and corrective actions with clear ownership."
            />
            <Item
              title="Operational tuning"
              desc="Control parameter refinement and telemetry validation."
            />
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              Contact support
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

