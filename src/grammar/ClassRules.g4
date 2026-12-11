grammar ClassRules;

classStatement
    : packageDecl
    | classDecl
    | interfaceDecl
    | enumDecl
    | classRelation
    ;

packageDecl
    : 'package' name=ID classStatement* 'end'
    ;

classDecl
    : isAbstract='abstract'? 'class' name=ID typeParams?
      ('extends' parent=ID)?
      ('implements' ifaceList)?
      classMember* 'end'
    ;

interfaceDecl
    : 'interface' name=ID typeParams? ('extends' ifaceList)?
      classMember* 'end'
    ;

enumDecl
    : 'enum' name=ID ':' enumValue (',' enumValue)*
    ;

enumValue
    : ID
    ;

typeParams
    : '<' ID (',' ID)* '>'
    ;

ifaceList
    : ID (',' ID)*
    ;

classMember
    : visibility? memberModifier* name=ID '(' paramList? ')' (':' returnType=typeRef)?  # methodDecl
    | visibility? memberModifier* name=ID ':' fieldType=typeRef ('=' defaultVal=literal)? # fieldDecl
    ;

visibility
    : 'public' | 'private' | 'protected' | 'package' | '+' | '-' | '#' | '~'
    ;

memberModifier
    : 'static' | 'abstract' | 'final'
    ;

paramList
    : param (',' param)*
    ;

param
    : name=ID ':' paramType=typeRef
    ;

classRelation
    : left=ID leftMult=STRING? relOp=('contains' | 'aggregates' | 'associates') rightMult=STRING? right=ID (':' label=STRING)?
    | left=ID relOp=('depends' | 'extends' | 'implements') right=ID (':' label=STRING)?
    ;
