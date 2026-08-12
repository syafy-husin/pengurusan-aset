import { ClipboardCheck, ShieldAlert } from 'lucide-react';
import { AssetFormData } from '@/types/asset';

interface AssetSummaryProps {
  data: AssetFormData;
}

function buildSummaryText(data: AssetFormData): string {
  return `Ringkasan: Aset ${data.namaAset} dengan nombor daftar ${data.nomborDaftar} berada di ${data.lokasiAset}. Aset ini dikategorikan sebagai ${data.kategoriAset} dan berstatus ${data.statusAset}.`;
}

const SUMMARY_ROWS: { label: string; field: keyof AssetFormData }[] = [
  { label: 'Nama Aset', field: 'namaAset' },
  { label: 'Nombor Daftar Aset', field: 'nomborDaftar' },
  { label: 'Kategori Aset', field: 'kategoriAset' },
  { label: 'Lokasi Aset', field: 'lokasiAset' },
  { label: 'Status / Keadaan', field: 'statusAset' },
];

export default function AssetSummary({ data }: AssetSummaryProps) {
  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8">
        <h2 className="text-lg font-semibold text-slate-800 mb-5">Ringkasan Maklumat Aset</h2>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          {SUMMARY_ROWS.map(({ label, field }) => (
            <div key={field}>
              <dt className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">{data[field]}</dd>
            </div>
          ))}
        </dl>

        <div className="rounded-lg bg-teal-50 border border-teal-200 p-4">
          <p className="text-sm text-teal-900 leading-relaxed">{buildSummaryText(data)}</p>
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-5 sm:p-6 flex gap-3">
        <ClipboardCheck className="text-emerald-700 shrink-0" size={22} aria-hidden="true" />
        <div>
          <h3 className="text-sm font-semibold text-emerald-900 mb-1">Semak Ringkasan</h3>
          <p className="text-sm text-emerald-800 leading-relaxed">
            Sila semak semua maklumat di atas dan pastikan kandungan adalah tepat sebelum digunakan
            untuk tujuan rasmi.
          </p>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-5 sm:p-6 flex gap-3">
        <ShieldAlert className="text-amber-700 shrink-0" size={22} aria-hidden="true" />
        <div>
          <h3 className="text-sm font-semibold text-amber-900 mb-1">Notis Pengesahan Profesional</h3>
          <p className="text-sm text-amber-800 leading-relaxed">
            Ringkasan ini dijana berdasarkan maklumat yang dimasukkan oleh pengguna. Pengguna
            bertanggungjawab menyemak dan mengesahkan ketepatan maklumat sebelum digunakan sebagai
            rekod atau dokumen rasmi.
          </p>
        </div>
      </div>
    </div>
  );
}
