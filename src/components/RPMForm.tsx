import React from 'react';
import type { FormData } from '../types';
import { 
  JENJANG_PENDIDIKAN, 
  KELAS_OPTIONS, 
  PRAKTIK_PEDAGOGIS_OPTIONS, 
  DIMENSI_LULUSAN_OPTIONS,
  SATUAN_PENDIDIKAN_NAMA,
  GURU_OPTIONS,
  KEPALA_SEKOLAH_NAMA,
  MAPEL_SD_OPTIONS,
  DURASI_OPTIONS,
} from '../constants';

interface RPMFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const InputField: React.FC<{id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; required?: boolean; type?: string; placeholder?: string; disabled?: boolean;}> = ({ id, label, value, onChange, required = true, type = 'text', placeholder, disabled = false }) => (
  <div>
    <label htmlFor={id} className="block mb-2 text-sm font-medium text-gray-700">{label}</label>
    {type === 'textarea' ? (
      <textarea id={id} name={id} value={value} onChange={onChange} required={required} placeholder={placeholder || `Masukkan ${label.toLowerCase()}`} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" rows={3}></textarea>
    ) : (
      <input type={type} id={id} name={id} value={value} onChange={onChange} required={required} placeholder={placeholder || `Masukkan ${label.toLowerCase()}`} disabled={disabled} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm disabled:bg-gray-100" />
    )}
  </div>
);

const RPMForm: React.FC<RPMFormProps> = ({ formData, setFormData, onSubmit, isLoading }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setFormData(prev => ({ ...prev, [name]: checked }));
        return;
    }

    const isNumeric = ['jumlahPertemuan', 'jumlahPilihanGanda', 'jumlahIsian'].includes(name);
    setFormData(prev => ({ ...prev, [name]: isNumeric ? parseInt(value) : value }));
  };
  
  const handleDimensiChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData(prev => {
      const newDimensi = checked 
        ? [...prev.dimensiLulusan, value]
        : prev.dimensiLulusan.filter(d => d !== value);
      return { ...prev, dimensiLulusan: newDimensi };
    });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-lg">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <InputField id="namaSatuanPendidikan" label="Nama Satuan Pendidikan" value={formData.namaSatuanPendidikan} onChange={handleInputChange} disabled />
         <div>
          <label htmlFor="mapel" className="block mb-2 text-sm font-medium text-gray-700">Mata Pelajaran</label>
          <select id="mapel" name="mapel" value={formData.mapel} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
            <option value="">Pilih Mata Pelajaran</option>
            {MAPEL_SD_OPTIONS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="jenjang" className="block mb-2 text-sm font-medium text-gray-700">Jenjang Pendidikan</label>
          <select id="jenjang" name="jenjang" value={formData.jenjang} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
            <option value="">Pilih Jenjang</option>
            {JENJANG_PENDIDIKAN.map(j => <option key={j} value={j}>{j}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="kelas" className="block mb-2 text-sm font-medium text-gray-700">Kelas</label>
          <select id="kelas" name="kelas" value={formData.kelas} onChange={handleInputChange} required disabled={!formData.jenjang} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm disabled:bg-gray-100">
            <option value="">Pilih Kelas</option>
            {(KELAS_OPTIONS[formData.jenjang] || []).map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
      </div>

      <InputField id="cp" label="Capaian Pembelajaran (CP)" value={formData.cp} onChange={handleInputChange} type="textarea" />
      <InputField id="tujuanPembelajaran" label="Tujuan Pembelajaran" value={formData.tujuanPembelajaran} onChange={handleInputChange} type="textarea" />
      <InputField id="materi" label="Materi Pelajaran" value={formData.materi} onChange={handleInputChange} type="textarea" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
         <div>
          <label htmlFor="jumlahPertemuan" className="block mb-2 text-sm font-medium text-gray-700">Jumlah Pertemuan</label>
          <select id="jumlahPertemuan" name="jumlahPertemuan" value={formData.jumlahPertemuan} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} Pertemuan</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="durasi" className="block mb-2 text-sm font-medium text-gray-700">Durasi Setiap Pertemuan</label>
          <select id="durasi" name="durasi" value={formData.durasi} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
            {DURASI_OPTIONS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>
      
      <div>
        <label htmlFor="praktikPedagogis" className="block mb-2 text-sm font-medium text-gray-700">Praktik Pedagogis</label>
        <select id="praktikPedagogis" name="praktikPedagogis" value={formData.praktikPedagogis} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
            {PRAKTIK_PEDAGOGIS_OPTIONS.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      <div>
        <h3 className="text-md font-medium text-gray-800 mb-2">Dimensi Lulusan</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {DIMENSI_LULUSAN_OPTIONS.map(dimensi => (
            <div key={dimensi} className="flex items-center">
              <input id={dimensi} type="checkbox" value={dimensi} onChange={handleDimensiChange} className="h-4 w-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500" />
              <label htmlFor={dimensi} className="ml-2 block text-sm text-gray-900">{dimensi}</label>
            </div>
          ))}
        </div>
      </div>
      
       {/* New Features Section */}
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Materi Tambahan (Opsional)</h3>
        <div className="space-y-4">
            {/* LKPD */}
            <div className="flex items-center p-3 bg-teal-50 rounded-lg">
                <input id="generateLkpd" name="generateLkpd" type="checkbox" checked={formData.generateLkpd} onChange={handleInputChange} className="h-5 w-5 text-teal-600 border-gray-300 rounded focus:ring-teal-500" />
                <label htmlFor="generateLkpd" className="ml-3 block text-sm font-medium text-gray-800">Buatkan Lembar Kerja Peserta Didik (LKPD)</label>
            </div>
            {/* Soal Evaluasi */}
            <div className="p-4 border border-gray-200 rounded-lg">
                 <h4 className="text-md font-medium text-gray-800 mb-3">Buatkan Soal Evaluasi</h4>
                 <div className="space-y-3">
                    {/* Pilihan Ganda */}
                    <div className="flex items-center justify-between">
                         <div className="flex items-center">
                            <input id="generatePilihanGanda" name="generatePilihanGanda" type="checkbox" checked={formData.generatePilihanGanda} onChange={handleInputChange} className="h-4 w-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500" />
                            <label htmlFor="generatePilihanGanda" className="ml-2 block text-sm text-gray-900">Pilihan Ganda</label>
                         </div>
                         {formData.generatePilihanGanda && (
                            <select name="jumlahPilihanGanda" value={formData.jumlahPilihanGanda} onChange={handleInputChange} className="w-40 px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
                                {Array.from({ length: 20 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} Soal</option>)}
                            </select>
                         )}
                    </div>
                     {/* Isian */}
                    <div className="flex items-center justify-between">
                         <div className="flex items-center">
                             <input id="generateIsian" name="generateIsian" type="checkbox" checked={formData.generateIsian} onChange={handleInputChange} className="h-4 w-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500" />
                             <label htmlFor="generateIsian" className="ml-2 block text-sm text-gray-900">Isian Singkat</label>
                         </div>
                         {formData.generateIsian && (
                            <select name="jumlahIsian" value={formData.jumlahIsian} onChange={handleInputChange} className="w-40 px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
                                {Array.from({ length: 15 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} Soal</option>)}
                            </select>
                         )}
                    </div>
                 </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 pt-6 border-t border-gray-200">
        <div>
          <label htmlFor="namaGuru" className="block mb-2 text-sm font-medium text-gray-700">Nama Guru</label>
          <select id="namaGuru" name="namaGuru" value={formData.namaGuru} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm">
            {GURU_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <InputField id="nipGuru" label="NIP Guru" value={formData.nipGuru} onChange={handleInputChange} required={false} placeholder="Opsional" />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <InputField id="namaKepalaSekolah" label="Nama Kepala Sekolah" value={formData.namaKepalaSekolah} onChange={handleInputChange} disabled />
        <InputField id="nipKepalaSekolah" label="NIP Kepala Sekolah" value={formData.nipKepalaSekolah} onChange={handleInputChange} required={false} placeholder="Masukkan NIP" />
      </div>

      <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-teal-300 disabled:cursor-not-allowed">
        {isLoading ? (
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : 'Buat Rencana Pembelajaran'}
      </button>
    </form>
  );
};

export default RPMForm;
