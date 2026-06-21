// Kumpulan kalimat contoh berbahasa Indonesia untuk fitur "Coba Contoh Acak"
// dan chip-chip di tab "Contoh Kalimat". Campuran kalimat sarkastik dan netral
// supaya pengguna bisa membandingkan hasil prediksi.

export interface ExampleSentence {
  id: string;
  text: string;
}

export const exampleSentences: ExampleSentence[] = [
  { id: "ex-01", text: "Wah, hebat sekali, internet lambat pas lagi rapat penting." },
  { id: "ex-02", text: "Terima kasih banyak ya, antrean dua jam buat ambil nomor antrean baru." },
  { id: "ex-03", text: "Cuaca hari ini cukup mendung, sepertinya akan turun hujan sore nanti." },
  { id: "ex-04", text: "Keren banget, laporan dikumpulkan lima menit sebelum deadline lagi." },
  { id: "ex-05", text: "Saya sudah membaca buku itu dan menurut saya isinya cukup informatif." },
  { id: "ex-06", text: "Luar biasa ya, baterai laptop habis pas presentasi di depan klien." },
  { id: "ex-07", text: "Rapat akan dimulai pukul sepuluh pagi di ruang serbaguna lantai dua." },
  { id: "ex-08", text: "Mantap, baru juga dicuci motornya, eh langsung hujan deras." },
  { id: "ex-09", text: "Tim kami berhasil menyelesaikan proyek ini sesuai jadwal yang ditentukan." },
  { id: "ex-10", text: "Pintar sekali ya, lupa bawa charger pas baterai HP tinggal lima persen." },
  { id: "ex-11", text: "Stasiun kereta ini direnovasi tahun lalu dan sekarang lebih nyaman." },
  { id: "ex-12", text: "Wow, koneksi wifi kantor mati lagi pas mau kirim file besar." },
];

export function getRandomExample(excludeText?: string): ExampleSentence {
  const pool = excludeText
    ? exampleSentences.filter((item) => item.text !== excludeText)
    : exampleSentences;
  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}
