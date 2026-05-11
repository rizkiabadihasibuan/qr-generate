# QR Code Generator

QR Code Generator adalah project website untuk membuat QR Code dari teks atau URL.  
Project ini menggunakan **React sebagai frontend** dan **PHP + MySQL sebagai backend** untuk menyimpan dan menampilkan riwayat QR Code.

## Struktur Project
Project ini memiliki beberapa folder utama:
- `frontend` → Berisi tampilan website yang dibuat dengan React
- `backend` → Berisi API yang dibuat menggunakan PHP
- `database` → Berisi file database MySQL

## Cara Menjalankan Project
Pertama, import database ke phpMyAdmin menggunakan file:
database/qr_generator_db.sql

Setelah itu pindahkan folder project ke dalam:
xampp/htdocs/qr-code-generator-project

Kemudian cek apakah backend API sudah berjalan dengan membuka:
http://localhost/qr-code-generator-project/backend/api/list.php

Selanjutnya jalankan frontend dengan membuka terminal pada folder frontend lalu jalankan:
cd frontend  
npm install  
npm run dev  

Setelah berhasil dijalankan, buka website di browser melalui:
http://localhost:5173

## Fitur
Website ini memiliki beberapa fitur utama yaitu:
- Membuat QR Code dari teks atau URL
- Menampilkan preview QR Code
- Mengunduh QR Code dalam format PNG
- Menyimpan riwayat QR Code ke database MySQL
- Menampilkan daftar riwayat QR Code
- Menghapus data QR Code

## Teknologi yang Digunakan
Project ini dibuat menggunakan beberapa teknologi berikut:
- HTML
- CSS
- Bootstrap
- JavaScript
- React
- PHP
- MySQL