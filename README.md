# Library Management REST API

REST API sederhana untuk mengelola data `books`, `members`, dan `loans` menggunakan Node.js, Express.js, Prisma ORM, dan SQLite.

## Struktur Folder

```text
tugas-prisma-api/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── screenshot/
├── src/
│   ├── controllers/
│   │   ├── book.controller.js
│   │   ├── loan.controller.js
│   │   └── member.controller.js
│   ├── lib/
│   │   └── prisma.js
│   ├── middlewares/
│   │   ├── error.js
│   │   └── validate.js
│   ├── routes/
│   │   ├── book.routes.js
│   │   ├── loan.routes.js
│   │   └── member.routes.js
│   ├── services/
│   │   ├── book.service.js
│   │   ├── loan.service.js
│   │   └── member.service.js
│   ├── utils/
│   │   └── HttpError.js
│   ├── validators/
│   │   ├── book.schema.js
│   │   ├── loan.schema.js
│   │   └── member.schema.js
│   ├── app.js
│   └── server.js
├── .gitignore
├── package-lock.json
├── package.json
├── prisma.config.ts
└── README.md
```

## Tech Stack

- Node.js (ES Modules)
- Express.js
- Prisma ORM & SQLite
- Zod (request body validation)

## Setup & Menjalankan Proyek

1. Masuk ke folder proyek dan instal dependensi:
   ```bash
   npm install

2. Jalankan migrasi dan generate Prisma Client:
    ```bash
    npx prisma migrate dev
    npx prisma generate

3. Jalankan server:
    ```bash
    npx nodemon src/server.js
    (Server berjalan di http://localhost:3000.)

### Endpoint API
Base URL: http://localhost:3000/api

1. Books (/api/books)  
    GET /api/books — ambil daftar buku (mendukung query q dan page)  
    GET /api/books/:id — ambil detail buku berdasarkan id  
    POST /api/books — tambah buku baru (isbn 13 karakter, title, author, stock)  
    PUT /api/books/:id — perbarui data buku berdasarkan id  
  
2. Members (/api/members)  
    GET /api/members — ambil daftar anggota (mendukung query q dan page)  
    GET /api/members/:id — ambil detail anggota berdasarkan id  
    POST /api/members — tambah anggota baru (name, email)  
    PUT /api/members/:id — perbarui data anggota berdasarkan id  
  
3. Loans (/api/loans)  
    GET /api/loans — ambil daftar peminjaman beserta relasi book dan member  
    GET /api/loans/:id — ambil detail peminjaman berdasarkan id  
    POST /api/loans — buat data peminjaman baru (bookId, memberId, opsional returnedAt)  
    PUT /api/loans/:id — perbarui data peminjaman (misalnya mengisi returnedAt)  
