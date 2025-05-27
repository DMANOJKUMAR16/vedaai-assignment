'use client';
import { CreateAssignmentStep1 } from '@/types';

interface P {
  data: CreateAssignmentStep1;
  onChange: (d: Partial<CreateAssignmentStep1>) => void;
  errors: Partial<Record<keyof CreateAssignmentStep1, string>>;
}

function Field({ label, req, err, children }: { label:string; req?:boolean; err?:string; children:React.ReactNode }) {
  return (
    <div>
      <label className="block mb-[6px]" style={{ fontSize: 13, fontWeight: 600, color: '#3F3F46' }}>
        {label}{req && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {err && <p className="mt-1" style={{ fontSize: 11, color: '#EF4444' }}>{err}</p>}
    </div>
  );
}

const cls = (err?: boolean) =>
  `w-full px-4 rounded-[12px] border bg-white focus:outline-none transition-all ${
    err ? 'border-red-300 focus:ring-2 focus:ring-red-100' : 'border-[#E4E4E7] focus:ring-2 focus:ring-[#F05A28]/15 focus:border-[#F05A28]'
  }`;

export default function Step1BasicInfo({ data, onChange, errors }: P) {
  const ip = { style: { fontSize: 13, color: '#18181B', paddingTop: 10, paddingBottom: 10 } };
  return (
    <div className="space-y-4">
      <Field label="Assignment Title" req err={errors.title}>
        <input {...ip} type="text" value={data.title} onChange={e => onChange({ title: e.target.value })}
          placeholder="e.g. Quiz on Electricity" className={cls(!!errors.title)} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Subject">
          <input {...ip} type="text" value={data.subject} onChange={e => onChange({ subject: e.target.value })}
            placeholder="e.g. Science" className={cls()} />
        </Field>
        <Field label="Class / Grade">
          <input {...ip} type="text" value={data.className} onChange={e => onChange({ className: e.target.value })}
            placeholder="e.g. Class 8" className={cls()} />
        </Field>
      </div>
      <Field label="School Name">
        <input {...ip} type="text" value={data.schoolName} onChange={e => onChange({ schoolName: e.target.value })}
          placeholder="e.g. Delhi Public School" className={cls()} />
      </Field>
      <Field label="Due Date">
        <input {...ip} type="date" value={data.dueDate} onChange={e => onChange({ dueDate: e.target.value })}
          className={cls()} />
      </Field>
    </div>
  );
}
