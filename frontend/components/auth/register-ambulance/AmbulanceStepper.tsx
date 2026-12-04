import { Check } from "lucide-react";

type Props = {
  steps: readonly string[];
  current: number; // 1-based
  onGo: (step: number) => void;
};

export default function AmbulanceStepper({ steps, current, onGo }: Props) {
  const percent = Math.round((current / steps.length) * 100);

  return (
    <>
      {/* phone / tablet: compact progress bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden">
        <div className="flex items-center justify-between text-sm">
          <p className="font-semibold text-slate-900">
            {current}. {steps[current - 1]}
          </p>
          <p className="text-slate-500">
            Step {current} of {steps.length}
          </p>
        </div>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={current}
          aria-label="Registration progress"
        >
          <div
            className="h-full rounded-full bg-[#1d3fae] transition-all duration-300 motion-reduce:transition-none"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* desktop: steps panel */}
      <nav
        aria-label="Registration steps"
        className="hidden rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:block"
      >
        <p className="px-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
          Registration Steps
        </p>

        <ol className="mt-3 space-y-1.5">
          {steps.map((label, i) => {
            const n = i + 1;
            const done = n < current;
            const active = n === current;

            const row = (
              <>
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                    done
                      ? "bg-[#1d3fae] text-white"
                      : active
                        ? "border-2 border-white"
                        : "border-2 border-slate-300 bg-white"
                  }`}
                  aria-hidden="true"
                >
                  {done && <Check className="h-3 w-3" />}
                  {active && <span className="h-2 w-2 rounded-full bg-white" />}
                </span>
                <span className="text-left">
                  {n}. {label}
                </span>
              </>
            );

            const base = "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm";

            return (
              <li key={label} aria-current={active ? "step" : undefined}>
                {done ? (
                  <button
                    type="button"
                    onClick={() => onGo(n)}
                    className={`${base} font-semibold text-[#1d3fae] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d3fae]`}
                  >
                    {row}
                  </button>
                ) : (
                  <div
                    className={`${base} ${
                      active ? "bg-[#0f1c3a] font-semibold text-white" : "font-medium text-slate-500"
                    }`}
                  >
                    {row}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}