import Link from "next/link";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-5">{children}</div>;
}

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Container>
        <div className="py-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-emerald-700">HELZ</div>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                Resources
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">
                Datasheets, compliance notes, and case studies.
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
            {[
              { title: "Datasheets", desc: "Product specs and key parameters." },
              { title: "Compliance", desc: "Standards and certification guidance." },
              { title: "Case studies", desc: "Reference projects and highlights." },
            ].map((x) => (
              <div
                key={x.title}
                className="rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm"
              >
                <div className="text-base font-semibold text-zinc-900">
                  {x.title}
                </div>
                <div className="mt-2 text-sm leading-6 text-zinc-600">
                  {x.desc}
                </div>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center text-sm font-medium text-emerald-700 hover:text-emerald-800"
                >
                  Request →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

