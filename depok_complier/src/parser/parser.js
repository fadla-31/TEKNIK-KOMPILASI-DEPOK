const {
  ProgramNode, VarDeclNode, PrintNode, LiteralNode, IdentifierNode,
  BinaryExpressionNode, IfNode, WhileNode, FunctionDeclNode, ReturnNode,
  CallExpressionNode, ArrayNode, MemberExpressionNode
} = require('./ast');

class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.cursor = 0;
  }

  peek() { return this.tokens[this.cursor]; }
  consume() { return this.tokens[this.cursor++]; }

  parse() {
    const body = [];
    while (this.cursor < this.tokens.length) {
      body.push(this.parseStatement());
    }
    return new ProgramNode(body);
  }

  parseStatement() {
    const token = this.peek();
    if (token.type === 'KEYWORD') {
      if (token.value === 'bocah') {
        this.consume(); // lekas 'bocah'
        const idToken = this.consume();
        this.consume(); // lewati '='
        const expr = this.parseExpression();
        if (this.peek() && this.peek().value === ';') this.consume();
        return new VarDeclNode(idToken.value, expr);
      }
      if (token.value === 'teriak') {
        this.consume(); // lewati 'teriak'
        this.consume(); // lewati '('
        const expr = this.parseExpression();
        this.consume(); // lewati ')'
        if (this.peek() && this.peek().value === ';') this.consume();
        return new PrintNode(expr);
      }
      if (token.value === 'kalau') {
        this.consume(); // lewati 'kalau'
        this.consume(); // '('
        const test = this.parseExpression();
        this.consume(); // ')'
        this.consume(); // '{'
        const consequent = [];
        while (this.peek().value !== '}') consequent.push(this.parseStatement());
        this.consume(); // '}'
        
        let alternate = null;
        if (this.peek() && this.peek().value === 'amsyong') {
          this.consume(); // 'amsyong'
          this.consume(); // '{'
          alternate = [];
          while (this.peek().value !== '}') alternate.push(this.parseStatement());
          this.consume(); // '}'
        }
        return new IfNode(test, consequent, alternate);
      }
      if (token.value === 'ngepot') {
        this.consume(); // 'ngepot'
        this.consume(); // '('
        const test = this.parseExpression();
        this.consume(); // ')'
        this.consume(); // '{'
        const body = [];
        while (this.peek().value !== '}') body.push(this.parseStatement());
        this.consume(); // '}'
        return new WhileNode(test, body);
      }
      if (token.value === 'bentukan') {
        this.consume(); // 'bentukan'
        const name = this.consume().value;
        this.consume(); // '('
        const params = [];
        while (this.peek().value !== ')') {
          if (this.peek().type === 'IDENTIFIER') params.push(this.consume().value);
          if (this.peek().value === ',') this.consume();
        }
        this.consume(); // ')'
        this.consume(); // '{'
        const body = [];
        while (this.peek().value !== '}') body.push(this.parseStatement());
        this.consume(); // '}'
        return new FunctionDeclNode(name, params, body);
      }
      if (token.value === 'pulgkam') {
        this.consume(); // 'pulgkam'
        const expr = this.parseExpression();
        if (this.peek() && this.peek().value === ';') this.consume();
        return new ReturnNode(expr);
      }
    }

    // fallback jika expression berdiri sendiri (misal re-assignment atau call)
    const expr = this.parseExpression();
    if (this.peek() && this.peek().value === ';') this.consume();
    return expr;
  }

  parseExpression() {
    let left = this.parsePrimary();

    // parsing binary expression / operator (sederhana)
    if (this.peek() && (this.peek().type === 'OPERATOR' || ['+', '-', '*', '/', '>', '<', '='].includes(this.peek().value))) {
      const op = this.consume().value;
      const right = this.parseExpression();
      return new BinaryExpressionNode(op, left, right);
    }
    return left;
  }

  parsePrimary() {
    const token = this.peek();
    if (!token) throw new Error("Sintaksis terputus mendadak tong!");

    if (token.type === 'NUMBER') return new LiteralNode('NUMBER', this.consume().value);
    if (token.type === 'STRING') return new LiteralNode('STRING', this.consume().value);
    
    // 1. PENANGANAN TANDA KURUNG MATEMATIKA ( ) -> BIAR NGAK NG ACO DI PROGRAM LENGKAP
    if (token.value === '(') {
      this.consume(); // consume '('
      const expr = this.parseExpression();
      this.consume(); // consume ')'
      return expr;
    }

    if (token.value === '[') {
      this.consume(); const elements = [];
      while (this.peek() && this.peek().value !== ']') { 
        elements.push(this.parseExpression()); 
        if (this.peek() && this.peek().value === ',') this.consume(); 
      }
      this.consume(); return new ArrayNode(elements);
    }

    if (token.type === 'IDENTIFIER') {
      let node = new IdentifierNode(this.consume().value);
      while (this.peek() && (this.peek().value === '[' || this.peek().value === '(')) {
        if (this.peek().value === '[') {
          this.consume();
          const prop = this.parseExpression();
          this.consume();
          node = new MemberExpressionNode(node, prop);
        } else if (this.peek().value === '(') {
          this.consume();
          const args = [];
          // DIUBAH: Mengizinkan fungsi kosong tanpa argumen ()
          while (this.peek() && this.peek().value !== ')') {
            args.push(this.parseExpression());
            if (this.peek() && this.peek().value === ',') this.consume();
          }
          this.consume();
          node = new CallExpressionNode(node, args);
        }
      }
      return node;
    }
    throw new Error("Sintaksis ngaco dekat: " + JSON.stringify(token));
  }
}

module.exports = Parser;