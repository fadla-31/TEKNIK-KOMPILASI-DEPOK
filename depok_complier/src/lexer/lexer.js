class Lexer {
  constructor(input) {
    this.input = input;
    this.cursor = 0;
  }

  tokenize() {
    const tokens = [];
    while (this.cursor < this.input.length) {
      let char = this.input[this.cursor];

      // Lewati whitespace & komentar
      if (/\s/.test(char)) { this.cursor++; continue; }
      if (char === '#') {
        while (this.cursor < this.input.length && this.input[this.cursor] !== '\n') this.cursor++;
        continue;
      }

      // String
      if (char === '"') {
        let str = "";
        this.cursor++; // lewati kutip buka
        while (this.cursor < this.input.length && this.input[this.cursor] !== '"') {
          str += this.input[this.cursor];
          this.cursor++;
        }
        this.cursor++; // lewati kutip tutup
        tokens.push({ type: 'STRING', value: str });
        continue;
      }

      // Angka
      if (/\d/.test(char)) {
        let num = "";
        while (this.cursor < this.input.length && /\d/.test(this.input[this.cursor])) {
          num += this.input[this.cursor];
          this.cursor++;
        }
        tokens.push({ type: 'NUMBER', value: parseInt(num, 10) });
        continue;
      }

      // Identifiers / Keywords
      if (/[a-zA-Z_]/.test(char)) {
        let id = "";
        while (this.cursor < this.input.length && /[a-zA-Z0-9_]/.test(this.input[this.cursor])) {
          id += this.input[this.cursor];
          this.cursor++;
        }
        
        if (['bocah', 'teriak', 'kalau', 'amsyong', 'bentukan', 'pulgkam', 'ngepot'].includes(id)) {
          tokens.push({ type: 'KEYWORD', value: id });
        } else {
          tokens.push({ type: 'IDENTIFIER', value: id });
        }
        continue;
      }

      // Operator & Simbol Multikarakter (<=, >=)
      if ((char === '<' || char === '>') && this.input[this.cursor + 1] === '=') {
        tokens.push({ type: 'OPERATOR', value: char + '=' });
        this.cursor += 2;
        continue;
      }

      // Simbol Tunggal
      if (['=', '+', '-', '*', '/', '(', ')', '{', '}', ',', ';', '[', ']'].includes(char)) {
        tokens.push({ type: 'SYMBOL', value: char });
        this.cursor++;
        continue;
      }

      throw new Error(`Karakter gak dikenal di Depok: "${char}" pada posisi ${this.cursor}`);
    }
    return tokens;
  }
}

module.exports = Lexer;