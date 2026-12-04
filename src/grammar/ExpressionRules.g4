grammar ExpressionRules;

expr
    : '(' expr ')'                                          # parenExpr
    | literal                                               # literalExpr
    | qualifiedName                                         # identifierExpr
    | 'not' expr                                            # logicalNotExpr
    | expr op=('*' | '/' | '%') expr                        # multiplicativeExpr
    | expr op=('+' | '-') expr                              # additiveExpr
    | expr op=('==' | '!=' | '<' | '<=' | '>' | '>=') expr  # comparisonExpr
    | expr 'and' expr                                       # logicalAndExpr
    | expr 'or' expr                                        # logicalOrExpr
    ;

qualifiedName
    : ID ('.' ID)*
    ;

literal
    : INT_LIT
    | FLOAT_LIT
    | BOOL_LIT
    | STRING
    | 'null'
    ;

typeRef
    : baseType=ID ('<' typeArgList '>')? ('[' ']')*
    | baseType=ID '(' typeSizes+=INT_LIT (',' typeSizes+=INT_LIT)* ')'
    ;

typeArgList
    : typeRef (',' typeRef)*
    ;
