class Lexer {
  constructor(input) { this.input = input; this.cursor = 0; }
  tokenize() {
    const tokens = [];
    while (this.cursor < this.input.length) {
      let char = this.input[this.cursor];
      
      if (/\s/.test(char)) { this.cursor++; continue; }
      if (char === '#') {
        while (this.cursor < this.input.length && this.input[this.cursor] !== '\n') this.cursor++;
        continue;
      }
      if (char === '"') {
        let str = ""; this.cursor++;
        while (this.cursor < this.input.length && this.input[this.cursor] !== '"') { str += this.input[this.cursor]; this.cursor++; }
        this.cursor++; tokens.push({ type: 'STRING', value: str }); continue;
      }

      // 🔥 UPDATE DI SINI: Ngebaca angka bulat DAN angka desimal pakai parseFloat
      if (/\d/.test(char)) {
        let num = "";
        while (this.cursor < this.input.length && (/\d/.test(this.input[this.cursor]) || this.input[this.cursor] === '.')) {
          num += this.input[this.cursor];
          this.cursor++;
        }
        tokens.push({ type: 'NUMBER', value: parseFloat(num) });
        continue;
      }

      if (/[a-zA-Z_]/.test(char)) {
        let id = "";
        while (this.cursor < this.input.length && /[a-zA-Z0-9_]/.test(this.input[this.cursor])) { id += this.input[this.cursor]; this.cursor++; }
        if (['bocah', 'teriak', 'kalau', 'amsyong', 'bentukan', 'pulgkam', 'ngepot'].includes(id)) {
          tokens.push({ type: 'KEYWORD', value: id });
        } else { tokens.push({ type: 'IDENTIFIER', value: id }); }
        continue;
      }

      // Deteksi <, >, <=, >= secara cerdas sebagai OPERATOR
      if (char === '<' || char === '>') {
        if (this.input[this.cursor + 1] === '=') {
          tokens.push({ type: 'OPERATOR', value: char + '=' });
          this.cursor += 2;
        } else {
          tokens.push({ type: 'OPERATOR', value: char });
          this.cursor++;
        }
        continue;
      }

      // Simbol murni 
      if (['=', '+', '-', '*', '/', '(', ')', '{', '}', ',', ';', '[', ']'].includes(char)) {
        tokens.push({ type: 'SYMBOL', value: char }); this.cursor++; continue;
      }
      throw new Error(`Karakter gak dikenal di Depok: "${char}"`);
    }
    return tokens;
  }
}
module.exports = Lexer;