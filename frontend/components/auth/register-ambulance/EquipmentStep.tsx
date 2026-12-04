"use client";

import { useId } from "react";
import { BriefcaseMedical, ClipboardCheck } from "lucide-react";
import { EQUIPMENT, type EquipmentErrors, type EquipmentInfo } from "./ambulance-data";
import StepShell from "./StepShell";

type Props = {
  values: EquipmentInfo;
  errors: EquipmentErrors;
  draftSaved: boolean;
  onToggleItem: (id: string) => void;
  onKits: (value: string) => void;
  onSaveDraft: () => void;
  onBack: () => void;
  onNext: () => void;
};

export default function EquipmentStep({
  values,
  errors,
  draftSaved,
  onToggleItem,
  onKits,
  onSaveDraft,
  onBack,
  onNext,
}: Props) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;

  return (
    <StepShell
      eyebrow="Step 4 of 6"
      title="Equipment Inventory"
      description="Please select all standard medical equipment currently onboard and functional. Ensure you list any additional specialized kits in the provided text area."
      nextLabel="Save & Continue"
      onNext={onNext}
      onBack={onBack}
      onSaveDraft={onSaveDraft}
      draftSaved={draftSaved}
      footnote="Data is securely encrypted and stored compliant with health regulations."
    >
      <fieldset aria-describedby={errors.items ? id("items-err") : undefined}>
        <legend className="flex w-full items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <ClipboardCheck className="h-4 w-4 text-[#1d3fae]" aria-hidden="true" />
            Standard Onboard Equipment
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
            Required
          </span>
        </legend>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EQUIPMENT.map((item, i) => {
            const checked = values.items.includes(item.id);
            return (
              <label
                key={item.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-3.5 transition focus-within:ring-4 focus-within:ring-[#0f1c3a]/10 hover:border-slate-400 ${
                  checked
                    ? "border-[#0f1c3a] bg-slate-50"
                    : errors.items
                      ? "border-red-300"
                      : "border-slate-200"
                }`}
              >
                <input
                  id={i === 0 ? id("items") : undefined}
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleItem(item.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 accent-[#0f1c3a]"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900">{item.label}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                    {item.hint}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        {errors.items && (
          <p id={id("items-err")} role="alert" className="mt-3 text-xs font-medium text-red-600">
            {errors.items}
          </p>
        )}
      </fieldset>

      <div className="mt-8 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
        <label
          htmlFor={id("kits")}
          className="flex items-center gap-2 text-sm font-bold text-slate-900"
        >
          <BriefcaseMedical className="h-4 w-4 text-[#1d3fae]" aria-hidden="true" />
          Specialized Medical Kits
          <span className="text-xs font-normal text-slate-500">(optional)</span>
        </label>
        <p id={id("kits-help")} className="mt-2 text-xs text-slate-500">
          List any specialized trauma, pediatric, or burn kits available in this unit. Separate
          items with a comma.
        </p>
        <textarea
          id={id("kits")}
          rows={4}
          maxLength={500}
          value={values.kits}
          onChange={(e) => onKits(e.target.value)}
          aria-invalid={!!errors.kits}
          aria-describedby={`${id("kits-help")}${errors.kits ? ` ${id("kits-err")}` : ""}`}
          placeholder="e.g., Advanced Trauma Life Support (ATLS) kit, Pediatric Resuscitation Bag, Burn Dressing Kit..."
          className={`mt-3 w-full resize-y rounded-lg border bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
            errors.kits
              ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
              : "border-slate-300 focus:border-[#0f1c3a] focus:ring-[#0f1c3a]/10"
          }`}
        />
        <div className="mt-1.5 flex items-start justify-between gap-3">
          <p id={id("kits-err")} role="alert" className="text-xs font-medium text-red-600">
            {errors.kits}
          </p>
          <p className="ml-auto shrink-0 text-[11px] text-slate-400">{values.kits.length}/500</p>
        </div>
      </div>
    </StepShell>
  );
}