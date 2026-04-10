import Link from "next/link";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-5">{children}</div>;
}

function Card({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm">
      <div className="text-base font-semibold text-zinc-900">{title}</div>
      <div className="mt-2 text-sm leading-6 text-zinc-600">{description}</div>
      <Link
        href="/contact"
        className="mt-5 inline-flex items-center text-sm font-medium text-emerald-700 hover:text-emerald-800"
      >
        Get a quote →
      </Link>
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Container>
        <div className="py-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-emerald-700">HELZ</div>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                Solutions
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">
                Explore engineering-driven solutions for EPC delivery.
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
            <Card
              title="Peak Shaving & Energy"
              description="Reduce demand charges and stabilize site loads with predictable dispatch strategies."
            />
            <Card
              title="Solar + Storage Integration"
              description="Improve PV utilization with coordinated control and grid-compliant interconnection."
            />
            <Card
              title="Microgrid Energy Systems"
              description="Enable resilience and islanding capability with integrated protection and controls."
            />
            <Card
              title="EV & Backup Power"
              description="Support fast charging and backup scenarios with engineered power conversion pathways."
            />
          </div>
        </div>
      </Container>
    </div>
  );
}

