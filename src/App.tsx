import React, { useState } from 'react';
import type { FormData } from './types';
import { 
  SATUAN_PENDIDIKAN_NAMA,
  KEPALA_SEKOLAH_NAMA,
  GURU_OPTIONS,
  MAPEL_SD_OPTIONS,
  DURASI_OPTIONS,
  PRAKTIK_PEDAGOGIS_OPTIONS,
} from './constants';
import RPMForm from './components/RPMForm';
import RPMOutput from './components/RPMOutput';
import { generateRPM } from './services/geminiService';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    namaSatuanPendidikan: SATUAN_PENDIDIKAN_NAMA,
    namaGuru: GURU_OPTIONS[0],
    nipGuru: '',
    namaKepalaSekolah: KEPALA_SEKOLAH_NAMA,
    nipKepalaSekolah: '',
    jenjang: 'SD',
    kelas: '4',
    mapel: MAPEL_SD_OPTIONS[3], // Matematika as a default
    cp: '',
    tujuanPembelajaran: '',
    materi: '',
    jumlahPertemuan: 1,
    durasi: DURASI_OPTIONS[0],
    praktikPedagogis: PRAKTIK_PEDAGOGIS_OPTIONS[0],
    dimensiLulusan: [],
    // New Features State
    generateLkpd: false,
    generatePilihanGanda: false,
    jumlahPilihanGanda: 5,
    generateIsian: false,
    jumlahIsian: 5,
  });
  const [rpmOutput, setRpmOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.dimensiLulusan.length === 0) {
        alert('Silakan pilih minimal satu Dimensi Lulusan.');
        return;
    }
    setIsLoading(true);
    setRpmOutput('');
    setError('');

    try {
      const result = await generateRPM(formData);
      setRpmOutput(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-teal-50 min-h-screen font-sans">
      <div className="container mx-auto p-4 md:p-8 max-w-4xl relative">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 -translate-x-24 -translate-y-10 opacity-30 animate-float" style={{ animationDelay: '0s' }}>
          <svg width="100" height="100" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20v2H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v15H6.5A2.5 2.5 0 0 1 4 4.5v15z" stroke="#0d9488" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 7h8m-8 4h4" stroke="#0d9488" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div className="absolute bottom-10 right-0 translate-x-24 translate-y-12 opacity-30 animate-float" style={{ animationDelay: '3s' }}>
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="#0d9488" /></svg>
        </div>
        
        <header className="text-center mb-10">
          <img src="https://image2url.com/images/1762508641695-50a49c8b-1004-48a5-a1e5-d183cb140a3c.png" alt="Logo Sekolah" className="mx-auto h-24 w-24 mb-4 animate-pulse-subtle" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-teal-800">RPP Ajaib</h1>
          <p className="text-gray-600 mt-2 text-lg">Rencana Pembelajaran Mendalam Berbasis AI</p>
          <p className="text-teal-700 font-semibold mt-1">Komunitas Belajar SD Negeri Piyanggang 01</p>
        </header>
        <main>
          <RPMForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
          {error && (
            <div className="mt-8 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative no-print" role="alert">
              <strong className="font-bold">Terjadi Kesalahan!</strong>
              <span className="block sm:inline ml-2">{error}</span>
            </div>
          )}
          <div className="printable-content-wrapper">
             <RPMOutput
              output={rpmOutput}
              isLoading={isLoading}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
