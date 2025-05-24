'use client';
import { CreateAssignmentStep1 } from '@/types';

interface Step1Props {
  data: CreateAssignmentStep1;
  onChange: (data: Partial<CreateAssignmentStep1>) => void;
  errors: Partial<Record<keyof CreateAssignmentStep1, string>>;
}

const Input = ({
  label, value, onChange, placeholder, error, type = 'text', required
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; error?: string; type?: string; required?: boolean;
}) => (
  <div className="space-y-1.5">
    <label className="text-[13px] font-semibold text-neutral-800">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-4 py-2.5 rounded-xl border text-[13px] bg-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 transition-all ${
        error ? 'border-red-300 focus:ring-red-200' : 'border-neutral-200 focus:ring-brand-orange/20 focus:border-brand-orange'
      }`}
    />
    {error && <p className="text-[11px] text-red-500">{error}</p>}
  </div>
);

export default function Step1BasicInfo({ data, onChange, errors }: Step1Props) {
  return (
    <div className="space-y-5">
      <Input
        label="Assignment Title"
        value={data.title}
        onChange={(v) => onChange({ title: v })}
        placeholder="e.g. Quiz on Electricity"
        error={errors.title}
        required
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Subject"
          value={data.subject}
          onChange={(v) => onChange({ subject: v })}
          placeholder="e.g. Science"
        />
        <Input
          label="Class / Grade"
          value={data.className}
          onChange={(v) => onChange({ className: v })}
          placeholder="e.g. Class 8"
        />
      </div>
      <Input
        label="School Name"
        value={data.schoolName}
        onChange={(v) => onChange({ schoolName: v })}
        placeholder="e.g. Delhi Public School"
      />
      <div className="space-y-1.5">
        <label className="text-[13px] font-semibold text-neutral-800">Due Date</label>
        <div className="relative">
          <input
            type="date"
            value={data.dueDate}
            onChange={(e) => onChange({ dueDate: e.target.value })}
            placeholder="DD-MM-YYYY"
            className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all"
          />
        </div>
      </div>
    </div>
  );
}
