# Laporan Review Frontend PintarMenabung (Phase 2)

## Ringkasan Penilaian
**Status:** ⚠️ TIDAK LULUS (Perlu Perbaikan Signifikan)

Hasil review kodingan frontend menunjukkan bahwa meskipun fitur dasar (CRUD) berjalan, peserta **mengabaikan instruksi detail (Requirements)** yang sangat krusial dalam penilaian kompetisi LKS. Kerapian kode cukup baik, namun User Experience (UX) dan kepatuhan terhadap soal sangat kurang.

---

## 🛑 Kekurangan Kritis (Critical Issues)

### 1. Shortcut Keyboard Tidak Ada (Nilai: 0)
**Requirement:** Aplikasi harus mendukung shortcut `Alt+W`, `Alt+N`, `Alt+T`, dan `Esc` di halaman Overview dan Wallet.
**Temuan:**
-   Sama sekali tidak ditemukan implementasi event listener (`window.addEventListener('keydown', ...)`) atau library shortcut (seperti `react-hotkeys`) di file `Overview.jsx` dan `Wallet.jsx`.
-   **Dampak:** Poin instruksi ini hangus total.

### 2. Tampilan Transaksi Tidak Dikelompokkan (Date Grouping)
**Requirement:** *"Only show the date once per group; hide if it's the same as the previous transaction’s date."*
**Temuan:**
-   Di `Overview.jsx`, setiap baris transaksi menampilkan tanggal.
-   **Kode Salah:**
    ```jsx
    // Overview.jsx
    {transactions.map((item, i) => (
        <div ...>
            ...
            {formatDate(item.date)} {/* Selalu ditampilkan */}
        </div>
    ))}
    ```
-   **Seharusnya:** Mengecek apakah `item.date == transactions[i-1].date`, jika ya, sembunyikan tanggal.

### 3. Validasi Input "Tahun" Sangat Buruk
**Requirement:** *"Year selection range: from 2015 to 2030."*
**Temuan:**
-   Di `Wallet.jsx`, input tahun hanya berupa text field biasa.
    ```jsx
    <input onChange={e => setYear(e.target.value)} type="text" placeholder="year" />
    ```
-   **Masalah:** User bisa memasukkan huruf atau tahun di luar range. Seharusnya menggunakan elemen `<select>` atau validasi `min/max`.

### 4. Logika Transfer Uang Berbahaya
**Temuan:**
-   Fitur transfer di `Wallet.jsx` menembak 2 Endpoint API terpisah secara manual.
    ```jsx
    // Wallet.jsx
    const res = await fetch(..., "POST"); // Kurangi saldo pengirim
    const res2 = await fetch(..., "POST"); // Tambah saldo penerima
    ```
-   **Masalah:** Ini bukan *Atomic Transaction*. Jika fetch pertama sukses (uang berkurang) tapi fetch kedua gagal (internet putus), uang user hilang.
-   **UX Masalah:** User harus memilih category manual untuk sisi pengirim dan penerima, yang sangat membingungkan dan rawan error.

### 5. Pelanggaran SPA (Single Page Application)
**Temuan:**
-   Di `Login.jsx` dan `Register.jsx`, navigasi menggunakan tag `<a>`:
    ```jsx
    <a href="login.html">Login</a>
    ```
-   **Masalah:** Ini menyebabkan browser melakukan *Refresh* halaman penuh, memuat ulang semua aset JS/CSS. Seharusnya menggunakan komponen `<Link to="/login">` dari `react-router-dom`.

---

## ⚠️ Isu Lainnya

1.  **Hardcoded Colors:** Warna kategori bergantung pada data API sepenuhnya tanpa fallback logic untuk memastikan Expense=Merah dan Income=Hijau.
2.  **No Loading State:** Tidak ada indikator loading saat fetch data, membuat aplikasi terasa "lag" jika koneksi lambat.

## ✅ Rekomendasi Perbaikan
1.  **Implementasi `useEffect` untuk Shortcut** di `App.jsx` atau per halaman.
2.  **Perbaiki Loop Transaksi** di Overview untuk logic *Grouping Date*.
3.  **Ganti Input Tahun** menjadi `<select>`.
4.  **Refactor Transfer:** Gunakan logic yang lebih aman atau validasi ketat di frontend.
5.  **Ganti `<a>` dengan `<Link>`** di semua halaman.
