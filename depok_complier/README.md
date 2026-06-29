# 🌿 Compiler Basa Sunda → JavaScript

> Tugas UAS — Compiler Mini menggunakan Bahasa Daerah Sunda

---

## 📁 Struktur Folder

```
sunda-compiler/
├── src/
│   ├── index.js              ← Entry point (CLI utama)
│   ├── lexer/
│   │   └── lexer.js          ← Tokenizer (15%)
│   ├── parser/
│   │   └── parser.js         ← Recursive Descent Parser (15%)
│   ├── ast/
│   │   └── ast.js            ← AST Printer & Stats (10%)
│   ├── semantic/
│   │   └── semantic.js       ← Semantic Analyzer (10%)
│   ├── optimizer/
│   │   └── optimizer.js      ← Code Optimizer (bagian dari semantic)
│   └── codegen/
│       └── codegen.js        ← Code Generator → JS (10%)
│
├── examples/
│   ├── 01_hello.sunda        ← Hello World
│   ├── 02_factorial.sunda    ← Rekursi & fungsi
│   ├── 03_array_sort.sunda   ← Array & Bubble Sort
│   └── 04_program_lengkap.sunda ← Semua fitur
│
├── tests/
│   └── test.js               ← Test suite otomatis
│
├── docs/
│   └── grammar.md            ← Desain bahasa / BNF (10%)
│
└── README.md
```

---

## 🚀 Cara Instalasi

```bash
# 1. Clone / extract project
cd sunda-compiler

# 2. (Opsional) Install http-server untuk web IDE
npm install
```

Node.js diperlukan (versi 14+). Tidak ada dependency eksternal untuk compiler-nya.

---

## 💻 Cara Pakai (CLI)

### Compile file .sunda

```bash
node src/index.js examples/01_hello.sunda
```

### Lihat token (hasil Lexer)

```bash
node src/index.js examples/02_factorial.sunda --tokens
```

### Lihat AST

```bash
node src/index.js examples/03_array_sort.sunda --ast
```

### Lihat laporan semantic

```bash
node src/index.js examples/04_program_lengkap.sunda --semantic
```

### Semua tahapan sekaligus

```bash
node src/index.js examples/04_program_lengkap.sunda --all
```

### Simpan output JavaScript

```bash
node src/index.js examples/02_factorial.sunda --out output.js
node output.js   # Jalankan hasilnya!
```

---

## 📝 Sintaks Basa Sunda

### Variabel

```sunda
eusi x = 10
eusi nama = "Asep"
eusi aktif = leres
```

### Percabangan

```sunda
lamun (x > 5) {
  nyerat("gede")
} upami_teu {
  nyerat("leutik")
}
```

### Loop

```sunda
// While
bari (i < 10) {
  nyerat(i)
  i = i + 1
}

// For
kanggo (eusi i = 0; i < 5; i = i + 1) {
  nyerat(i)
}
```

### Fungsi

```sunda
fungsi tambah(a, b) {
  balik a + b
}
eusi hasil = tambah(3, 7)
nyerat(hasil)
```

### Array

```sunda
eusi angka = susunan[10, 20, 30, 40]
nyerat(angka[0])   // → 10
angka[1] = 99
```

### Boolean & Operator Logika

```sunda
eusi p = leres
eusi q = salah
lamun (p jeung teu q) {
  nyerat("Kondisi leres!")
}
lamun (p atawa q) {
  nyerat("Salah sahiji leres")
}
```

---

## 🧪 Menjalankan Test

```bash
node tests/test.js
```

Output:

```
╔══════════════════════════════════╗
║  Test Suite Compiler Basa Sunda  ║
╚══════════════════════════════════╝

── 1. Lexer ──
  ✓ Tokenisasi keyword eusi
  ✓ Tokenisasi keyword lamun/upami_teu
  ... (25 test cases)

╔══════════════════════════════════╗
║  Hasil: 25 lulus,  0 gagal       ║
╚══════════════════════════════════╝
```

---

## 📊 Pembagian Bobot Nilai

| Komponen              | File                         | Bobot    |
| --------------------- | ---------------------------- | -------- |
| Desain Bahasa/Grammar | `docs/grammar.md`            | 10%      |
| Lexer                 | `src/lexer/lexer.js`         | 15%      |
| Parser                | `src/parser/parser.js`       | 15%      |
| AST                   | `src/ast/ast.js`             | 10%      |
| Semantic + Optimizer  | `src/semantic/semantic.js`   | 10%      |
| Code Optimization     | `src/optimizer/optimizer.js` | 10%      |
| Code Generation       | `src/codegen/codegen.js`     | 10%      |
| Dokumentasi (Video)   | YouTube                      | 20%      |
| **Total**             |                              | **100%** |

---

## 🔑 Keyword Lengkap

| Sunda     | JavaScript  |
| --------- | ----------- |
| eusi      | let         |
| fungsi    | function    |
| balik     | return      |
| lamun     | if          |
| upami_teu | else        |
| bari      | while       |
| kanggo    | for         |
| nyerat    | console.log |
| leres     | true        |
| salah     | false       |
| susunan   | array []    |
| jeung     | &&          |
| atawa     | \|\|        |
| teu       | !           |
| eureun    | break       |
| teruskeun | continue    |

---

_Dibuat pikeun Tugas UAS — Kompiler Basa Sunda_
