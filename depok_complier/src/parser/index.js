const {
  ProgramNode, VarDeclNode, PrintNode, LiteralNode, IdentifierNode,
  BinaryExpressionNode, IfNode, WhileNode, FunctionDeclNode, ReturnNode,
  CallExpressionNode, ArrayNode, MemberExpressionNode
} = require('../ast');

class Parser {
  constructor(tokens) { this.tokens = tokens; this.cursor = 0; }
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
    if (token && token.type === 'KEYWORD') {
      if (token.value === 'bocah') {
        this.consume(); // 'bocah'
        const idToken = this.consume();
        this.consume(); // '='
        const expr = this.parseExpression();
        if (this.peek() && this.peek().value === ';') this.consume();
        return new VarDeclNode(idToken.value, expr);
      }
      if (token.value === 'teriak') {
        this.consume(); // 'teriak'
        if (this.peek() && this.peek().value === '(') this.consume();
        const expr = this.parseExpression(); 
        if (this.peek() && this.peek().value === ')') this.consume();
        if (this.peek() && this.peek().value === ';') this.consume();
        return new PrintNode(expr);
      }
      if (token.value === 'kalau') {
        this.consume(); // 'kalau'
        if (this.peek() && this.peek().value === '(') this.consume();
        const test = this.parseExpression(); 
        if (this.peek() && this.peek().value === ')') this.consume();
        if (this.peek() && this.peek().value === '{') this.consume();
        
        const consequent = [];
        while (this.peek() && this.peek().value !== '}') {
          consequent.push(this.parseStatement());
        }
        if (this.peek() && this.peek().value === '}') this.consume(); // KUNCI: Makan '}' milik kalau
        
        let alternate = null;
        if (this.peek() && this.peek().value === 'amsyong') {
          this.consume(); // Makan 'amsyong'
          if (this.peek() && this.peek().value === '{') this.consume(); // Makan '{'
          alternate = [];
          while (this.peek() && this.peek().value !== '}') {
            alternate.push(this.parseStatement());
          }
          if (this.peek() && this.peek().value === '}') this.consume(); // Makan '}' milik amsyong
        }
        return new IfNode(test, consequent, alternate);
      }
      if (token.value === 'ngepot') {
        this.consume(); // 'ngepot'
        if (this.peek() && this.peek().value === '(') this.consume();
        const test = this.parseExpression(); 
        if (this.peek() && this.peek().value === ')') this.consume();
        if (this.peek() && this.peek().value === '{') this.consume();
        const body = [];
        while (this.peek() && this.peek().value !== '}') {
          body.push(this.parseStatement());
        }
        if (this.peek() && this.peek().value === '}') this.consume();
        return new WhileNode(test, body);
      }
      if (token.value === 'bentukan') {
        this.consume(); // 'bentukan'
        const name = this.consume().value;
        if (this.peek() && this.peek().value === '(') this.consume();
        
        const params = [];
        while (this.peek() && this.peek().value !== ')') {
          if (this.peek().type === 'IDENTIFIER') {
            params.push(this.consume().value);
          } else {
            this.consume();
          }
          if (this.peek() && this.peek().value === ',') this.consume();
        }
        if (this.peek() && this.peek().value === ')') this.consume();
        if (this.peek() && this.peek().value === '{') this.consume();
        
        const body = [];
        while (this.peek() && this.peek().value !== '}') {
          body.push(this.parseStatement());
        }
        if (this.peek() && this.peek().value === '}') this.consume();
        return new FunctionDeclNode(name, params, body);
      }
      if (token.value === 'pulgkam') {
        this.consume(); // 'pulgkam'
        const expr = this.parseExpression();
        if (this.peek() && this.peek().value === ';') this.consume();
        return new ReturnNode(expr);
      }
    }
    const expr = this.parseExpression();
    if (this.peek() && this.peek().value === ';') this.consume();
    return expr;
  }

  parseExpression() {
    return this.parseAssignment();
  }

  parseAssignment() {
    let left = this.parseCompare();
    if (this.peek() && this.peek().value === '=') {
      const op = this.consume().value;
      const right = this.parseAssignment();
      left = new BinaryExpressionNode(op, left, right);
    }
    return left;
  }

  parseCompare() {
    let left = this.parseAdditive();
    while (this.peek() && (this.peek().type === 'OPERATOR' || ['>', '<', '==', '<=', '>=', '!='].includes(this.peek().value))) {
      const op = this.consume().value;
      const right = this.parseAdditive();
      left = new BinaryExpressionNode(op, left, right);
    }
    return left;
  }

  parseAdditive() {
    let left = this.parseMultiplicative();
    while (this.peek() && ['+', '-'].includes(this.peek().value)) {
      const op = this.consume().value;
      const right = this.parseMultiplicative();
      left = new BinaryExpressionNode(op, left, right);
    }
    return left;
  }

  parseMultiplicative() {
    let left = this.parsePrimary();
    while (this.peek() && ['*', '/'].includes(this.peek().value)) {
      const op = this.consume().value;
      const right = this.parsePrimary();
      left = new BinaryExpressionNode(op, left, right);
    }
    return left;
  }

  parsePrimary() {
    const token = this.peek();
    if (!token) throw new Error("Sintaksis terputus mendadak tong!");

    if (token.type === 'NUMBER') return new LiteralNode('NUMBER', this.consume().value);
    if (token.type === 'STRING') return new LiteralNode('STRING', this.consume().value);
    
    if (token.value === '(') {
      this.consume(); // consume '('
      const expr = this.parseExpression();
      if (this.peek() && this.peek().value === ')') this.consume(); // consume ')'
      return expr;
    }

    if (token.value === '[') {
      this.consume(); const elements = [];
      while (this.peek() && this.peek().value !== ']') { 
        elements.push(this.parseExpression()); 
        if (this.peek() && this.peek().value === ',') this.consume(); 
      }
      if (this.peek() && this.peek().value === ']') this.consume();
      return new ArrayNode(elements);
    }

    if (token.type === 'IDENTIFIER') {
      // MAJUKAN KURSOR DULU DENGAN CONSUME BIAR PEEK() SELANJUTNYA ADALAH TANDA KURUNG '(' ATAU '['
      let node = new IdentifierNode(this.consume().value);
      
      while (this.peek() && (this.peek().value === '[' || this.peek().value === '(')) {
        if (this.peek().value === '[') {
          this.consume(); // consume '['
          const prop = this.parseExpression();
          if (this.peek() && this.peek().value === ']') this.consume(); // consume ']'
          node = new MemberExpressionNode(node, prop);
        } else if (this.peek().value === '(') {
          this.consume(); // consume '('
          const args = [];
          while (this.peek() && this.peek().value !== ')') {
            args.push(this.parseExpression());
            if (this.peek() && this.peek().value === ',') this.consume();
          }
          if (this.peek() && this.peek().value === ')') this.consume(); // consume ')'
          node = new CallExpressionNode(node, args);
        }
      }
      return node;
    }
    throw new Error("Sintaksis ngaco dekat: " + JSON.stringify(token));
  }
}

module.exports = Parser;