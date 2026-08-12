import { AlertCircle } from 'lucide-react';
import { AssetFormData, AssetFormErrors, KATEGORI_OPTIONS, STATUS_OPTIONS } from '@/types/asset';

interface AssetFormProps {
  formData: AssetFormData;
  errors: AssetFormErrors;
  onChange: (field: keyof AssetFormData, value: string) => void;
}

export default function AssetForm({ formData, errors, onChange }: AssetFormProps) {
  const fieldClass = (hasError: boolean) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors ${
      hasError ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white'
    }`;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8">
      <h2 className="text-lg font-semibold text-slate-800 mb-1">Maklumat Aset</h2>
      <p className="text-sm text-slate-500 mb-6">
        Sila lengkapkan semua maklumat di bawah. Setiap medan adalah wajib.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="namaAset" className="block text-sm font-medium text-slate-700 mb-1.5">
            Nama Aset <span className="text-red-500">*</span>
          </label>
          <input
            id="namaAset"
            type="text"
            value={formData.namaAset}
            onChange={(e) => onChange('namaAset', e.target.value)}
            placeholder="Contoh: Komputer Desktop"
            aria-invalid={Boolean(errors.namaAset)}
            aria-describedby={errors.namaAset ? 'namaAset-error' : undefined}
            className={fieldClass(Boolean(errors.namaAset))}
          />
          {errors.namaAset && (
            <p id="namaAset-error" className="mt-1.5 flex items-center gap-1 text-sm text-red-600">
              <AlertCircle size={14} aria-hidden="true" />
              {errors.namaAset}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="nomborDaftar" className="block text-sm font-medium text-slate-700 mb-1.5">
            Nombor Daftar Aset <span className="text-red-500">*</span>
          </label>
          <input
            id="nomborDaftar"
            type="text"
            value={formData.nomborDaftar}
            onChange={(e) => onChange('nomborDaftar', e.target.value)}
            placeholder="Contoh: JKR/ICT/001"
            aria-invalid={Boolean(errors.nomborDaftar)}
            aria-describedby={errors.nomborDaftar ? 'nomborDaftar-error' : undefined}
            className={fieldClass(Boolean(errors.nomborDaftar))}
          />
          {errors.nomborDaftar && (
            <p id="nomborDaftar-error" className="mt-1.5 flex items-center gap-1 text-sm text-red-600">
              <AlertCircle size={14} aria-hidden="true" />
              {errors.nomborDaftar}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="kategoriAset" className="block text-sm font-medium text-slate-700 mb-1.5">
            Kategori Aset <span className="text-red-500">*</span>
          </label>
          <select
            id="kategoriAset"
            value={formData.kategoriAset}
            onChange={(e) => onChange('kategoriAset', e.target.value)}
            aria-invalid={Boolean(errors.kategoriAset)}
            aria-describedby={errors.kategoriAset ? 'kategoriAset-error' : undefined}
            className={fieldClass(Boolean(errors.kategoriAset))}
          >
            {KATEGORI_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.kategoriAset && (
            <p id="kategoriAset-error" className="mt-1.5 flex items-center gap-1 text-sm text-red-600">
              <AlertCircle size={14} aria-hidden="true" />
              {errors.kategoriAset}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lokasiAset" className="block text-sm font-medium text-slate-700 mb-1.5">
            Lokasi Aset <span className="text-red-500">*</span>
          </label>
          <input
            id="lokasiAset"
            type="text"
            value={formData.lokasiAset}
            onChange={(e) => onChange('lokasiAset', e.target.value)}
            placeholder="Contoh: Cawangan Kejuruteraan Geoteknik"
            aria-invalid={Boolean(errors.lokasiAset)}
            aria-describedby={errors.lokasiAset ? 'lokasiAset-error' : undefined}
            className={fieldClass(Boolean(errors.lokasiAset))}
          />
          {errors.lokasiAset && (
            <p id="lokasiAset-error" className="mt-1.5 flex items-center gap-1 text-sm text-red-600">
              <AlertCircle size={14} aria-hidden="true" />
              {errors.lokasiAset}
            </p>
          )}
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="block text-sm font-medium text-slate-700 mb-2">
            Status / Keadaan Aset <span className="text-red-500">*</span>
          </legend>
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg p-3 border ${
              errors.statusAset ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'
            }`}
            aria-describedby={errors.statusAset ? 'statusAset-error' : undefined}
          >
            {STATUS_OPTIONS.map((option) => (
              <label
                key={option}
                htmlFor={`status-${option}`}
                className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
              >
                <input
                  id={`status-${option}`}
                  type="radio"
                  name="statusAset"
                  value={option}
                  checked={formData.statusAset === option}
                  onChange={(e) => onChange('statusAset', e.target.value)}
                  className="w-4 h-4 text-teal-600 focus:ring-teal-500 border-slate-300"
                />
                {option}
              </label>
            ))}
          </div>
          {errors.statusAset && (
            <p id="statusAset-error" className="mt-1.5 flex items-center gap-1 text-sm text-red-600">
              <AlertCircle size={14} aria-hidden="true" />
              {errors.statusAset}
            </p>
          )}
        </fieldset>
      </div>
    </div>
  );
}
