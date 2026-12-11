lexer grammar CommonLexer;

BOOL_LIT        : 'true' | 'false' ;
FLOAT_LIT       : [0-9]+ '.' [0-9]+ ;
INT_LIT         : [0-9]+ ;
ID              : [a-zA-Z_][a-zA-Z0-9_]* ;
STRING          : '"' (~["\r\n])* '"' ;

WS              : [ \t\r\n]+ -> skip ;
LINE_COMMENT    : '//' ~[\r\n]* -> skip ;
BLOCK_COMMENT   : '/*' .*? '*/' -> skip ;
