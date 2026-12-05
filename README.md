# LPK 4B — Integrasi API dengan MongoDB Atlas

REST API Express untuk mengelola data `Item` menggunakan MongoDB Atlas dan Mongoose.

## Persiapan

1. Buat cluster MongoDB Atlas, database user, dan izinkan alamat IP aplikasi.
2. Salin `.env.example` menjadi `.env`.
3. Isi `MONGODB_URI` pada `.env` dengan connection string Atlas yang menunjuk ke database `pbp_db`. Ganti placeholder dan URL-encode karakter khusus pada username/password jika diperlukan.
4. Pasang dependency dan jalankan aplikasi:

   ```bash
   npm install
   npm run dev
   ```

   Untuk menjalankan tanpa nodemon, gunakan `npm start`.

Server berjalan di `http://localhost:3000` secara default. Port dapat diubah lewat variabel `PORT`.

## Endpoint

Semua endpoint menggunakan prefix `/api/items` dan menerima/merespons JSON.

| Method | Path | Keterangan |
| --- | --- | --- |
| GET | `/api/items` | Daftar item, terbaru lebih dahulu |
| GET | `/api/items/:id` | Detail item berdasarkan MongoDB ObjectId |
| POST | `/api/items` | Membuat item |
| PUT | `/api/items/:id` | Memperbarui item dan menjalankan validasi schema |
| DELETE | `/api/items/:id` | Menghapus item |

Contoh body untuk `POST` dan `PUT`:

```json
{
  "nama": "Buku",
  "harga": 15000,
  "kategori": "alat tulis"
}
```

`nama` dan `harga` wajib diisi; `harga` tidak boleh negatif. `kategori` default ke `"umum"`. MongoDB membuat `_id`; Mongoose menambahkan `createdAt` dan `updatedAt`.

## Pengujian Postman

Atur `Content-Type: application/json` untuk request yang mengirim body. Jalankan request berikut untuk memeriksa alur CRUD:

1. `POST http://localhost:3000/api/items` — buat item.
2. `GET http://localhost:3000/api/items` — pastikan item muncul; simpan `_id` dari respons.
3. `GET http://localhost:3000/api/items/<id>` — ambil item berdasarkan `_id`.
4. `PUT http://localhost:3000/api/items/<id>` — ubah nilai item.
5. `DELETE http://localhost:3000/api/items/<id>` — hapus item.

Uji persistensi dengan membuat item, menghentikan lalu menjalankan ulang server, dan mengambil daftar item lagi. Untuk luaran praktikum, simpan lima screenshot Postman dan satu screenshot collection `items` di MongoDB Atlas.

## Keamanan konfigurasi

Jangan commit `.env` atau kredensial Atlas. File `.gitignore` sudah mengecualikan `.env`; `.env.example` hanya berisi placeholder.
