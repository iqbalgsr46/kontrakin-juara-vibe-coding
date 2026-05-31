<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/c8d24b46-3695-430f-9cd3-fe11a6dfd2fd

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Demo Mode
Aplikasi menyediakan **Demo Mode** untuk kebutuhan presentasi cepat. Demo Mode menggunakan data simulasi tanpa menulis ke backend, sehingga akses terasa instan tanpa loading dari Firebase. Mode real tetap tersedia menggunakan Firebase Authentication, Firestore, dan Firebase Storage apabila login secara normal.

## AI Assistant
Fitur **Kontrakin AI Assistant** membantu pencari mendapatkan rekomendasi kontrakan secara cepat.
- Versi saat ini menggunakan demo response/local intelligence yang terasa natural dan *lively* untuk kebutuhan presentasi yang cepat dan interaktif tanpa loading API.
- Ke depannya dapat dengan mudah diintegrasikan dengan **Gemini API** agar rekomendasi lebih cerdas, kontekstual, dan personal.

---

## Tentang Kontrakin (Digitalisasi Ekosistem Kontrakan Petak Lokal)

### 1. Problem
Pencarian kontrakan petak/kamar sewa lokal masih dilakukan secara konvensional. Pencari kontrakan (mahasiswa, pekerja, perantau) kesulitan menemukan hunian yang transparan terkait harga, fasilitas, dan ketersediaan unit karena informasi hanya tersebar melalui spanduk atau mulut ke mulut. Di sisi lain, *owner* kontrakan masih mengelola properti, mencatat data penyewa, dan mengurus status unit kosong secara manual.

### 2. Target Audience
- **Pencari Kontrakan:** Mahasiswa, pekerja kawasan industri, dan perantau yang membutuhkan hunian dengan budget terjangkau dan spesifikasi jelas.
- **Owner Properti:** Pemilik rumah sewa lokal atau juragan kontrakan petak yang ingin memasarkan propertinya secara digital dan mengelola unit dengan rapi.

### 3. Solution
**Kontrakin** hadir sebagai *marketplace* berbasis *role* (Owner & Pencari) khusus untuk kontrakan petak. Aplikasi ini menyediakan sistem pengelolaan properti bagi owner dan katalog pencarian bagi penyewa. Didukung dengan integrasi Firebase Auth (Login), Firestore (Database Real-time), dan Firebase Storage (Manajemen Foto). Tersedia **Demo Mode** untuk kebutuhan *showcase* presentasi dengan loading seketika.

### 4. Value Proposition & Uniqueness
- **Fokus Lokal:** Tidak bersaing di ranah apartemen atau hotel, tapi mendigitalisasi pasar kontrakan petak.
- **Asisten AI:** Dilengkapi dengan *Kontrakin AI Assistant* yang membantu pengguna memfilter kontrakan berdasarkan budget, lokasi, dan preferensi.
- **Transparansi & Efisiensi:** Memudahkan pencari membandingkan harga/fasilitas dan membantu owner memasarkan propertinya.

### 5. The Wow Factor (Tech Stack)
Aplikasi ini dikembangkan menggunakan *workflow* pengembangan AI tingkat lanjut:
- **Google AI Studio** untuk perancangan ide & prototype awal.
- **Google Antigravity** sebagai agen AI mandiri yang mengeksekusi *multi-file codebase*.
- **Firebase Ecosystem** (Auth, Firestore, Storage) untuk backend.
- **Next.js & Tailwind CSS** untuk UI/UX yang modern, *colorful*, dan *friendly*.
