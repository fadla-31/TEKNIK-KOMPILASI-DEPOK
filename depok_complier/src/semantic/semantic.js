class SemanticAnalyzer {
  constructor() {
    this.symTable = new Set();
  }

  analyze(node) {
    if (!node) return;

    if (node.type === 'Program') {
      node.body.forEach(stmt => this.analyze(stmt));
    } else if (node.type === 'VariableDeclaration') {
      this.symTable.add(node.name);
      this.analyze(node.value);
    } else if (node.type === 'Identifier') {
      // Peringatan jika variabel belum di-init (Sederhana)
    } else if (node.type === 'BinaryExpression') {
      this.analyze(node.left);
      this.analyze(node.right);
    } else if (node.type === 'IfStatement') {
      this.analyze(node.test);
      node.consequent.forEach(s => this.analyze(s));
      if (node.alternate) node.alternate.forEach(s => this.analyze(s));
    }
  }
}

module.exports = SemanticAnalyzer;