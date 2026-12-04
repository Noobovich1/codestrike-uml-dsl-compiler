grammar FlowchartRules;

flowchartStatement
    : nodeDecl
    | groupDecl
    | flowEdge
    ;

nodeDecl
    : kind=('start' | 'stop' | 'step' | 'decide' | 'input' | 'subroutine' | 'circle')
      name=ID label=STRING? styleAnnotation?
    ;

styleAnnotation
    : 'style' styleProp (',' styleProp)*
    ;

styleProp
    : prop=('fill' | 'stroke' | 'color') val=STRING
    ;

groupDecl
    : 'group' name=ID label=STRING? flowInnerStatement* 'end'
    ;

flowInnerStatement
    : flowchartStatement
    | databaseDecl
    | commonTransition
    ;

flowEdge
    : from=ID '-[' branch=ID ']->' to=ID (':' label=STRING)?
    ;
