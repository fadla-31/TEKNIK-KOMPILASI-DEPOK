class CodeGenerator {
  generate(node) {
    switch (node.type) {
      case 'Program':
        return node.body.map(stmt => this.generate(stmt)).join('\n');
      
      case 'VariableDeclaration':
        return `let ${node.name} = ${this.generate(node.value)};`;
      
      case 'PrintStatement':
        return `console.log(${this.generate(node.expression)});`;
      
      case 'Literal':
        return typeof node.value === 'string' ? `"${node.value}"` : node.value;
      
      case 'Identifier':
        return node.name;
      
      case 'BinaryExpression':
        // JIKA OPERATORNYA ADALAH '=', JANGAN DIKASIH TANDA KURUNG BIAR GAK JADI ERROR FUNCTION!
        if (node.operator === '=') {
          return `${this.generate(node.left)} = ${this.generate(node.right)}`;
        }
        return `(${this.generate(node.left)} ${node.operator} ${this.generate(node.right)})`;
      
      case 'IfStatement':
        const cons = node.consequent.map(s => this.generate(s)).join('\n');
        const alt = node.alternate ? node.alternate.map(s => this.generate(s)).join('\n') : '';
        return `if (${this.generate(node.test)}) {\n${cons}\n} else {\n${alt}\n}`;
      
      case 'WhileStatement':
        return `while (${this.generate(node.test)}) {\n${node.body.map(s => this.generate(s)).join('\n')}\n}`;
      
      case 'FunctionDeclaration':
        return `function ${node.name}(${node.params.join(', ')}) {\n${node.body.map(s => this.generate(s)).join('\n')}\n}`;
      
      case 'ReturnStatement':
        return `return ${this.generate(node.argument)};`;
      
      case 'CallExpression':
        return `${this.generate(node.callee)}(${node.args.map(a => this.generate(a)).join(', ')})`;
      
      case 'ArrayLiteral':
        return `[${node.elements.map(e => this.generate(e)).join(', ')}]`;
        
      case 'MemberExpression':
        return `${this.generate(node.object)}[${this.generate(node.property)}]`;

      default:
        throw new Error(`Kagak tau cara generate buat node: ${node.type}`);
    }
  }
}

module.exports = CodeGenerator;