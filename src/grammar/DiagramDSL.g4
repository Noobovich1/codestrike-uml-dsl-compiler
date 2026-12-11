grammar DiagramDSL;

import CommonLexer, ExpressionRules, StateRules, FlowchartRules, ClassRules, ErRules, SequenceRules;

program
    : diagramHeader statement* EOF
    ;

diagramHeader
    : diagramType title=STRING headerOption*
    ;

diagramType
    : 'flowchart'
    | 'statechart'
    | 'classdiagram'
    | 'erdiagram'
    | 'sequence'
    ;

headerOption
    : directionOption
    | 'theme' themeName=themeValue
    | 'autonumber'
    ;

directionOption
    : 'top' 'to' 'bottom'
    | 'left' 'to' 'right'
    | 'bottom' 'to' 'top'
    | 'right' 'to' 'left'
    | 'TB'
    | 'LR'
    | 'BT'
    | 'RL'
    | 'vertical'
    | 'horizontal'
    ;

themeValue
    : 'default'
    | ID
    ;

statement
    : stateStatement
    | flowchartStatement
    | databaseDecl
    | classStatement
    | erStatement
    | sequenceStatement
    | commonTransition
    | noteStatement
    ;

databaseDecl
    : 'database' name=ID label=STRING? styleAnnotation?
    ;

commonTransition
    : from=ID arrow=('->' | '-->') to=ID
      ('if' guard=expr)?
      (':' label=STRING)?
      ('do' action=STRING)?
    ;

noteStatement
    : 'note' notePosition targets+=ID (',' targets+=ID)* ':' text=STRING
    ;

notePosition
    : 'left' 'of'
    | 'right' 'of'
    | 'over'
    ;
