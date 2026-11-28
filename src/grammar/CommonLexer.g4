lexer grammar CommonLexer;

BOOL_LIT        : 'true' | 'false' ;
ID              : [a-zA-Z_][a-zA-Z0-9_]* ;
INT_LIT         : [0-9]+ ;
FLOAT_LIT       : [0-9]+ '.' [0-9]+ ;
STRING          : '"' (~["\r\n])* '"' ;

WS              : [ \t\r\n]+ -> skip ;
LINE_COMMENT    : '//' ~[\r\n]* -> skip ;
BLOCK_COMMENT   : '/*' .*? '*/' -> skip ;