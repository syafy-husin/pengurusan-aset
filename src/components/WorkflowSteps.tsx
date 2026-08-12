import { ClipboardList, ListChecks, FileText, CheckCircle2, RotateCcw } from 'lucide-react';

const STEPS = [
  { label: 'Masukkan maklumat', icon: ClipboardList },
  { label: 'Semak kelengkapan', icon: ListChecks },
  { label: 'Jana ringkasan', icon: FileText },
  { label: 'Semak ringkasan', icon: CheckCircle2 },
  { label: 'Tetap semula', icon: RotateCcw },
];

export default function WorkflowSteps() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
      <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">
        Aliran Kerja
      </h2>
      <ol className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        {STEPS.map(({ label, icon: Icon }, index) => (
          <li key={label} className="flex sm:flex-col items-center sm:items-start gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-teal-50 text-teal-700 border border-teal-200 shrink-0">
              <Icon size={18} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">Langkah {index + 1}</p>
              <p className="text-sm font-semibold text-slate-700">{label}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
