class Optimizer {
  optimize(node) {
    if (!node) return node;

    if (node.type === 'Program') {
      node.body = node.body.map(stmt => this.optimize(stmt));
    } else if (node.type === 'BinaryExpression') {
      node.left = this.optimize(node.left);
      node.right = this.optimize(node.right);

      // Constant folding
      if (node.left.type === 'Literal' && node.right.type === 'Literal') {
        if (typeof node.left.value === 'number' && typeof node.right.value === 'number') {
          if (node.operator === '+') return { type: 'Literal', valType: 'NUMBER', value: node.left.value + node.right.value };
          if (node.operator === '-') return { type: 'Literal', valType: 'NUMBER', value: node.left.value - node.right.value };
          if (node.operator === '*') return { type: 'Literal', valType: 'NUMBER', value: node.left.value * node.right.value };
        }
      }
    }
    return node;
  }
}

module.exports = Optimizer;