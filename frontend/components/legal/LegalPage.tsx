export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

type Props = {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

export default function LegalPage({ title, intro, updated, sections }: Props) {
  return (
    <main className="bg-slate-50">
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-[#1d3fae]">Legal</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">{intro}</p>
        <p className="mt-3 text-xs font-medium text-slate-500">Last updated: {updated}</p>

        <nav
          aria-label="On this page"
          className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">On this page</p>
          <ol className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-sm text-[#1d3fae] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]"
                >
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 space-y-6">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {i + 1}. {s.title}
              </h2>
              <div className="mt-3 space-y-3">
                {s.paragraphs.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}