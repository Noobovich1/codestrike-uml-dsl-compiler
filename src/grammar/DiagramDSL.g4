grammar DiagramDSL;

program       : 'diagram' diagramType STRING '{' statement* '}' EOF ;
diagramType   : 'state' | 'flowchart' | 'class' | 'er' | 'sequence' ;

statement     : stateDecl | transition ;

stateDecl     : 'state' ID ('[' modifier=ID ']')? ;
transition    : from=ID '->' to=ID (':' label=STRING)? ;

WS            : [ \t\r\n]+ -> skip ;
ID            : [a-zA-Z_][a-zA-Z0-9_]* ;
STRING        : '"' (~["\r\n])* '"' ;
COMMENT       : '//' ~[\r\n]* -> skip ;