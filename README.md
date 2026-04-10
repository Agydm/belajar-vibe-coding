# belajar-vibe-coding

REST API menggunakan **Bun** + **ElysiaJS** + **Drizzle ORM** + **MySQL**.

## Cara Setup

### 1. Install dependencies
```bash
bun install
```

### 2. Setup environment
```bash
cp .env.example .env
```
Edit `.env` sesuai konfigurasi MySQL kamu.

### 3. Push schema ke database
Pastikan MySQL sudah berjalan dan database sudah dibuat, lalu:
```bash
bun db:push
```

### 4. Jalankan server
```bash
bun dev
```
Server berjalan di `http://localhost:3000`

## Endpoints

| Method | URL | Deskripsi |
|--------|-----|-----------|
| GET | `/users` | List semua user |
| GET | `/users/:id` | Get user by ID |
| POST | `/users` | Buat user baru |
| PUT | `/users/:id` | Update user |
| DELETE | `/users/:id` | Hapus user |

## Scripts

| Script | Perintah |
|--------|----------|
| `bun dev` | Jalankan server dengan watch mode |
| `bun start` | Jalankan server |
| `bun db:generate` | Generate migration files |
| `bun db:migrate` | Jalankan migrations |
| `bun db:push` | Push schema langsung ke DB |
