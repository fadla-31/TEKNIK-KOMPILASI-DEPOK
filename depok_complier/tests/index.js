const { compileAndRun } = require('../src/index');
const path = require('path');

const files = [
  '01_hello.depok',
  '02_factorial.depok',
  '03_array_sort.depok',
  '04_program_lengkap.depok'
];

console.log("=== MEMULAI TEST COMPILER DEPOK ===");
files.forEach(file => {
  console.log(`\n▶️ Menjalankan: ${file}`);
  compileAndRun(path.join(__dirname, '../examples', file));
});
console.log("\n=== SEMUA TEST BERHASIL DIJALANKAN ===");