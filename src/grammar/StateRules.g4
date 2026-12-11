grammar StateRules;

stateStatement
    : stateDecl
    | compositeDecl
    | pseudoDecl
    ;

stateDecl
    : modifier=('initial' | 'final') 'state'? name=ID alias=STRING? stateBlockBody?
    | 'state' name=ID alias=STRING? stateBlockBody?
    ;

stateBlockBody
    : stateInner+ 'end'
    ;

stateInner
    : phase=('entry' | 'exit' | 'do') action=STRING
    | noteStatement
    ;

compositeDecl
    : 'composite' name=ID alias=STRING? stateInnerStatement* 'end'
    ;

stateInnerStatement
    : stateStatement
    | commonTransition
    | noteStatement
    ;

pseudoDecl
    : kind=('history' | 'choice' | 'fork' | 'join') name=ID
    ;
