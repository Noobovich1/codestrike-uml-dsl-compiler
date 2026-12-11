grammar ErRules;

erStatement
    : entityDecl
    | erRelation
    ;

entityDecl
    : 'entity' name=ID alias=STRING? erAttribute* 'end'
    ;

erAttribute
    : name=ID ':' attrType=typeRef erConstraint* comment=STRING?
    ;

erConstraint
    : 'primary'
    | 'unique'
    | 'required'
    | 'auto'
    | 'ref' targetEntity=ID '.' targetAttr=ID
    | 'default' defaultVal=literal
    ;

erRelation
    : left=ID cardinality=erCardinality right=ID (':' label=STRING)?
    ;

erCardinality
    : '1-1' | '1-N' | '1-0..N' | 'N-M'
    ;
