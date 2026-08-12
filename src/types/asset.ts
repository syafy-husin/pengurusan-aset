export interface AssetFormData {
  namaAset: string;
  nomborDaftar: string;
  kategoriAset: string;
  lokasiAset: string;
  statusAset: string;
}

export type AssetFormErrors = Partial<Record<keyof AssetFormData, string>>;

export const KATEGORI_OPTIONS = [
  'Sila pilih kategori',
  'Peralatan ICT',
  'Perabot',
  'Peralatan Pejabat',
  'Kenderaan',
  'Peralatan Teknikal',
  'Lain-lain',
] as const;

export const STATUS_OPTIONS = [
  'Baik',
  'Memerlukan Penyelenggaraan',
  'Rosak',
  'Tidak Digunakan',
] as const;

export const EMPTY_FORM: AssetFormData = {
  namaAset: '',
  nomborDaftar: '',
  kategoriAset: KATEGORI_OPTIONS[0],
  lokasiAset: '',
  statusAset: '',
};
