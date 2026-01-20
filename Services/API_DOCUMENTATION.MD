# OpenLibrary API Documentation

## Ringkasan API yang Digunakan

Project ini menggunakan OpenLibrary API untuk mengambil data buku berdasarkan genre dan pencarian. Berikut adalah dokumentasi lengkap:

---

## 1. **Subject/Genre API**

Mengambil daftar buku berdasarkan kategori/genre tertentu.

### Base URL

```
https://openlibrary.org/subjects/{subject}.json
```

### Contoh Endpoint yang Digunakan:

#### Fiction Categories

- `https://openlibrary.org/subjects/fantasy.json` - Buku Fantasy
- `https://openlibrary.org/subjects/science_fiction.json` - Science Fiction
- `https://openlibrary.org/subjects/romance.json` - Romance
- `https://openlibrary.org/subjects/horror.json` - Horror
- `https://openlibrary.org/subjects/mystery_and_detective_stories.json` - Mystery
- `https://openlibrary.org/subjects/thriller.json` - Thriller
- `https://openlibrary.org/subjects/historical_fiction.json` - Historical Fiction
- `https://openlibrary.org/subjects/young_adult.json` - Young Adult
- `https://openlibrary.org/subjects/short_stories.json` - Short Stories

#### Children Categories

- `https://openlibrary.org/subjects/children.json` - Children's Books
- `https://openlibrary.org/subjects/picture_books.json` - Picture Books

#### Non-Fiction / Knowledge

- `https://openlibrary.org/subjects/history.json` - History
- `https://openlibrary.org/subjects/biography.json` - Biography
- `https://openlibrary.org/subjects/philosophy.json` - Philosophy
- `https://openlibrary.org/subjects/psychology.json` - Psychology

#### Science

- `https://openlibrary.org/subjects/biology.json` - Biology
- `https://openlibrary.org/subjects/physics.json` - Physics
- `https://openlibrary.org/subjects/mathematics.json` - Mathematics

#### Business & Tech

- `https://openlibrary.org/subjects/business.json` - Business
- `https://openlibrary.org/subjects/management.json` - Management
- `https://openlibrary.org/subjects/entrepreneurship.json` - Entrepreneurship
- `https://openlibrary.org/subjects/computer_science.json` - Computer Science

#### Lifestyle

- `https://openlibrary.org/subjects/cooking.json` - Cooking
- `https://openlibrary.org/subjects/health.json` - Health
- `https://openlibrary.org/subjects/travel.json` - Travel

### Response Format

```json
{
  "works": [
    {
      "key": "/works/OL1234W",
      "title": "Book Title",
      "cover_id": 12345,
      "author_name": ["Author Name"]
    }
  ]
}
```

### Penggunaan dalam Project

File: [app/API/openLibraryGenres.js](openLibraryGenres.js)

- Digunakan di: `app/list/`, `app/ListGenre/` untuk menampilkan buku berdasarkan genre

---

## 2. **Search API**

Mencari buku berdasarkan keyword/judul.

### Base URL

```
https://openlibrary.org/search.json
```

### Query Parameter

```
?q={search_query}
```

### Contoh Request

```
https://openlibrary.org/search.json?q=harry potter
```

### Response Format

```json
{
  "docs": [
    {
      "key": "/works/OL1234W",
      "title": "Book Title",
      "cover_i": 12345,
      "author_name": ["Author Name"],
      "first_publish_year": 1998
    }
  ]
}
```

### Penggunaan dalam Project

File: [app/components/SearchClient.jsx](../components/SearchClient.jsx)

- Digunakan untuk fitur pencarian di halaman Home

---

## 3. **Work Details API**

Mengambil detail lengkap dari sebuah buku berdasarkan Work ID.

### Base URL

```
https://openlibrary.org/works/{id}.json
```

### Contoh Request

```
https://openlibrary.org/works/OL1234W.json
```

### Response Format

```json
{
  "key": "/works/OL1234W",
  "title": "Book Title",
  "description": "Book description",
  "covers": [12345, 12346],
  "authors": [
    {
      "key": "/authors/OL1W",
      "name": "Author Name"
    }
  ]
}
```

### Penggunaan dalam Project

File: [app/detail/[id]/page.jsx](../detail/[id]/page.jsx)

- Digunakan untuk menampilkan detail buku lengkap di halaman detail

---

## 4. **Cover Image API**

Mengambil gambar cover buku.

### Base URL

```
https://covers.openlibrary.org/b/id/{cover_id}-{size}.jpg
```

### Size Options

- `S.jpg` - Small (300px)
- `M.jpg` - Medium (400px) - **Digunakan di project**
- `L.jpg` - Large (500px)

### Contoh Request

```
https://covers.openlibrary.org/b/id/12345-M.jpg
```

### Penggunaan dalam Project

Digunakan di seluruh project untuk menampilkan cover buku:

- `app/list/` components
- `app/ListGenre/` components
- `app/components/SearchResult.jsx`
- `app/detail/[id]/page.jsx`

---

## Field yang Digunakan

### Dari Subject/Genre API:

| Field         | Tipe   | Deskripsi                    |
| ------------- | ------ | ---------------------------- |
| `key`         | string | Unique identifier untuk buku |
| `title`       | string | Judul buku                   |
| `cover_id`    | number | ID cover untuk URL gambar    |
| `author_name` | array  | Daftar nama penulis          |

### Dari Search API:

| Field                | Tipe   | Deskripsi               |
| -------------------- | ------ | ----------------------- |
| `key`                | string | Unique identifier       |
| `title`              | string | Judul buku              |
| `cover_i`            | number | ID cover                |
| `author_name`        | array  | Daftar nama penulis     |
| `first_publish_year` | number | Tahun publikasi pertama |

### Dari Work Details API:

| Field         | Tipe   | Deskripsi            |
| ------------- | ------ | -------------------- |
| `key`         | string | Unique identifier    |
| `title`       | string | Judul buku           |
| `description` | string | Deskripsi buku       |
| `covers`      | array  | Array ID cover       |
| `authors`     | array  | Array detail penulis |

---

## Pagination

### Subject/Genre API

```
https://openlibrary.org/subjects/fantasy.json?limit=50&offset=0
```

Parameters:

- `limit` - Jumlah hasil (default: 50)
- `offset` - Mulai dari item ke- (untuk pagination)

### Search API

```
https://openlibrary.org/search.json?q=harry&limit=100&offset=0
```

Parameters:

- `q` - Search query (required)
- `limit` - Jumlah hasil (default: 100)
- `offset` - Mulai dari item ke-

---

## Rate Limiting

OpenLibrary API memiliki rate limiting:

- **Limit**: ~3 requests per second
- **Recommended**: Implementasi debouncing untuk search (sudah dilakukan di project)

---

## Error Handling

Contoh handling error yang sudah diterapkan:

```javascript
try {
  const res = await fetch(url);
  const data = await res.json();
  // Process data
} catch (error) {
  if (error.name !== "AbortError") {
    console.error("API Error:", error);
    // Set fallback/empty state
  }
}
```

---

## Summary Table

| Endpoint                                 | Purpose            | Used In                           |
| ---------------------------------------- | ------------------ | --------------------------------- |
| `/subjects/{subject}.json`               | Get books by genre | `app/ListGenre/`, `app/list/`     |
| `/search.json?q={query}`                 | Search books       | `app/components/SearchClient.jsx` |
| `/works/{id}.json`                       | Get book details   | `app/detail/[id]/page.jsx`        |
| `covers.openlibrary.org/b/id/{id}-M.jpg` | Get book cover     | All components                    |
