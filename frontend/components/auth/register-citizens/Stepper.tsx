import { Check } from "lucide-react";

type StepperProps = {
  steps: readonly string[];
  current: number; // 1-based
};

export default function Stepper({ steps, current }: StepperProps) {
  const percent = Math.round((current / steps.length) * 100);

  return (
    <>
      {/* Mobile / tablet: compact progress bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden">
        <div className="flex items-center justify-between text-sm">
          <p className="font-semibold text-slate-900">{steps[current - 1]}</p>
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

      {/* Desktop: vertical steps */}
      <nav
        aria-label="Registration steps"
        className="hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:block"
      >
        <h2 className="text-base font-bold text-slate-900">Registration Steps</h2>

        <ol className="mt-6">
          {steps.map((label, i) => {
            const n = i + 1;
            const done = n < current;
            const active = n === current;

            return (
              <li
                key={label}
                aria-current={active ? "step" : undefined}
                className="relative flex items-center gap-3 pb-7 last:pb-0"
              >
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-0.5 ${
                      done ? "bg-[#1d3fae]" : "bg-slate-200"
                    }`}
                  />
                )}

                <span
                  className={`relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${
                    done
                      ? "bg-[#1d3fae] text-white"
                      : active
                        ? "bg-[#1d3fae] text-white ring-4 ring-blue-100"
                        : "border-2 border-slate-300 bg-white text-slate-500"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : n}
                </span>

                <span
                  className={`text-sm ${
                    active ? "font-semibold text-slate-900" : "font-medium text-slate-500"
                  }`}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}