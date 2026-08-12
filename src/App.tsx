import { useRef, useState } from 'react';
import { Building2, FileText, RotateCcw } from 'lucide-react';
import AssetForm from '@/components/AssetForm';
import AssetSummary from '@/components/AssetSummary';
import WorkflowSteps from '@/components/WorkflowSteps';
import { AssetFormData, AssetFormErrors, EMPTY_FORM, KATEGORI_OPTIONS } from '@/types/asset';

function validate(data: AssetFormData): AssetFormErrors {
  const errors: AssetFormErrors = {};
  const requiredMessage = 'Sila lengkapkan maklumat ini.';

  if (!data.namaAset.trim()) errors.namaAset = requiredMessage;
  if (!data.nomborDaftar.trim()) errors.nomborDaftar = requiredMessage;
  if (!data.kategoriAset || data.kategoriAset === KATEGORI_OPTIONS[0]) {
    errors.kategoriAset = 'Sila pilih kategori aset.';
  }
  if (!data.lokasiAset.trim()) errors.lokasiAset = requiredMessage;
  if (!data.statusAset) errors.statusAset = 'Sila pilih status / keadaan aset.';

  return errors;
}

function App() {
  const [formData, setFormData] = useState<AssetFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<AssetFormErrors>({});
  const [summaryData, setSummaryData] = useState<AssetFormData | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof AssetFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerate = () => {
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSummaryData(null);
      return;
    }

    setSummaryData(formData);
    requestAnimationFrame(() => {
      summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleReset = () => {
    setFormData(EMPTY_FORM);
    setErrors({});
    setSummaryData(null);
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-600 flex items-center justify-center shrink-0">
            <Building2 className="text-white" size={24} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Pengurusan Aset</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Masukkan maklumat aset untuk menjana ringkasan berstruktur.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <WorkflowSteps />

        <AssetForm formData={formData} errors={errors} onChange={handleChange} />

        {hasErrors && (
          <div
            role="alert"
            className="bg-red-50 border border-red-300 rounded-2xl p-4 sm:p-5 text-sm text-red-700"
          >
            Maklumat tidak lengkap. Sila semak medan yang ditandakan di atas dan lengkapkan sebelum
            menjana ringkasan.
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleGenerate}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-semibold rounded-lg px-6 py-3 text-sm transition-colors shadow-sm"
          >
            <FileText size={18} aria-hidden="true" />
            Jana Ringkasan
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 active:bg-slate-200 text-slate-700 font-semibold rounded-lg px-6 py-3 text-sm border border-slate-300 transition-colors"
          >
            <RotateCcw size={18} aria-hidden="true" />
            Tetap Semula
          </button>
        </div>

        {summaryData && (
          <div ref={summaryRef}>
            <AssetSummary data={summaryData} />
          </div>
        )}
      </main>

      <footer className="max-w-4xl mx-auto px-4 sm:px-6 py-8 text-center text-xs text-slate-400">
        Pengurusan Aset – Jana Ringkasan
      </footer>
    </div>
  );
}

export default App;
