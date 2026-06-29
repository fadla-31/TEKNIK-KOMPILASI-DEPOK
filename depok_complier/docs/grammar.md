(* Program Utama *)
Program             = { Statement } ;

(* Macam-macam Statement *)
Statement           = VarDeclaration
                    | PrintStatement
                    | IfStatement
                    | WhileStatement
                    | FunctionDeclaration
                    | ReturnStatement
                    | ExpressionStatement ;

(* Deklarasi Variabel & Assign *)
VarDeclaration      = "bocah" Identifier "=" Expression [ ";" ] ;
ExpressionStatement = Expression [ ";" ] ;

(* Cetak Output *)
PrintStatement      = "teriak" "(" Expression ")" [ ";" ] ;

(* Kondisional (If-Else) *)
IfStatement         = "kalau" "(" Expression ")" "{" { Statement } "}" 
                      [ "amsyong" "{" { Statement } "}" ] ;

(* Perulangan (While Loop) *)
WhileStatement      = "ngepot" "(" Expression ")" "{" { Statement } "}" ;

(* Fungsi / Method *)
FunctionDeclaration = "bentukan" Identifier "(" [ ParamList ] ")" "{" { Statement } "}" ;
ParamList           = Identifier { "," Identifier } ;
ReturnStatement     = "pulgkam" Expression [ ";" ] ;

(* Ekspresi & Operasi *)
Expression          = BinaryExpression | Primary ;
BinaryExpression    = Primary Operator Expression ;
Operator            = "+" | "-" | "*" | "/" | "==" | "!=" | "<" | ">" | "<=" | ">=" ;

(* Tipe Data Dasar & Pemanggilan *)
Primary             = Number
                    | String
                    | ArrayLiteral
                    | CallExpression
                    | MemberExpression
                    | Identifier ;

ArrayLiteral        = "[" [ Expression { "," Expression } ] "]" ;
CallExpression      = Identifier "(" [ ArgsList ] ")" ;
ArgsList            = Expression { "," Expression } ;
MemberExpression    = Identifier "[" Expression "]" ;

(* Token Dasar *)
Identifier          = Letter { Letter | Digit | "_" } ;
Number              = Digit { Digit } ;
String              = '"' { AnyCharExceptQuote } '"' ;
Letter              = "a" | "b" | ... | "z" | "A" | "B" | ... | "Z" ;
Digit               = "0" | "1" | ... | "9" ;