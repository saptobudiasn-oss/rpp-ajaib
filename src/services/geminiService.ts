import { GoogleGenAI } from "@google/genai";
import type { FormData } from '../types';

// FIX: Initialize the Gemini API client using process.env.API_KEY as per the guidelines.
const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

/**
 * Generates a lesson plan (RPM) using the Gemini API based on form data.
 * @param formData The data from the lesson plan form.
 * @returns A string containing the generated lesson plan in Markdown format.
 */
export async function generateRPM(formData: FormData): Promise<string> {
  const model = 'gemini-2.5-flash'; 

  // Function to get the current date formatted in Indonesian
  const getFormattedDate = () => {
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const now = new Date();
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    return `Keseneng, ${day} ${month} ${year}`;
  };

  const currentDate = getFormattedDate();

  const lampiranPrompt = `
${
  formData.generateLkpd || formData.generatePilihanGanda || formData.generateIsian
    ? `
---

## LAMPIRAN
*Gabungkan semua materi tambahan yang diminta di sini dengan format yang sangat rapi dan siap cetak. Gunakan sub-heading tebal untuk setiap lampiran.*
`
    : ''
}
${
  formData.generateLkpd
    ? `
### **Lampiran 1: Lembar Kerja Peserta Didik (LKPD)**
- **Mata Pelajaran:** ${formData.mapel}
- **Kelas:** ${formData.kelas}
- **Nama:** ________________
\n
- **Judul Kegiatan:** (Buat judul yang menarik sesuai materi: "${formData.materi}")
- **Tujuan Kegiatan:** (Sebutkan 1-2 tujuan kegiatan yang relevan dengan tujuan pembelajaran)
- **Alat dan Bahan:** (Sebutkan alat dan bahan sederhana yang dibutuhkan)
- **Langkah-langkah Kegiatan:** (Tuliskan langkah-langkah yang jelas, singkat, dan mudah diikuti siswa)
- **Aktivitas/Soal:** (Buat beberapa soal atau tugas relevan yang harus dikerjakan siswa untuk mencapai tujuan kegiatan)
    `
    : ''
}
${
  formData.generatePilihanGanda
    ? `
### **Lampiran 2: Soal Evaluasi Pilihan Ganda**
*Pilihlah salah satu jawaban yang paling tepat!*
\n
*(Buat ${formData.jumlahPilihanGanda} soal pilihan ganda (opsi A, B, C untuk kelas rendah atau A, B, C, D untuk kelas tinggi) yang relevan dengan materi.)*
\n
**Kunci Jawaban:**
*(Sediakan kunci jawaban untuk semua soal pilihan ganda)*
    `
    : ''
}
${
  formData.generateIsian
    ? `
### **Lampiran 3: Soal Evaluasi Isian Singkat**
*Isilah titik-titik di bawah ini dengan jawaban yang benar!*
\n
*(Buat ${formData.jumlahIsian} soal isian singkat yang relevan dengan materi.)*
\n
**Kunci Jawaban:**
*(Sediakan kunci jawaban untuk semua soal isian)*
    `
    : ''
}
  `;
  
  // PENTING: Prompt ini HANYA menggunakan Markdown. TIDAK ADA HTML kecuali diinstruksikan.
  const prompt = `
    Anda adalah ahli dalam pembuatan Rencana Pembelajaran Mendalam (RPM) Kurikulum Merdeka.
    Tugas Anda adalah membuat RPM lengkap dalam format Markdown yang rapi, profesional, dan terstruktur seperti dokumen. Ikuti struktur dan instruksi di bawah ini dengan tepat.

    # PERENCANAAN PEMBELAJARAN

    <table style="border: none; width: 100%; line-height: 1.5;">
      <tbody>
        <tr>
          <td style="border: none; padding: 2px 0; width: 150px; font-weight: bold; vertical-align: top;">Topik</td>
          <td style="border: none; padding: 2px 5px; width: 10px; vertical-align: top;">:</td>
          <td style="border: none; padding: 2px 0; vertical-align: top;">(Buat satu judul topik yang menarik dari materi: "${formData.materi}")</td>
        </tr>
        <tr>
          <td style="border: none; padding: 2px 0; font-weight: bold;">Satuan Pendidikan</td>
          <td style="border: none; padding: 2px 5px;">:</td>
          <td style="border: none; padding: 2px 0;">${formData.namaSatuanPendidikan}</td>
        </tr>
        <tr>
          <td style="border: none; padding: 2px 0; font-weight: bold;">Mata Pelajaran</td>
          <td style="border: none; padding: 2px 5px;">:</td>
          <td style="border: none; padding: 2px 0;">${formData.mapel}</td>
        </tr>
        <tr>
          <td style="border: none; padding: 2px 0; font-weight: bold;">Fase/Kelas</td>
          <td style="border: none; padding: 2px 5px;">:</td>
          <td style="border: none; padding: 2px 0;">(Tentukan Fase berdasarkan Kelas ${formData.kelas}) / ${formData.kelas} / (Tentukan semester ganjil/genap dari bulan saat ini)</td>
        </tr>
        <tr>
          <td style="border: none; padding: 2px 0; font-weight: bold;">Alokasi Waktu</td>
          <td style="border: none; padding: 2px 5px;">:</td>
          <td style="border: none; padding: 2px 0;">${formData.jumlahPertemuan} Pertemuan (${formData.durasi} per pertemuan)</td>
        </tr>
      </tbody>
    </table>

    ---

    ## A. Dimensi Profil Lulusan
    *Buat daftar bernomor dari dimensi yang dipilih. Untuk setiap dimensi, berikan penjelasan singkat (1-2 kalimat) tentang bagaimana dimensi tersebut diintegrasikan ke dalam pembelajaran ini.*
    ${formData.dimensiLulusan.map((dim, index) => `${index + 1}. **${dim}**`).join('\n')}

    ## B. Tujuan Pembelajaran
    *Salin tujuan pembelajaran yang diberikan oleh pengguna. Jika ada beberapa poin, format sebagai daftar berpoin.*
    - ${formData.tujuanPembelajaran.replace(/\n/g, '\n- ')}

    ## C. Praktik Pedagogis
    - **Pendekatan**: Pembelajaran Mendalam
    - **Model Pembelajaran**: ${formData.praktikPedagogis}
    - **Metode Pembelajaran**: (Sebutkan 2-3 metode yang relevan untuk model ${formData.praktikPedagogis}, contoh: Diskusi, Eksperimen, Presentasi)

    ---

    ## D. Langkah Pembelajaran
    *Buat tabel yang merinci kegiatan untuk **setiap pertemuan**. Alokasikan waktu dalam tabel secara proporsional sesuai total durasi.*
    
    *SANGAT PENTING: Aturan format di dalam tabel:*
    *- **GUNAKAN** baris baru (newline) untuk memisahkan item dalam satu sel.*
    *- **JANGAN PERNAH** menggunakan tag HTML \`<br>\` di dalam sel tabel Markdown. Ini adalah larangan mutlak.*
    
    *Contoh Benar (di dalam sel):*
    \`\`\`
    1. Poin pertama.
    2. Poin kedua.
    \`\`\`
    *Contoh Salah:*
    \`\`\`
    1. Poin pertama.<br>2. Poin kedua.
    \`\`\`

    **Pertemuan 1**
    | Kegiatan | Deskripsi | Alokasi Waktu |
    | :--- | :--- | :--- |
    | **Kegiatan Awal** | 1. **Pembukaan:** Guru membuka pelajaran (salam, doa, presensi).\n2. **Apersepsi:** Guru mengaitkan materi sebelumnya dengan materi yang akan dipelajari melalui pertanyaan pemantik.\n3. **Motivasi:** Guru menyampaikan tujuan dan manfaat pembelajaran. | (Alokasikan waktu) |
    | **Kegiatan Inti** | *Rincikan aktivitas guru dan siswa sesuai sintaks model pembelajaran "${formData.praktikPedagogis}". Buat dalam bentuk daftar bernomor yang jelas dan detail.* | (Alokasikan waktu) |
    | **Kegiatan Akhir** | 1. **Kesimpulan:** Siswa dan guru menyimpulkan materi.\n2. **Refleksi:** Siswa menyampaikan apa yang telah dipelajari dan kesulitannya.\n3. **Tindak Lanjut:** Guru memberikan umpan balik dan informasi pertemuan selanjutnya. | (Alokasikan waktu) |

    *(Jika ${formData.jumlahPertemuan} > 1, ulangi format tabel di atas untuk Pertemuan 2, 3, dst.)*

    ---

    ## E. Asesmen Penilaian

    | Jenis Asesmen | Teknik dan Instrumen |
    | :--- | :--- |
    | **Asesmen Awal** | (Jelaskan tekniknya, misal: Tanya jawab lisan di awal pelajaran tentang materi prasyarat) |
    | **Asesmen Proses** | (Jelaskan 2 tekniknya, misal: Observasi keaktifan diskusi, penilaian unjuk kerja saat presentasi) |
    | **Asesmen Akhir** | (Jelaskan tekniknya, misal: Soal formatif singkat atau penilaian produk proyek yang relevan dengan tujuan pembelajaran) |
    
    ---

    <table style="width: 100%; border-collapse: collapse; border: none; font-family: sans-serif;">
      <tbody>
        <tr>
          <td style="border: none; width: 50%; vertical-align: top; padding: 0;">Mengetahui</td>
          <td style="border: none; width: 50%; vertical-align: top; padding: 0; text-align: left;">${currentDate}</td>
        </tr>
        <tr>
          <td style="border: none; padding: 0;">Kepala Sekolah</td>
          <td style="border: none; padding: 0; text-align: left;">Guru Kelas ${formData.kelas}</td>
        </tr>
        <tr>
          <td style="border: none; padding-top: 70px;"><strong>${formData.namaKepalaSekolah}</strong></td>
          <td style="border: none; padding-top: 70px; text-align: left;"><strong>${formData.namaGuru}</strong></td>
        </tr>
        <tr>
          <td style="border: none; padding: 0;">NIP. ${formData.nipKepalaSekolah || '................................'}</td>
          <td style="border: none; padding: 0; text-align: left;">NIP. ${formData.nipGuru || '................................'}</td>
        </tr>
      </tbody>
    </table>

    ${lampiranPrompt}
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    // Final check to remove any stray markdown characters from the start/end
    return response.text.trim().replace(/^```markdown\n/, '').replace(/\n```$/, '');
  } catch (error) {
    console.error("Error generating RPM with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Gagal membuat RPP: ${error.message}`);
    }
    throw new Error("Terjadi kesalahan yang tidak diketahui saat berkomunikasi dengan layanan AI.");
  }
}