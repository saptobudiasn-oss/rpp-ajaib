export interface FormData {
  namaSatuanPendidikan: string;
  namaGuru: string;
  nipGuru: string;
  namaKepalaSekolah: string;
  nipKepalaSekolah: string;
  jenjang: string;
  kelas: string;
  mapel: string;
  cp: string;
  tujuanPembelajaran: string;
  materi: string;
  jumlahPertemuan: number;
  durasi: string;
  praktikPedagogis: string;
  dimensiLulusan: string[];
  // Fitur Baru
  generateLkpd: boolean;
  generatePilihanGanda: boolean;
  jumlahPilihanGanda: number;
  generateIsian: boolean;
  jumlahIsian: number;
}
