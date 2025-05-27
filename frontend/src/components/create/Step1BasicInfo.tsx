'use client';
import { CreateAssignmentStep1 } from '@/types';

interface Props {
  data: CreateAssignmentStep1;
  onChange: (d: Partial<CreateAssignmentStep1>) => void;
  errors: Partial<Record<keyof CreateAssignmentStep1, string>>;
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[13px] font-semibold text-neutral-800">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-[11px] text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function Input({ value, onChange, placeholder, type = 'text', error }: {
  value: string; onChange: (v: string) => void; placeholder?: string; type?: string; error?: boolean;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-4 py-[10px] rounded-xl border text-[13px] bg-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 transition-all ${
        error ? 'border-red-300 focus:ring-red-100' : 'border-neutral-200 focus:ring-[#F05A28]/15 focus:border-[#F05A28]'
      }`}
    />
  );
}

export default function Step1BasicInfo({ data, onChange, errors }: Props) {
  return (
    <div className="space-y-4">
      <Field label="Assignment Title" required error={errors.title}>
        <Input value={data.title} onChange={v => onChange({ title: v })} placeholder="e.g. Quiz on Electricity" error={!!errors.title} />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Subject">
          <Input value={data.subject} onChange={v => onChange({ subject: v })} placeholder="e.g. Science" />
        </Field>
        <Field label="Class / Grade">
          <Input value={data.className} onChange={v => onChange({ className: v })} placeholder="e.g. Class 8" />
        </Field>
      </div>

      <Field label="School Name">
        <Input value={data.schoolName} onChange={v => onChange({ schoolName: v })} placeholder="e.g. Delhi Public School" />
      </Field>

      <Field label="Due Date">
        <div className="relative">
          <input
            type="date"
            value={data.dueDate}
            onChange={e => onChange({ dueDate: e.target.value })}
            className="w-full px-4 py-[10px] rounded-xl border border-neutral-200 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-[#F05A28]/15 focus:border-[#F05A28] transition-all"
          />
        </div>
      </Field>
    </div>
  );
}
