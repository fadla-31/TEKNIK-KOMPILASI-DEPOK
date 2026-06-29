const fs = require('fs');
const Lexer = require('./lexer');       // Otomatis ngarah ke folder lexer/index.js
const Parser = require('./parser');     // Otomatis ngarah ke folder parser/index.js
const SemanticAnalyzer = require('./semantic');
const Optimizer = require('./optimizer');
const CodeGenerator = require('./codegen');

function compileAndRun(filePath) {
  try {
    const sourceCode = fs.readFileSync(filePath, 'utf-8');
    
    const lexer = new Lexer(sourceCode);
    const tokens = lexer.tokenize();

    const parser = new Parser(tokens);
    let ast = parser.parse();

    const analyzer = new SemanticAnalyzer();
    analyzer.analyze(ast);

    const optimizer = new Optimizer();
    ast = optimizer.optimize(ast);

    const codegen = new CodeGenerator();
    const jsCode = codegen.generate(ast);

    eval(jsCode);
  } catch (error) {
    console.error(`💥 [Compiler Error]: ${error.message}`);
  }
}

if (process.argv[2]) {
  compileAndRun(process.argv[2]);
}

module.exports = { compileAndRun };