grammar DiagramDSL;

// ==========================================
// ROOT PROGRAM & GLOBAL DIRECTIVES
// ==========================================

program
    : 'diagram' diagramType title=STRING '{'
          directive*
          statement*
      '}' EOF
    ;

diagramType
    : 'state'
    | 'flowchart'
    | 'class'
    | 'er'
    | 'sequence'
    ;

directive
    : '@' 'direction' dir=('TB' | 'BT' | 'LR' | 'RL')
    | '@' 'theme' themeName=STRING
    | '@' 'autonumber'
    ;

statement
    : stateStatement
    | flowchartStatement
    | classStatement
    | erStatement
    | sequenceStatement
    | commonTransition
    | noteStatement
    ;

commonTransition
    : from=stateEndpoint arrow=transitionArrow to=stateEndpoint
      ('[' guard=expr ']')?
      (':' label=STRING)?
      ('/' effect=STRING)?
    ;

stateEndpoint
    : '[*]'
    | ID
    ;

transitionArrow
    : '->'
    | '-->'
    | '->>'
    | '-->>'
    | '-x'
    ;

noteStatement
    : 'note' notePosition target=ID ':' text=STRING
    ;

notePosition
    : 'left' 'of'
    | 'right' 'of'
    | 'over'
    ;

// ==========================================
// 1. STATE MACHINE GRAMMAR
// ==========================================

stateStatement
    : stateDecl
    | compositeStateDecl
    | pseudoStateDecl
    ;

stateDecl
    : 'state' name=ID ('as' alias=STRING)? stateModifier? stateBody?
    ;

compositeStateDecl
    : 'composite' 'state' name=ID ('as' alias=STRING)? '{'
          stateInnerStatement*
      '}'
    ;

stateInnerStatement
    : stateDecl
    | compositeStateDecl
    | pseudoStateDecl
    | commonTransition
    ;

pseudoStateDecl
    : 'state' name=ID '[' kind=('choice' | 'fork' | 'join' | 'history') ']'
    ;

stateModifier
    : '[' mod=('initial' | 'final') ']'
    ;

stateBody
    : '{' stateBehavior* '}'
    ;

stateBehavior
    : phase=('entry' | 'exit' | 'do') '/' action=STRING
    ;

// ==========================================
// 2. FLOWCHART GRAMMAR
// ==========================================

flowchartStatement
    : nodeDecl
    | subgraphDecl
    | conditionalFlow
    ;

nodeDecl
    : 'node' name=ID nodeShape? label=STRING? styleAnnotation?
    ;

nodeShape
    : '[' shape=('process' | 'decision' | 'io' | 'terminal' | 'database' | 'subroutine' | 'circle') ']'
    ;

subgraphDecl
    : 'subgraph' name=ID label=STRING? '{'
          (flowchartStatement | commonTransition)*
      '}'
    ;

conditionalFlow
    : 'branch' conditionNode=ID '{'
          'yes' '->' yesTarget=ID (':' yesLabel=STRING)?
          'no'  '->' noTarget=ID  (':' noLabel=STRING)?
      '}'
    ;

styleAnnotation
    : '@style' '(' styleProp (',' styleProp)* ')'
    ;

styleProp
    : prop=('fill' | 'stroke' | 'color') ':' val=STRING
    ;

// ==========================================
// 3. UML CLASS DIAGRAM GRAMMAR
// ==========================================

classStatement
    : packageDecl
    | classDecl
    | interfaceDecl
    | enumDecl
    | classRelation
    ;

packageDecl
    : 'package' name=ID '{'
          classStatement*
      '}'
    ;

classDecl
    : isAbstract='abstract'? 'class' name=ID typeParams?
      ('extends' parent=ID)?
      ('implements' ifaceList)?
      '{' classMember* '}'
    ;

interfaceDecl
    : 'interface' name=ID typeParams? ('extends' ifaceList)? '{'
          classMember*
      '}'
    ;

enumDecl
    : 'enum' name=ID '{'
          enumValue (',' enumValue)* ','?
      '}'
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
    | visibility? memberModifier* fieldType=typeRef name=ID ('=' defaultVal=literal)?   # fieldDecl
    ;

visibility
    : '+' | '-' | '#' | '~'
    ;

memberModifier
    : 'static' | 'abstract' | 'final'
    ;

paramList
    : param (',' param)*
    ;

param
    : paramType=typeRef name=ID
    ;

classRelation
    : left=ID (leftMult=STRING)?
      relType=classRelArrow
      (rightMult=STRING)? right=ID
      (':' label=STRING)?
    ;

classRelArrow
    : '<|--' | '*--' | 'o--' | '-->' | '..>' | '..|>'
    ;

// ==========================================
// 4. ENTITY-RELATIONSHIP (ER) GRAMMAR
// ==========================================

erStatement
    : entityDecl
    | erRelation
    ;

entityDecl
    : 'entity' name=ID ('as' alias=STRING)? '{'
          erAttribute*
      '}'
    ;

erAttribute
    : attrType=typeRef name=ID erConstraints? comment=STRING?
    ;

erConstraints
    : '[' erConstraint (',' erConstraint)* ']'
    ;

erConstraint
    : 'pk'
    | 'fk' ('->' targetEntity=ID '.' targetAttr=ID)?
    | 'unique'
    | 'notnull'
    | 'auto'
    | 'default' '(' literal ')'
    ;

erRelation
    : left=ID cardinality=erCardinality right=ID (':' label=STRING)?
    ;

erCardinality
    : '||--||' | '||--o{' | '||--|{' | '}o--o{'
    ;

// ==========================================
// 5. SEQUENCE DIAGRAM GRAMMAR
// ==========================================

sequenceStatement
    : participantDecl
    | activationStmt
    | loopBlock
    | altBlock
    | optBlock
    | parBlock
    ;

participantDecl
    : role=participantRole name=ID ('as' alias=STRING)?
    ;

participantRole
    : 'actor' | 'participant' | 'boundary' | 'control' | 'database'
    ;

activationStmt
    : action=('activate' | 'deactivate') target=ID
    ;

loopBlock
    : 'loop' condition=STRING '{'
          sequenceInnerStatement*
      '}'
    ;

optBlock
    : 'opt' condition=STRING '{'
          sequenceInnerStatement*
      '}'
    ;

altBlock
    : 'alt' condition=STRING '{'
          sequenceInnerStatement*
      '}'
      elseBranch*
    ;

elseBranch
    : 'else' condition=STRING? '{'
          sequenceInnerStatement*
      '}'
    ;

parBlock
    : 'par' label=STRING '{'
          sequenceInnerStatement*
      '}'
      ('and' label=STRING '{' sequenceInnerStatement* '}')*
    ;

sequenceInnerStatement
    : commonTransition
    | activationStmt
    | noteStatement
    | loopBlock
    | altBlock
    | optBlock
    ;

// ==========================================
// 6. GUARD EXPRESSIONS & TYPE SYSTEM
// ==========================================

expr
    : expr '||' expr                                        # logicalOrExpr
    | expr '&&' expr                                        # logicalAndExpr
    | '!' expr                                              # logicalNotExpr
    | expr op=('==' | '!=' | '<' | '<=' | '>' | '>=') expr  # comparisonExpr
    | expr op=('+' | '-') expr                              # additiveExpr
    | expr op=('*' | '/' | '%') expr                        # multiplicativeExpr
    | '(' expr ')'                                          # parenExpr
    | literal                                               # literalExpr
    | qualifiedName                                         # identifierExpr
    ;

qualifiedName
    : ID ('.' ID)*
    ;

literal
    : INT_LIT | FLOAT_LIT | BOOL_LIT | STRING | 'null'
    ;

typeRef
    : baseType=ID ('<' typeArgList '>')? ('[' ']')?
    | baseType=ID '(' size=INT_LIT ')'
    ;

typeArgList
    : typeRef (',' typeRef)*
    ;

// ==========================================
// 7. LEXER RULES
// ==========================================

BOOL_LIT        : 'true' | 'false' ;
ID              : [a-zA-Z_][a-zA-Z0-9_]* ;
INT_LIT         : [0-9]+ ;
FLOAT_LIT       : [0-9]+ '.' [0-9]+ ;
STRING          : '"' (~["\r\n])* '"' ;

WS              : [ \t\r\n]+ -> skip ;
LINE_COMMENT    : '//' ~[\r\n]* -> skip ;
BLOCK_COMMENT   : '/*' .*? '*/' -> skip ;