class ASTNode { constructor(type) { this.type = type; } }

class ProgramNode extends ASTNode {
  constructor(body) { super('Program'); this.body = body; }
}
class VarDeclNode extends ASTNode {
  constructor(name, value) { super('VariableDeclaration'); this.name = name; this.value = value; }
}
class PrintNode extends ASTNode {
  constructor(expression) { super('PrintStatement'); this.expression = expression; }
}
class LiteralNode extends ASTNode {
  constructor(valType, value) { super('Literal'); this.valType = valType; this.value = value; }
}
class IdentifierNode extends ASTNode {
  constructor(name) { super('Identifier'); this.name = name; }
}
class BinaryExpressionNode extends ASTNode {
  constructor(operator, left, right) { super('BinaryExpression'); this.operator = operator; this.left = left; this.right = right; }
}
class IfNode extends ASTNode {
  constructor(test, consequent, alternate) { super('IfStatement'); this.test = test; this.consequent = consequent; this.alternate = alternate; }
}
class WhileNode extends ASTNode {
  constructor(test, body) { super('WhileStatement'); this.test = test; this.body = body; }
}
class FunctionDeclNode extends ASTNode {
  constructor(name, params, body) { super('FunctionDeclaration'); this.name = name; this.params = params; this.body = body; }
}
class ReturnNode extends ASTNode {
  constructor(argument) { super('ReturnStatement'); this.argument = argument; }
}
class CallExpressionNode extends ASTNode {
  constructor(callee, args) { super('CallExpression'); this.callee = callee; this.args = args; }
}
class ArrayNode extends ASTNode {
  constructor(elements) { super('ArrayLiteral'); this.elements = elements; }
}
class MemberExpressionNode extends ASTNode {
  constructor(object, property) { super('MemberExpression'); this.object = object; this.property = property; }
}

module.exports = {
  ProgramNode, VarDeclNode, PrintNode, LiteralNode, IdentifierNode,
  BinaryExpressionNode, IfNode, WhileNode, FunctionDeclNode, ReturnNode, 
  CallExpressionNode, ArrayNode, MemberExpressionNode
};