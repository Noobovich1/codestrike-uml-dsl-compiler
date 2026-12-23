grammar SequenceRules;

sequenceStatement
    : participantDecl
    | activationStmt
    | loopBlock
    | optBlock
    | altBlock
    | parBlock
    ;

participantDecl
    : role=participantRole name=ID alias=STRING?
    ;

participantRole
    : 'actor' | 'participant' | 'boundary' | 'control'
    ;

activationStmt
    : action=('activate' | 'deactivate') target=ID
    ;

loopBlock
    : 'loop' condition=STRING sequenceInnerStatement* 'end'
    ;

optBlock
    : 'opt' condition=STRING sequenceInnerStatement* 'end'
    ;

altBlock
    : 'alt' condition=STRING sequenceInnerStatement* elseBranch* 'end'
    ;

elseBranch
    : 'else' condition=STRING? sequenceInnerStatement*
    ;

parBlock
    : 'par' label=STRING sequenceInnerStatement* andBranch* 'end'
    ;

andBranch
    : 'and' label=STRING? sequenceInnerStatement*
    ;

sequenceMessage
    : from=ID arrow=('->' | '-->') to=ID (':' label=STRING)?
    ;

sequenceInnerStatement
    : sequenceMessage
    | activationStmt
    | noteStatement
    | loopBlock
    | optBlock
    | altBlock
    | parBlock
    ;
