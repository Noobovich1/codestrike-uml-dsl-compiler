// Generated from src/grammar/DiagramDSL.g4 by ANTLR 4.13.1

import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";

import { DiagramDSLVisitor } from "./DiagramDSLVisitor.js";

// for running tests with parameters, TODO: discuss strategy for typed parameters in CI
// eslint-disable-next-line no-unused-vars
type int = number;


export class DiagramDSLParser extends antlr.Parser {
    public static readonly T__0 = 1;
    public static readonly T__1 = 2;
    public static readonly T__2 = 3;
    public static readonly T__3 = 4;
    public static readonly T__4 = 5;
    public static readonly T__5 = 6;
    public static readonly T__6 = 7;
    public static readonly T__7 = 8;
    public static readonly T__8 = 9;
    public static readonly T__9 = 10;
    public static readonly T__10 = 11;
    public static readonly T__11 = 12;
    public static readonly T__12 = 13;
    public static readonly T__13 = 14;
    public static readonly T__14 = 15;
    public static readonly T__15 = 16;
    public static readonly T__16 = 17;
    public static readonly T__17 = 18;
    public static readonly T__18 = 19;
    public static readonly T__19 = 20;
    public static readonly T__20 = 21;
    public static readonly T__21 = 22;
    public static readonly T__22 = 23;
    public static readonly T__23 = 24;
    public static readonly T__24 = 25;
    public static readonly T__25 = 26;
    public static readonly T__26 = 27;
    public static readonly T__27 = 28;
    public static readonly T__28 = 29;
    public static readonly T__29 = 30;
    public static readonly T__30 = 31;
    public static readonly T__31 = 32;
    public static readonly T__32 = 33;
    public static readonly T__33 = 34;
    public static readonly T__34 = 35;
    public static readonly T__35 = 36;
    public static readonly T__36 = 37;
    public static readonly T__37 = 38;
    public static readonly T__38 = 39;
    public static readonly T__39 = 40;
    public static readonly T__40 = 41;
    public static readonly T__41 = 42;
    public static readonly T__42 = 43;
    public static readonly T__43 = 44;
    public static readonly T__44 = 45;
    public static readonly T__45 = 46;
    public static readonly T__46 = 47;
    public static readonly T__47 = 48;
    public static readonly T__48 = 49;
    public static readonly T__49 = 50;
    public static readonly T__50 = 51;
    public static readonly T__51 = 52;
    public static readonly T__52 = 53;
    public static readonly T__53 = 54;
    public static readonly T__54 = 55;
    public static readonly T__55 = 56;
    public static readonly T__56 = 57;
    public static readonly T__57 = 58;
    public static readonly T__58 = 59;
    public static readonly T__59 = 60;
    public static readonly T__60 = 61;
    public static readonly T__61 = 62;
    public static readonly T__62 = 63;
    public static readonly T__63 = 64;
    public static readonly T__64 = 65;
    public static readonly T__65 = 66;
    public static readonly T__66 = 67;
    public static readonly T__67 = 68;
    public static readonly T__68 = 69;
    public static readonly T__69 = 70;
    public static readonly T__70 = 71;
    public static readonly T__71 = 72;
    public static readonly T__72 = 73;
    public static readonly T__73 = 74;
    public static readonly T__74 = 75;
    public static readonly T__75 = 76;
    public static readonly T__76 = 77;
    public static readonly T__77 = 78;
    public static readonly T__78 = 79;
    public static readonly T__79 = 80;
    public static readonly T__80 = 81;
    public static readonly T__81 = 82;
    public static readonly T__82 = 83;
    public static readonly T__83 = 84;
    public static readonly T__84 = 85;
    public static readonly T__85 = 86;
    public static readonly T__86 = 87;
    public static readonly T__87 = 88;
    public static readonly T__88 = 89;
    public static readonly T__89 = 90;
    public static readonly T__90 = 91;
    public static readonly T__91 = 92;
    public static readonly T__92 = 93;
    public static readonly T__93 = 94;
    public static readonly T__94 = 95;
    public static readonly T__95 = 96;
    public static readonly T__96 = 97;
    public static readonly T__97 = 98;
    public static readonly T__98 = 99;
    public static readonly T__99 = 100;
    public static readonly T__100 = 101;
    public static readonly T__101 = 102;
    public static readonly T__102 = 103;
    public static readonly T__103 = 104;
    public static readonly T__104 = 105;
    public static readonly T__105 = 106;
    public static readonly T__106 = 107;
    public static readonly T__107 = 108;
    public static readonly T__108 = 109;
    public static readonly T__109 = 110;
    public static readonly T__110 = 111;
    public static readonly T__111 = 112;
    public static readonly T__112 = 113;
    public static readonly T__113 = 114;
    public static readonly BOOL_LIT = 115;
    public static readonly ID = 116;
    public static readonly INT_LIT = 117;
    public static readonly FLOAT_LIT = 118;
    public static readonly STRING = 119;
    public static readonly WS = 120;
    public static readonly LINE_COMMENT = 121;
    public static readonly BLOCK_COMMENT = 122;
    public static readonly RULE_program = 0;
    public static readonly RULE_diagramType = 1;
    public static readonly RULE_directive = 2;
    public static readonly RULE_statement = 3;
    public static readonly RULE_commonTransition = 4;
    public static readonly RULE_stateEndpoint = 5;
    public static readonly RULE_transitionArrow = 6;
    public static readonly RULE_noteStatement = 7;
    public static readonly RULE_notePosition = 8;
    public static readonly RULE_stateStatement = 9;
    public static readonly RULE_stateDecl = 10;
    public static readonly RULE_compositeStateDecl = 11;
    public static readonly RULE_stateInnerStatement = 12;
    public static readonly RULE_pseudoStateDecl = 13;
    public static readonly RULE_stateModifier = 14;
    public static readonly RULE_stateBody = 15;
    public static readonly RULE_stateBehavior = 16;
    public static readonly RULE_flowchartStatement = 17;
    public static readonly RULE_nodeDecl = 18;
    public static readonly RULE_nodeShape = 19;
    public static readonly RULE_subgraphDecl = 20;
    public static readonly RULE_conditionalFlow = 21;
    public static readonly RULE_styleAnnotation = 22;
    public static readonly RULE_styleProp = 23;
    public static readonly RULE_classStatement = 24;
    public static readonly RULE_packageDecl = 25;
    public static readonly RULE_classDecl = 26;
    public static readonly RULE_interfaceDecl = 27;
    public static readonly RULE_enumDecl = 28;
    public static readonly RULE_enumValue = 29;
    public static readonly RULE_typeParams = 30;
    public static readonly RULE_ifaceList = 31;
    public static readonly RULE_classMember = 32;
    public static readonly RULE_visibility = 33;
    public static readonly RULE_memberModifier = 34;
    public static readonly RULE_paramList = 35;
    public static readonly RULE_param = 36;
    public static readonly RULE_classRelation = 37;
    public static readonly RULE_classRelArrow = 38;
    public static readonly RULE_erStatement = 39;
    public static readonly RULE_entityDecl = 40;
    public static readonly RULE_erAttribute = 41;
    public static readonly RULE_erConstraints = 42;
    public static readonly RULE_erConstraint = 43;
    public static readonly RULE_erRelation = 44;
    public static readonly RULE_erCardinality = 45;
    public static readonly RULE_sequenceStatement = 46;
    public static readonly RULE_participantDecl = 47;
    public static readonly RULE_participantRole = 48;
    public static readonly RULE_activationStmt = 49;
    public static readonly RULE_loopBlock = 50;
    public static readonly RULE_optBlock = 51;
    public static readonly RULE_altBlock = 52;
    public static readonly RULE_elseBranch = 53;
    public static readonly RULE_parBlock = 54;
    public static readonly RULE_sequenceInnerStatement = 55;
    public static readonly RULE_expr = 56;
    public static readonly RULE_qualifiedName = 57;
    public static readonly RULE_literal = 58;
    public static readonly RULE_typeRef = 59;
    public static readonly RULE_typeArgList = 60;

    public static readonly literalNames = [
        null, "'diagram'", "'{'", "'}'", "'state'", "'flowchart'", "'class'", 
        "'er'", "'sequence'", "'@'", "'direction'", "'TB'", "'BT'", "'LR'", 
        "'RL'", "'theme'", "'autonumber'", "'['", "']'", "':'", "'/'", "'[*]'", 
        "'->'", "'-->'", "'->>'", "'-->>'", "'-x'", "'note'", "'left'", 
        "'of'", "'right'", "'over'", "'as'", "'composite'", "'choice'", 
        "'fork'", "'join'", "'history'", "'initial'", "'final'", "'entry'", 
        "'exit'", "'do'", "'node'", "'process'", "'decision'", "'io'", "'terminal'", 
        "'database'", "'subroutine'", "'circle'", "'subgraph'", "'branch'", 
        "'yes'", "'no'", "'@style'", "'('", "','", "')'", "'fill'", "'stroke'", 
        "'color'", "'package'", "'abstract'", "'extends'", "'implements'", 
        "'interface'", "'enum'", "'<'", "'>'", "'='", "'+'", "'-'", "'#'", 
        "'~'", "'static'", "'<|--'", "'*--'", "'o--'", "'..>'", "'..|>'", 
        "'entity'", "'pk'", "'fk'", "'.'", "'unique'", "'notnull'", "'auto'", 
        "'default'", "'||--||'", "'||--o{'", "'||--|{'", "'}o--o{'", "'actor'", 
        "'participant'", "'boundary'", "'control'", "'activate'", "'deactivate'", 
        "'loop'", "'opt'", "'alt'", "'else'", "'par'", "'and'", "'||'", 
        "'&&'", "'!'", "'=='", "'!='", "'<='", "'>='", "'*'", "'%'", "'null'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, "BOOL_LIT", "ID", "INT_LIT", "FLOAT_LIT", 
        "STRING", "WS", "LINE_COMMENT", "BLOCK_COMMENT"
    ];
    public static readonly ruleNames = [
        "program", "diagramType", "directive", "statement", "commonTransition", 
        "stateEndpoint", "transitionArrow", "noteStatement", "notePosition", 
        "stateStatement", "stateDecl", "compositeStateDecl", "stateInnerStatement", 
        "pseudoStateDecl", "stateModifier", "stateBody", "stateBehavior", 
        "flowchartStatement", "nodeDecl", "nodeShape", "subgraphDecl", "conditionalFlow", 
        "styleAnnotation", "styleProp", "classStatement", "packageDecl", 
        "classDecl", "interfaceDecl", "enumDecl", "enumValue", "typeParams", 
        "ifaceList", "classMember", "visibility", "memberModifier", "paramList", 
        "param", "classRelation", "classRelArrow", "erStatement", "entityDecl", 
        "erAttribute", "erConstraints", "erConstraint", "erRelation", "erCardinality", 
        "sequenceStatement", "participantDecl", "participantRole", "activationStmt", 
        "loopBlock", "optBlock", "altBlock", "elseBranch", "parBlock", "sequenceInnerStatement", 
        "expr", "qualifiedName", "literal", "typeRef", "typeArgList",
    ];

    public get grammarFileName(): string { return "DiagramDSL.g4"; }
    public get literalNames(): (string | null)[] { return DiagramDSLParser.literalNames; }
    public get symbolicNames(): (string | null)[] { return DiagramDSLParser.symbolicNames; }
    public get ruleNames(): string[] { return DiagramDSLParser.ruleNames; }
    public get serializedATN(): number[] { return DiagramDSLParser._serializedATN; }

    protected createFailedPredicateException(predicate?: string, message?: string): antlr.FailedPredicateException {
        return new antlr.FailedPredicateException(this, predicate, message);
    }

    public constructor(input: antlr.TokenStream) {
        super(input);
        this.interpreter = new antlr.ParserATNSimulator(this, DiagramDSLParser._ATN, DiagramDSLParser.decisionsToDFA, new antlr.PredictionContextCache());
    }
    public program(): ProgramContext {
        let localContext = new ProgramContext(this.context, this.state);
        this.enterRule(localContext, 0, DiagramDSLParser.RULE_program);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 122;
            this.match(DiagramDSLParser.T__0);
            this.state = 123;
            this.diagramType();
            this.state = 124;
            localContext._title = this.match(DiagramDSLParser.STRING);
            this.state = 125;
            this.match(DiagramDSLParser.T__1);
            this.state = 129;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 9) {
                {
                {
                this.state = 126;
                this.directive();
                }
                }
                this.state = 131;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 135;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 136314960) !== 0) || ((((_la - 33)) & ~0x1F) === 0 && ((1 << (_la - 33)) & 1611432961) !== 0) || ((((_la - 66)) & ~0x1F) === 0 && ((1 << (_la - 66)) & 4160782339) !== 0) || ((((_la - 98)) & ~0x1F) === 0 && ((1 << (_la - 98)) & 262191) !== 0)) {
                {
                {
                this.state = 132;
                this.statement();
                }
                }
                this.state = 137;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 138;
            this.match(DiagramDSLParser.T__2);
            this.state = 139;
            this.match(DiagramDSLParser.EOF);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public diagramType(): DiagramTypeContext {
        let localContext = new DiagramTypeContext(this.context, this.state);
        this.enterRule(localContext, 2, DiagramDSLParser.RULE_diagramType);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 141;
            _la = this.tokenStream.LA(1);
            if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 496) !== 0))) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public directive(): DirectiveContext {
        let localContext = new DirectiveContext(this.context, this.state);
        this.enterRule(localContext, 4, DiagramDSLParser.RULE_directive);
        let _la: number;
        try {
            this.state = 151;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 2, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 143;
                this.match(DiagramDSLParser.T__8);
                this.state = 144;
                this.match(DiagramDSLParser.T__9);
                this.state = 145;
                localContext._dir = this.tokenStream.LT(1);
                _la = this.tokenStream.LA(1);
                if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 30720) !== 0))) {
                    localContext._dir = this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 146;
                this.match(DiagramDSLParser.T__8);
                this.state = 147;
                this.match(DiagramDSLParser.T__14);
                this.state = 148;
                localContext._themeName = this.match(DiagramDSLParser.STRING);
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 149;
                this.match(DiagramDSLParser.T__8);
                this.state = 150;
                this.match(DiagramDSLParser.T__15);
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public statement(): StatementContext {
        let localContext = new StatementContext(this.context, this.state);
        this.enterRule(localContext, 6, DiagramDSLParser.RULE_statement);
        try {
            this.state = 160;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 3, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 153;
                this.stateStatement();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 154;
                this.flowchartStatement();
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 155;
                this.classStatement();
                }
                break;
            case 4:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 156;
                this.erStatement();
                }
                break;
            case 5:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 157;
                this.sequenceStatement();
                }
                break;
            case 6:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 158;
                this.commonTransition();
                }
                break;
            case 7:
                this.enterOuterAlt(localContext, 7);
                {
                this.state = 159;
                this.noteStatement();
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public commonTransition(): CommonTransitionContext {
        let localContext = new CommonTransitionContext(this.context, this.state);
        this.enterRule(localContext, 8, DiagramDSLParser.RULE_commonTransition);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 162;
            localContext._from_ = this.stateEndpoint();
            this.state = 163;
            localContext._arrow = this.transitionArrow();
            this.state = 164;
            localContext._to = this.stateEndpoint();
            this.state = 169;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 17) {
                {
                this.state = 165;
                this.match(DiagramDSLParser.T__16);
                this.state = 166;
                localContext._guard = this.expr(0);
                this.state = 167;
                this.match(DiagramDSLParser.T__17);
                }
            }

            this.state = 173;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 19) {
                {
                this.state = 171;
                this.match(DiagramDSLParser.T__18);
                this.state = 172;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 177;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 20) {
                {
                this.state = 175;
                this.match(DiagramDSLParser.T__19);
                this.state = 176;
                localContext._effect = this.match(DiagramDSLParser.STRING);
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public stateEndpoint(): StateEndpointContext {
        let localContext = new StateEndpointContext(this.context, this.state);
        this.enterRule(localContext, 10, DiagramDSLParser.RULE_stateEndpoint);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 179;
            _la = this.tokenStream.LA(1);
            if(!(_la === 21 || _la === 116)) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public transitionArrow(): TransitionArrowContext {
        let localContext = new TransitionArrowContext(this.context, this.state);
        this.enterRule(localContext, 12, DiagramDSLParser.RULE_transitionArrow);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 181;
            _la = this.tokenStream.LA(1);
            if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 130023424) !== 0))) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public noteStatement(): NoteStatementContext {
        let localContext = new NoteStatementContext(this.context, this.state);
        this.enterRule(localContext, 14, DiagramDSLParser.RULE_noteStatement);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 183;
            this.match(DiagramDSLParser.T__26);
            this.state = 184;
            this.notePosition();
            this.state = 185;
            localContext._target = this.match(DiagramDSLParser.ID);
            this.state = 186;
            this.match(DiagramDSLParser.T__18);
            this.state = 187;
            localContext._text = this.match(DiagramDSLParser.STRING);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public notePosition(): NotePositionContext {
        let localContext = new NotePositionContext(this.context, this.state);
        this.enterRule(localContext, 16, DiagramDSLParser.RULE_notePosition);
        try {
            this.state = 194;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__27:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 189;
                this.match(DiagramDSLParser.T__27);
                this.state = 190;
                this.match(DiagramDSLParser.T__28);
                }
                break;
            case DiagramDSLParser.T__29:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 191;
                this.match(DiagramDSLParser.T__29);
                this.state = 192;
                this.match(DiagramDSLParser.T__28);
                }
                break;
            case DiagramDSLParser.T__30:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 193;
                this.match(DiagramDSLParser.T__30);
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public stateStatement(): StateStatementContext {
        let localContext = new StateStatementContext(this.context, this.state);
        this.enterRule(localContext, 18, DiagramDSLParser.RULE_stateStatement);
        try {
            this.state = 199;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 8, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 196;
                this.stateDecl();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 197;
                this.compositeStateDecl();
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 198;
                this.pseudoStateDecl();
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public stateDecl(): StateDeclContext {
        let localContext = new StateDeclContext(this.context, this.state);
        this.enterRule(localContext, 20, DiagramDSLParser.RULE_stateDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 201;
            this.match(DiagramDSLParser.T__3);
            this.state = 202;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 205;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 32) {
                {
                this.state = 203;
                this.match(DiagramDSLParser.T__31);
                this.state = 204;
                localContext._alias = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 208;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 17) {
                {
                this.state = 207;
                this.stateModifier();
                }
            }

            this.state = 211;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 2) {
                {
                this.state = 210;
                this.stateBody();
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public compositeStateDecl(): CompositeStateDeclContext {
        let localContext = new CompositeStateDeclContext(this.context, this.state);
        this.enterRule(localContext, 22, DiagramDSLParser.RULE_compositeStateDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 213;
            this.match(DiagramDSLParser.T__32);
            this.state = 214;
            this.match(DiagramDSLParser.T__3);
            this.state = 215;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 218;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 32) {
                {
                this.state = 216;
                this.match(DiagramDSLParser.T__31);
                this.state = 217;
                localContext._alias = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 220;
            this.match(DiagramDSLParser.T__1);
            this.state = 224;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (((((_la - 4)) & ~0x1F) === 0 && ((1 << (_la - 4)) & 537001985) !== 0) || _la === 116) {
                {
                {
                this.state = 221;
                this.stateInnerStatement();
                }
                }
                this.state = 226;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 227;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public stateInnerStatement(): StateInnerStatementContext {
        let localContext = new StateInnerStatementContext(this.context, this.state);
        this.enterRule(localContext, 24, DiagramDSLParser.RULE_stateInnerStatement);
        try {
            this.state = 233;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 14, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 229;
                this.stateDecl();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 230;
                this.compositeStateDecl();
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 231;
                this.pseudoStateDecl();
                }
                break;
            case 4:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 232;
                this.commonTransition();
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public pseudoStateDecl(): PseudoStateDeclContext {
        let localContext = new PseudoStateDeclContext(this.context, this.state);
        this.enterRule(localContext, 26, DiagramDSLParser.RULE_pseudoStateDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 235;
            this.match(DiagramDSLParser.T__3);
            this.state = 236;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 237;
            this.match(DiagramDSLParser.T__16);
            this.state = 238;
            localContext._kind = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 34)) & ~0x1F) === 0 && ((1 << (_la - 34)) & 15) !== 0))) {
                localContext._kind = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 239;
            this.match(DiagramDSLParser.T__17);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public stateModifier(): StateModifierContext {
        let localContext = new StateModifierContext(this.context, this.state);
        this.enterRule(localContext, 28, DiagramDSLParser.RULE_stateModifier);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 241;
            this.match(DiagramDSLParser.T__16);
            this.state = 242;
            localContext._mod = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(_la === 38 || _la === 39)) {
                localContext._mod = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 243;
            this.match(DiagramDSLParser.T__17);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public stateBody(): StateBodyContext {
        let localContext = new StateBodyContext(this.context, this.state);
        this.enterRule(localContext, 30, DiagramDSLParser.RULE_stateBody);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 245;
            this.match(DiagramDSLParser.T__1);
            this.state = 249;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (((((_la - 40)) & ~0x1F) === 0 && ((1 << (_la - 40)) & 7) !== 0)) {
                {
                {
                this.state = 246;
                this.stateBehavior();
                }
                }
                this.state = 251;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 252;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public stateBehavior(): StateBehaviorContext {
        let localContext = new StateBehaviorContext(this.context, this.state);
        this.enterRule(localContext, 32, DiagramDSLParser.RULE_stateBehavior);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 254;
            localContext._phase = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 40)) & ~0x1F) === 0 && ((1 << (_la - 40)) & 7) !== 0))) {
                localContext._phase = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 255;
            this.match(DiagramDSLParser.T__19);
            this.state = 256;
            localContext._action = this.match(DiagramDSLParser.STRING);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public flowchartStatement(): FlowchartStatementContext {
        let localContext = new FlowchartStatementContext(this.context, this.state);
        this.enterRule(localContext, 34, DiagramDSLParser.RULE_flowchartStatement);
        try {
            this.state = 261;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__42:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 258;
                this.nodeDecl();
                }
                break;
            case DiagramDSLParser.T__50:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 259;
                this.subgraphDecl();
                }
                break;
            case DiagramDSLParser.T__51:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 260;
                this.conditionalFlow();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public nodeDecl(): NodeDeclContext {
        let localContext = new NodeDeclContext(this.context, this.state);
        this.enterRule(localContext, 36, DiagramDSLParser.RULE_nodeDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 263;
            this.match(DiagramDSLParser.T__42);
            this.state = 264;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 266;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 17) {
                {
                this.state = 265;
                this.nodeShape();
                }
            }

            this.state = 269;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 119) {
                {
                this.state = 268;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 272;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 55) {
                {
                this.state = 271;
                this.styleAnnotation();
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public nodeShape(): NodeShapeContext {
        let localContext = new NodeShapeContext(this.context, this.state);
        this.enterRule(localContext, 38, DiagramDSLParser.RULE_nodeShape);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 274;
            this.match(DiagramDSLParser.T__16);
            this.state = 275;
            localContext._shape = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 44)) & ~0x1F) === 0 && ((1 << (_la - 44)) & 127) !== 0))) {
                localContext._shape = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 276;
            this.match(DiagramDSLParser.T__17);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public subgraphDecl(): SubgraphDeclContext {
        let localContext = new SubgraphDeclContext(this.context, this.state);
        this.enterRule(localContext, 40, DiagramDSLParser.RULE_subgraphDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 278;
            this.match(DiagramDSLParser.T__50);
            this.state = 279;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 281;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 119) {
                {
                this.state = 280;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 283;
            this.match(DiagramDSLParser.T__1);
            this.state = 288;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (((((_la - 21)) & ~0x1F) === 0 && ((1 << (_la - 21)) & 3225419777) !== 0) || _la === 116) {
                {
                this.state = 286;
                this.errorHandler.sync(this);
                switch (this.tokenStream.LA(1)) {
                case DiagramDSLParser.T__42:
                case DiagramDSLParser.T__50:
                case DiagramDSLParser.T__51:
                    {
                    this.state = 284;
                    this.flowchartStatement();
                    }
                    break;
                case DiagramDSLParser.T__20:
                case DiagramDSLParser.ID:
                    {
                    this.state = 285;
                    this.commonTransition();
                    }
                    break;
                default:
                    throw new antlr.NoViableAltException(this);
                }
                }
                this.state = 290;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 291;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public conditionalFlow(): ConditionalFlowContext {
        let localContext = new ConditionalFlowContext(this.context, this.state);
        this.enterRule(localContext, 42, DiagramDSLParser.RULE_conditionalFlow);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 293;
            this.match(DiagramDSLParser.T__51);
            this.state = 294;
            localContext._conditionNode = this.match(DiagramDSLParser.ID);
            this.state = 295;
            this.match(DiagramDSLParser.T__1);
            this.state = 296;
            this.match(DiagramDSLParser.T__52);
            this.state = 297;
            this.match(DiagramDSLParser.T__21);
            this.state = 298;
            localContext._yesTarget = this.match(DiagramDSLParser.ID);
            this.state = 301;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 19) {
                {
                this.state = 299;
                this.match(DiagramDSLParser.T__18);
                this.state = 300;
                localContext._yesLabel = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 303;
            this.match(DiagramDSLParser.T__53);
            this.state = 304;
            this.match(DiagramDSLParser.T__21);
            this.state = 305;
            localContext._noTarget = this.match(DiagramDSLParser.ID);
            this.state = 308;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 19) {
                {
                this.state = 306;
                this.match(DiagramDSLParser.T__18);
                this.state = 307;
                localContext._noLabel = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 310;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public styleAnnotation(): StyleAnnotationContext {
        let localContext = new StyleAnnotationContext(this.context, this.state);
        this.enterRule(localContext, 44, DiagramDSLParser.RULE_styleAnnotation);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 312;
            this.match(DiagramDSLParser.T__54);
            this.state = 313;
            this.match(DiagramDSLParser.T__55);
            this.state = 314;
            this.styleProp();
            this.state = 319;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 57) {
                {
                {
                this.state = 315;
                this.match(DiagramDSLParser.T__56);
                this.state = 316;
                this.styleProp();
                }
                }
                this.state = 321;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 322;
            this.match(DiagramDSLParser.T__57);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public styleProp(): StylePropContext {
        let localContext = new StylePropContext(this.context, this.state);
        this.enterRule(localContext, 46, DiagramDSLParser.RULE_styleProp);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 324;
            localContext._prop = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 59)) & ~0x1F) === 0 && ((1 << (_la - 59)) & 7) !== 0))) {
                localContext._prop = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 325;
            this.match(DiagramDSLParser.T__18);
            this.state = 326;
            localContext._val = this.match(DiagramDSLParser.STRING);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public classStatement(): ClassStatementContext {
        let localContext = new ClassStatementContext(this.context, this.state);
        this.enterRule(localContext, 48, DiagramDSLParser.RULE_classStatement);
        try {
            this.state = 333;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__61:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 328;
                this.packageDecl();
                }
                break;
            case DiagramDSLParser.T__5:
            case DiagramDSLParser.T__62:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 329;
                this.classDecl();
                }
                break;
            case DiagramDSLParser.T__65:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 330;
                this.interfaceDecl();
                }
                break;
            case DiagramDSLParser.T__66:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 331;
                this.enumDecl();
                }
                break;
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 332;
                this.classRelation();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public packageDecl(): PackageDeclContext {
        let localContext = new PackageDeclContext(this.context, this.state);
        this.enterRule(localContext, 50, DiagramDSLParser.RULE_packageDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 335;
            this.match(DiagramDSLParser.T__61);
            this.state = 336;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 337;
            this.match(DiagramDSLParser.T__1);
            this.state = 341;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 6 || ((((_la - 62)) & ~0x1F) === 0 && ((1 << (_la - 62)) & 51) !== 0) || _la === 116) {
                {
                {
                this.state = 338;
                this.classStatement();
                }
                }
                this.state = 343;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 344;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public classDecl(): ClassDeclContext {
        let localContext = new ClassDeclContext(this.context, this.state);
        this.enterRule(localContext, 52, DiagramDSLParser.RULE_classDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 347;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 63) {
                {
                this.state = 346;
                localContext._isAbstract = this.match(DiagramDSLParser.T__62);
                }
            }

            this.state = 349;
            this.match(DiagramDSLParser.T__5);
            this.state = 350;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 352;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 68) {
                {
                this.state = 351;
                this.typeParams();
                }
            }

            this.state = 356;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 64) {
                {
                this.state = 354;
                this.match(DiagramDSLParser.T__63);
                this.state = 355;
                localContext._parent = this.match(DiagramDSLParser.ID);
                }
            }

            this.state = 360;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 65) {
                {
                this.state = 358;
                this.match(DiagramDSLParser.T__64);
                this.state = 359;
                this.ifaceList();
                }
            }

            this.state = 362;
            this.match(DiagramDSLParser.T__1);
            this.state = 366;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 39 || _la === 63 || ((((_la - 71)) & ~0x1F) === 0 && ((1 << (_la - 71)) & 31) !== 0) || _la === 116) {
                {
                {
                this.state = 363;
                this.classMember();
                }
                }
                this.state = 368;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 369;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public interfaceDecl(): InterfaceDeclContext {
        let localContext = new InterfaceDeclContext(this.context, this.state);
        this.enterRule(localContext, 54, DiagramDSLParser.RULE_interfaceDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 371;
            this.match(DiagramDSLParser.T__65);
            this.state = 372;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 374;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 68) {
                {
                this.state = 373;
                this.typeParams();
                }
            }

            this.state = 378;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 64) {
                {
                this.state = 376;
                this.match(DiagramDSLParser.T__63);
                this.state = 377;
                this.ifaceList();
                }
            }

            this.state = 380;
            this.match(DiagramDSLParser.T__1);
            this.state = 384;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 39 || _la === 63 || ((((_la - 71)) & ~0x1F) === 0 && ((1 << (_la - 71)) & 31) !== 0) || _la === 116) {
                {
                {
                this.state = 381;
                this.classMember();
                }
                }
                this.state = 386;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 387;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public enumDecl(): EnumDeclContext {
        let localContext = new EnumDeclContext(this.context, this.state);
        this.enterRule(localContext, 56, DiagramDSLParser.RULE_enumDecl);
        let _la: number;
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 389;
            this.match(DiagramDSLParser.T__66);
            this.state = 390;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 391;
            this.match(DiagramDSLParser.T__1);
            this.state = 392;
            this.enumValue();
            this.state = 397;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 36, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    {
                    {
                    this.state = 393;
                    this.match(DiagramDSLParser.T__56);
                    this.state = 394;
                    this.enumValue();
                    }
                    }
                }
                this.state = 399;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 36, this.context);
            }
            this.state = 401;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 57) {
                {
                this.state = 400;
                this.match(DiagramDSLParser.T__56);
                }
            }

            this.state = 403;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public enumValue(): EnumValueContext {
        let localContext = new EnumValueContext(this.context, this.state);
        this.enterRule(localContext, 58, DiagramDSLParser.RULE_enumValue);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 405;
            this.match(DiagramDSLParser.ID);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public typeParams(): TypeParamsContext {
        let localContext = new TypeParamsContext(this.context, this.state);
        this.enterRule(localContext, 60, DiagramDSLParser.RULE_typeParams);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 407;
            this.match(DiagramDSLParser.T__67);
            this.state = 408;
            this.match(DiagramDSLParser.ID);
            this.state = 413;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 57) {
                {
                {
                this.state = 409;
                this.match(DiagramDSLParser.T__56);
                this.state = 410;
                this.match(DiagramDSLParser.ID);
                }
                }
                this.state = 415;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 416;
            this.match(DiagramDSLParser.T__68);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public ifaceList(): IfaceListContext {
        let localContext = new IfaceListContext(this.context, this.state);
        this.enterRule(localContext, 62, DiagramDSLParser.RULE_ifaceList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 418;
            this.match(DiagramDSLParser.ID);
            this.state = 423;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 57) {
                {
                {
                this.state = 419;
                this.match(DiagramDSLParser.T__56);
                this.state = 420;
                this.match(DiagramDSLParser.ID);
                }
                }
                this.state = 425;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public classMember(): ClassMemberContext {
        let localContext = new ClassMemberContext(this.context, this.state);
        this.enterRule(localContext, 64, DiagramDSLParser.RULE_classMember);
        let _la: number;
        try {
            this.state = 460;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 47, this.context) ) {
            case 1:
                localContext = new MethodDeclContext(localContext);
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 427;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (((((_la - 71)) & ~0x1F) === 0 && ((1 << (_la - 71)) & 15) !== 0)) {
                    {
                    this.state = 426;
                    this.visibility();
                    }
                }

                this.state = 432;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 39 || _la === 63 || _la === 75) {
                    {
                    {
                    this.state = 429;
                    this.memberModifier();
                    }
                    }
                    this.state = 434;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                this.state = 435;
                (localContext as MethodDeclContext)._name = this.match(DiagramDSLParser.ID);
                this.state = 436;
                this.match(DiagramDSLParser.T__55);
                this.state = 438;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 116) {
                    {
                    this.state = 437;
                    this.paramList();
                    }
                }

                this.state = 440;
                this.match(DiagramDSLParser.T__57);
                this.state = 443;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 19) {
                    {
                    this.state = 441;
                    this.match(DiagramDSLParser.T__18);
                    this.state = 442;
                    (localContext as MethodDeclContext)._returnType = this.typeRef();
                    }
                }

                }
                break;
            case 2:
                localContext = new FieldDeclContext(localContext);
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 446;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (((((_la - 71)) & ~0x1F) === 0 && ((1 << (_la - 71)) & 15) !== 0)) {
                    {
                    this.state = 445;
                    this.visibility();
                    }
                }

                this.state = 451;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 39 || _la === 63 || _la === 75) {
                    {
                    {
                    this.state = 448;
                    this.memberModifier();
                    }
                    }
                    this.state = 453;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                this.state = 454;
                (localContext as FieldDeclContext)._fieldType = this.typeRef();
                this.state = 455;
                (localContext as FieldDeclContext)._name = this.match(DiagramDSLParser.ID);
                this.state = 458;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 70) {
                    {
                    this.state = 456;
                    this.match(DiagramDSLParser.T__69);
                    this.state = 457;
                    (localContext as FieldDeclContext)._defaultVal = this.literal();
                    }
                }

                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public visibility(): VisibilityContext {
        let localContext = new VisibilityContext(this.context, this.state);
        this.enterRule(localContext, 66, DiagramDSLParser.RULE_visibility);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 462;
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 71)) & ~0x1F) === 0 && ((1 << (_la - 71)) & 15) !== 0))) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public memberModifier(): MemberModifierContext {
        let localContext = new MemberModifierContext(this.context, this.state);
        this.enterRule(localContext, 68, DiagramDSLParser.RULE_memberModifier);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 464;
            _la = this.tokenStream.LA(1);
            if(!(_la === 39 || _la === 63 || _la === 75)) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public paramList(): ParamListContext {
        let localContext = new ParamListContext(this.context, this.state);
        this.enterRule(localContext, 70, DiagramDSLParser.RULE_paramList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 466;
            this.param();
            this.state = 471;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 57) {
                {
                {
                this.state = 467;
                this.match(DiagramDSLParser.T__56);
                this.state = 468;
                this.param();
                }
                }
                this.state = 473;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public param(): ParamContext {
        let localContext = new ParamContext(this.context, this.state);
        this.enterRule(localContext, 72, DiagramDSLParser.RULE_param);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 474;
            localContext._paramType = this.typeRef();
            this.state = 475;
            localContext._name = this.match(DiagramDSLParser.ID);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public classRelation(): ClassRelationContext {
        let localContext = new ClassRelationContext(this.context, this.state);
        this.enterRule(localContext, 74, DiagramDSLParser.RULE_classRelation);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 477;
            localContext._left = this.match(DiagramDSLParser.ID);
            this.state = 479;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 119) {
                {
                this.state = 478;
                localContext._leftMult = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 481;
            localContext._relType = this.classRelArrow();
            this.state = 483;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 119) {
                {
                this.state = 482;
                localContext._rightMult = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 485;
            localContext._right = this.match(DiagramDSLParser.ID);
            this.state = 488;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 19) {
                {
                this.state = 486;
                this.match(DiagramDSLParser.T__18);
                this.state = 487;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public classRelArrow(): ClassRelArrowContext {
        let localContext = new ClassRelArrowContext(this.context, this.state);
        this.enterRule(localContext, 76, DiagramDSLParser.RULE_classRelArrow);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 490;
            _la = this.tokenStream.LA(1);
            if(!(_la === 23 || ((((_la - 76)) & ~0x1F) === 0 && ((1 << (_la - 76)) & 31) !== 0))) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public erStatement(): ErStatementContext {
        let localContext = new ErStatementContext(this.context, this.state);
        this.enterRule(localContext, 78, DiagramDSLParser.RULE_erStatement);
        try {
            this.state = 494;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__80:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 492;
                this.entityDecl();
                }
                break;
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 493;
                this.erRelation();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public entityDecl(): EntityDeclContext {
        let localContext = new EntityDeclContext(this.context, this.state);
        this.enterRule(localContext, 80, DiagramDSLParser.RULE_entityDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 496;
            this.match(DiagramDSLParser.T__80);
            this.state = 497;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 500;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 32) {
                {
                this.state = 498;
                this.match(DiagramDSLParser.T__31);
                this.state = 499;
                localContext._alias = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 502;
            this.match(DiagramDSLParser.T__1);
            this.state = 506;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 116) {
                {
                {
                this.state = 503;
                this.erAttribute();
                }
                }
                this.state = 508;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 509;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public erAttribute(): ErAttributeContext {
        let localContext = new ErAttributeContext(this.context, this.state);
        this.enterRule(localContext, 82, DiagramDSLParser.RULE_erAttribute);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 511;
            localContext._attrType = this.typeRef();
            this.state = 512;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 514;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 17) {
                {
                this.state = 513;
                this.erConstraints();
                }
            }

            this.state = 517;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 119) {
                {
                this.state = 516;
                localContext._comment = this.match(DiagramDSLParser.STRING);
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public erConstraints(): ErConstraintsContext {
        let localContext = new ErConstraintsContext(this.context, this.state);
        this.enterRule(localContext, 84, DiagramDSLParser.RULE_erConstraints);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 519;
            this.match(DiagramDSLParser.T__16);
            this.state = 520;
            this.erConstraint();
            this.state = 525;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 57) {
                {
                {
                this.state = 521;
                this.match(DiagramDSLParser.T__56);
                this.state = 522;
                this.erConstraint();
                }
                }
                this.state = 527;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 528;
            this.match(DiagramDSLParser.T__17);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public erConstraint(): ErConstraintContext {
        let localContext = new ErConstraintContext(this.context, this.state);
        this.enterRule(localContext, 86, DiagramDSLParser.RULE_erConstraint);
        let _la: number;
        try {
            this.state = 546;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__81:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 530;
                this.match(DiagramDSLParser.T__81);
                }
                break;
            case DiagramDSLParser.T__82:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 531;
                this.match(DiagramDSLParser.T__82);
                this.state = 536;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 22) {
                    {
                    this.state = 532;
                    this.match(DiagramDSLParser.T__21);
                    this.state = 533;
                    localContext._targetEntity = this.match(DiagramDSLParser.ID);
                    this.state = 534;
                    this.match(DiagramDSLParser.T__83);
                    this.state = 535;
                    localContext._targetAttr = this.match(DiagramDSLParser.ID);
                    }
                }

                }
                break;
            case DiagramDSLParser.T__84:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 538;
                this.match(DiagramDSLParser.T__84);
                }
                break;
            case DiagramDSLParser.T__85:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 539;
                this.match(DiagramDSLParser.T__85);
                }
                break;
            case DiagramDSLParser.T__86:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 540;
                this.match(DiagramDSLParser.T__86);
                }
                break;
            case DiagramDSLParser.T__87:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 541;
                this.match(DiagramDSLParser.T__87);
                this.state = 542;
                this.match(DiagramDSLParser.T__55);
                this.state = 543;
                this.literal();
                this.state = 544;
                this.match(DiagramDSLParser.T__57);
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public erRelation(): ErRelationContext {
        let localContext = new ErRelationContext(this.context, this.state);
        this.enterRule(localContext, 88, DiagramDSLParser.RULE_erRelation);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 548;
            localContext._left = this.match(DiagramDSLParser.ID);
            this.state = 549;
            localContext._cardinality = this.erCardinality();
            this.state = 550;
            localContext._right = this.match(DiagramDSLParser.ID);
            this.state = 553;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 19) {
                {
                this.state = 551;
                this.match(DiagramDSLParser.T__18);
                this.state = 552;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public erCardinality(): ErCardinalityContext {
        let localContext = new ErCardinalityContext(this.context, this.state);
        this.enterRule(localContext, 90, DiagramDSLParser.RULE_erCardinality);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 555;
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 89)) & ~0x1F) === 0 && ((1 << (_la - 89)) & 15) !== 0))) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public sequenceStatement(): SequenceStatementContext {
        let localContext = new SequenceStatementContext(this.context, this.state);
        this.enterRule(localContext, 92, DiagramDSLParser.RULE_sequenceStatement);
        try {
            this.state = 563;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__47:
            case DiagramDSLParser.T__92:
            case DiagramDSLParser.T__93:
            case DiagramDSLParser.T__94:
            case DiagramDSLParser.T__95:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 557;
                this.participantDecl();
                }
                break;
            case DiagramDSLParser.T__96:
            case DiagramDSLParser.T__97:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 558;
                this.activationStmt();
                }
                break;
            case DiagramDSLParser.T__98:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 559;
                this.loopBlock();
                }
                break;
            case DiagramDSLParser.T__100:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 560;
                this.altBlock();
                }
                break;
            case DiagramDSLParser.T__99:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 561;
                this.optBlock();
                }
                break;
            case DiagramDSLParser.T__102:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 562;
                this.parBlock();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public participantDecl(): ParticipantDeclContext {
        let localContext = new ParticipantDeclContext(this.context, this.state);
        this.enterRule(localContext, 94, DiagramDSLParser.RULE_participantDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 565;
            localContext._role = this.participantRole();
            this.state = 566;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 569;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 32) {
                {
                this.state = 567;
                this.match(DiagramDSLParser.T__31);
                this.state = 568;
                localContext._alias = this.match(DiagramDSLParser.STRING);
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public participantRole(): ParticipantRoleContext {
        let localContext = new ParticipantRoleContext(this.context, this.state);
        this.enterRule(localContext, 96, DiagramDSLParser.RULE_participantRole);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 571;
            _la = this.tokenStream.LA(1);
            if(!(_la === 48 || ((((_la - 93)) & ~0x1F) === 0 && ((1 << (_la - 93)) & 15) !== 0))) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public activationStmt(): ActivationStmtContext {
        let localContext = new ActivationStmtContext(this.context, this.state);
        this.enterRule(localContext, 98, DiagramDSLParser.RULE_activationStmt);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 573;
            localContext._action = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(_la === 97 || _la === 98)) {
                localContext._action = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 574;
            localContext._target = this.match(DiagramDSLParser.ID);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public loopBlock(): LoopBlockContext {
        let localContext = new LoopBlockContext(this.context, this.state);
        this.enterRule(localContext, 100, DiagramDSLParser.RULE_loopBlock);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 576;
            this.match(DiagramDSLParser.T__98);
            this.state = 577;
            localContext._condition = this.match(DiagramDSLParser.STRING);
            this.state = 578;
            this.match(DiagramDSLParser.T__1);
            this.state = 582;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 21 || _la === 27 || ((((_la - 97)) & ~0x1F) === 0 && ((1 << (_la - 97)) & 524319) !== 0)) {
                {
                {
                this.state = 579;
                this.sequenceInnerStatement();
                }
                }
                this.state = 584;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 585;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public optBlock(): OptBlockContext {
        let localContext = new OptBlockContext(this.context, this.state);
        this.enterRule(localContext, 102, DiagramDSLParser.RULE_optBlock);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 587;
            this.match(DiagramDSLParser.T__99);
            this.state = 588;
            localContext._condition = this.match(DiagramDSLParser.STRING);
            this.state = 589;
            this.match(DiagramDSLParser.T__1);
            this.state = 593;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 21 || _la === 27 || ((((_la - 97)) & ~0x1F) === 0 && ((1 << (_la - 97)) & 524319) !== 0)) {
                {
                {
                this.state = 590;
                this.sequenceInnerStatement();
                }
                }
                this.state = 595;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 596;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public altBlock(): AltBlockContext {
        let localContext = new AltBlockContext(this.context, this.state);
        this.enterRule(localContext, 104, DiagramDSLParser.RULE_altBlock);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 598;
            this.match(DiagramDSLParser.T__100);
            this.state = 599;
            localContext._condition = this.match(DiagramDSLParser.STRING);
            this.state = 600;
            this.match(DiagramDSLParser.T__1);
            this.state = 604;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 21 || _la === 27 || ((((_la - 97)) & ~0x1F) === 0 && ((1 << (_la - 97)) & 524319) !== 0)) {
                {
                {
                this.state = 601;
                this.sequenceInnerStatement();
                }
                }
                this.state = 606;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 607;
            this.match(DiagramDSLParser.T__2);
            this.state = 611;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 102) {
                {
                {
                this.state = 608;
                this.elseBranch();
                }
                }
                this.state = 613;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public elseBranch(): ElseBranchContext {
        let localContext = new ElseBranchContext(this.context, this.state);
        this.enterRule(localContext, 106, DiagramDSLParser.RULE_elseBranch);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 614;
            this.match(DiagramDSLParser.T__101);
            this.state = 616;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 119) {
                {
                this.state = 615;
                localContext._condition = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 618;
            this.match(DiagramDSLParser.T__1);
            this.state = 622;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 21 || _la === 27 || ((((_la - 97)) & ~0x1F) === 0 && ((1 << (_la - 97)) & 524319) !== 0)) {
                {
                {
                this.state = 619;
                this.sequenceInnerStatement();
                }
                }
                this.state = 624;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 625;
            this.match(DiagramDSLParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public parBlock(): ParBlockContext {
        let localContext = new ParBlockContext(this.context, this.state);
        this.enterRule(localContext, 108, DiagramDSLParser.RULE_parBlock);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 627;
            this.match(DiagramDSLParser.T__102);
            this.state = 628;
            localContext._label = this.match(DiagramDSLParser.STRING);
            this.state = 629;
            this.match(DiagramDSLParser.T__1);
            this.state = 633;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 21 || _la === 27 || ((((_la - 97)) & ~0x1F) === 0 && ((1 << (_la - 97)) & 524319) !== 0)) {
                {
                {
                this.state = 630;
                this.sequenceInnerStatement();
                }
                }
                this.state = 635;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 636;
            this.match(DiagramDSLParser.T__2);
            this.state = 649;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 104) {
                {
                {
                this.state = 637;
                this.match(DiagramDSLParser.T__103);
                this.state = 638;
                localContext._label = this.match(DiagramDSLParser.STRING);
                this.state = 639;
                this.match(DiagramDSLParser.T__1);
                this.state = 643;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 21 || _la === 27 || ((((_la - 97)) & ~0x1F) === 0 && ((1 << (_la - 97)) & 524319) !== 0)) {
                    {
                    {
                    this.state = 640;
                    this.sequenceInnerStatement();
                    }
                    }
                    this.state = 645;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                this.state = 646;
                this.match(DiagramDSLParser.T__2);
                }
                }
                this.state = 651;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public sequenceInnerStatement(): SequenceInnerStatementContext {
        let localContext = new SequenceInnerStatementContext(this.context, this.state);
        this.enterRule(localContext, 110, DiagramDSLParser.RULE_sequenceInnerStatement);
        try {
            this.state = 658;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__20:
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 652;
                this.commonTransition();
                }
                break;
            case DiagramDSLParser.T__96:
            case DiagramDSLParser.T__97:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 653;
                this.activationStmt();
                }
                break;
            case DiagramDSLParser.T__26:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 654;
                this.noteStatement();
                }
                break;
            case DiagramDSLParser.T__98:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 655;
                this.loopBlock();
                }
                break;
            case DiagramDSLParser.T__100:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 656;
                this.altBlock();
                }
                break;
            case DiagramDSLParser.T__99:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 657;
                this.optBlock();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }

    public expr(): ExprContext;
    public expr(_p: number): ExprContext;
    public expr(_p?: number): ExprContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new ExprContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 112;
        this.enterRecursionRule(localContext, 112, DiagramDSLParser.RULE_expr, _p);
        let _la: number;
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 669;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__106:
                {
                localContext = new LogicalNotExprContext(localContext);
                this.context = localContext;
                previousContext = localContext;

                this.state = 661;
                this.match(DiagramDSLParser.T__106);
                this.state = 662;
                this.expr(7);
                }
                break;
            case DiagramDSLParser.T__55:
                {
                localContext = new ParenExprContext(localContext);
                this.context = localContext;
                previousContext = localContext;
                this.state = 663;
                this.match(DiagramDSLParser.T__55);
                this.state = 664;
                this.expr(0);
                this.state = 665;
                this.match(DiagramDSLParser.T__57);
                }
                break;
            case DiagramDSLParser.T__113:
            case DiagramDSLParser.BOOL_LIT:
            case DiagramDSLParser.INT_LIT:
            case DiagramDSLParser.FLOAT_LIT:
            case DiagramDSLParser.STRING:
                {
                localContext = new LiteralExprContext(localContext);
                this.context = localContext;
                previousContext = localContext;
                this.state = 667;
                this.literal();
                }
                break;
            case DiagramDSLParser.ID:
                {
                localContext = new IdentifierExprContext(localContext);
                this.context = localContext;
                previousContext = localContext;
                this.state = 668;
                this.qualifiedName();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 688;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 75, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    this.state = 686;
                    this.errorHandler.sync(this);
                    switch (this.interpreter.adaptivePredict(this.tokenStream, 74, this.context) ) {
                    case 1:
                        {
                        localContext = new LogicalOrExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 671;
                        if (!(this.precpred(this.context, 9))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 9)");
                        }
                        this.state = 672;
                        this.match(DiagramDSLParser.T__104);
                        this.state = 673;
                        this.expr(10);
                        }
                        break;
                    case 2:
                        {
                        localContext = new LogicalAndExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 674;
                        if (!(this.precpred(this.context, 8))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 8)");
                        }
                        this.state = 675;
                        this.match(DiagramDSLParser.T__105);
                        this.state = 676;
                        this.expr(9);
                        }
                        break;
                    case 3:
                        {
                        localContext = new ComparisonExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 677;
                        if (!(this.precpred(this.context, 6))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 6)");
                        }
                        this.state = 678;
                        (localContext as ComparisonExprContext)._op = this.tokenStream.LT(1);
                        _la = this.tokenStream.LA(1);
                        if(!(_la === 68 || _la === 69 || ((((_la - 108)) & ~0x1F) === 0 && ((1 << (_la - 108)) & 15) !== 0))) {
                            (localContext as ComparisonExprContext)._op = this.errorHandler.recoverInline(this);
                        }
                        else {
                            this.errorHandler.reportMatch(this);
                            this.consume();
                        }
                        this.state = 679;
                        this.expr(7);
                        }
                        break;
                    case 4:
                        {
                        localContext = new AdditiveExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 680;
                        if (!(this.precpred(this.context, 5))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 5)");
                        }
                        this.state = 681;
                        (localContext as AdditiveExprContext)._op = this.tokenStream.LT(1);
                        _la = this.tokenStream.LA(1);
                        if(!(_la === 71 || _la === 72)) {
                            (localContext as AdditiveExprContext)._op = this.errorHandler.recoverInline(this);
                        }
                        else {
                            this.errorHandler.reportMatch(this);
                            this.consume();
                        }
                        this.state = 682;
                        this.expr(6);
                        }
                        break;
                    case 5:
                        {
                        localContext = new MultiplicativeExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 683;
                        if (!(this.precpred(this.context, 4))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 4)");
                        }
                        this.state = 684;
                        (localContext as MultiplicativeExprContext)._op = this.tokenStream.LT(1);
                        _la = this.tokenStream.LA(1);
                        if(!(_la === 20 || _la === 112 || _la === 113)) {
                            (localContext as MultiplicativeExprContext)._op = this.errorHandler.recoverInline(this);
                        }
                        else {
                            this.errorHandler.reportMatch(this);
                            this.consume();
                        }
                        this.state = 685;
                        this.expr(5);
                        }
                        break;
                    }
                    }
                }
                this.state = 690;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 75, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }
    public qualifiedName(): QualifiedNameContext {
        let localContext = new QualifiedNameContext(this.context, this.state);
        this.enterRule(localContext, 114, DiagramDSLParser.RULE_qualifiedName);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 691;
            this.match(DiagramDSLParser.ID);
            this.state = 696;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 76, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    {
                    {
                    this.state = 692;
                    this.match(DiagramDSLParser.T__83);
                    this.state = 693;
                    this.match(DiagramDSLParser.ID);
                    }
                    }
                }
                this.state = 698;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 76, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public literal(): LiteralContext {
        let localContext = new LiteralContext(this.context, this.state);
        this.enterRule(localContext, 116, DiagramDSLParser.RULE_literal);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 699;
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 114)) & ~0x1F) === 0 && ((1 << (_la - 114)) & 59) !== 0))) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public typeRef(): TypeRefContext {
        let localContext = new TypeRefContext(this.context, this.state);
        this.enterRule(localContext, 118, DiagramDSLParser.RULE_typeRef);
        let _la: number;
        try {
            this.state = 716;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 79, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 701;
                localContext._baseType = this.match(DiagramDSLParser.ID);
                this.state = 706;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 68) {
                    {
                    this.state = 702;
                    this.match(DiagramDSLParser.T__67);
                    this.state = 703;
                    this.typeArgList();
                    this.state = 704;
                    this.match(DiagramDSLParser.T__68);
                    }
                }

                this.state = 710;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 17) {
                    {
                    this.state = 708;
                    this.match(DiagramDSLParser.T__16);
                    this.state = 709;
                    this.match(DiagramDSLParser.T__17);
                    }
                }

                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 712;
                localContext._baseType = this.match(DiagramDSLParser.ID);
                this.state = 713;
                this.match(DiagramDSLParser.T__55);
                this.state = 714;
                localContext._size = this.match(DiagramDSLParser.INT_LIT);
                this.state = 715;
                this.match(DiagramDSLParser.T__57);
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public typeArgList(): TypeArgListContext {
        let localContext = new TypeArgListContext(this.context, this.state);
        this.enterRule(localContext, 120, DiagramDSLParser.RULE_typeArgList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 718;
            this.typeRef();
            this.state = 723;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 57) {
                {
                {
                this.state = 719;
                this.match(DiagramDSLParser.T__56);
                this.state = 720;
                this.typeRef();
                }
                }
                this.state = 725;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }

    public override sempred(localContext: antlr.ParserRuleContext | null, ruleIndex: number, predIndex: number): boolean {
        switch (ruleIndex) {
        case 56:
            return this.expr_sempred(localContext as ExprContext, predIndex);
        }
        return true;
    }
    private expr_sempred(localContext: ExprContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 0:
            return this.precpred(this.context, 9);
        case 1:
            return this.precpred(this.context, 8);
        case 2:
            return this.precpred(this.context, 6);
        case 3:
            return this.precpred(this.context, 5);
        case 4:
            return this.precpred(this.context, 4);
        }
        return true;
    }

    public static readonly _serializedATN: number[] = [
        4,1,122,727,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,2,6,
        7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,13,7,
        13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,7,17,2,18,7,18,2,19,7,19,2,
        20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,24,2,25,7,25,2,26,7,
        26,2,27,7,27,2,28,7,28,2,29,7,29,2,30,7,30,2,31,7,31,2,32,7,32,2,
        33,7,33,2,34,7,34,2,35,7,35,2,36,7,36,2,37,7,37,2,38,7,38,2,39,7,
        39,2,40,7,40,2,41,7,41,2,42,7,42,2,43,7,43,2,44,7,44,2,45,7,45,2,
        46,7,46,2,47,7,47,2,48,7,48,2,49,7,49,2,50,7,50,2,51,7,51,2,52,7,
        52,2,53,7,53,2,54,7,54,2,55,7,55,2,56,7,56,2,57,7,57,2,58,7,58,2,
        59,7,59,2,60,7,60,1,0,1,0,1,0,1,0,1,0,5,0,128,8,0,10,0,12,0,131,
        9,0,1,0,5,0,134,8,0,10,0,12,0,137,9,0,1,0,1,0,1,0,1,1,1,1,1,2,1,
        2,1,2,1,2,1,2,1,2,1,2,1,2,3,2,152,8,2,1,3,1,3,1,3,1,3,1,3,1,3,1,
        3,3,3,161,8,3,1,4,1,4,1,4,1,4,1,4,1,4,1,4,3,4,170,8,4,1,4,1,4,3,
        4,174,8,4,1,4,1,4,3,4,178,8,4,1,5,1,5,1,6,1,6,1,7,1,7,1,7,1,7,1,
        7,1,7,1,8,1,8,1,8,1,8,1,8,3,8,195,8,8,1,9,1,9,1,9,3,9,200,8,9,1,
        10,1,10,1,10,1,10,3,10,206,8,10,1,10,3,10,209,8,10,1,10,3,10,212,
        8,10,1,11,1,11,1,11,1,11,1,11,3,11,219,8,11,1,11,1,11,5,11,223,8,
        11,10,11,12,11,226,9,11,1,11,1,11,1,12,1,12,1,12,1,12,3,12,234,8,
        12,1,13,1,13,1,13,1,13,1,13,1,13,1,14,1,14,1,14,1,14,1,15,1,15,5,
        15,248,8,15,10,15,12,15,251,9,15,1,15,1,15,1,16,1,16,1,16,1,16,1,
        17,1,17,1,17,3,17,262,8,17,1,18,1,18,1,18,3,18,267,8,18,1,18,3,18,
        270,8,18,1,18,3,18,273,8,18,1,19,1,19,1,19,1,19,1,20,1,20,1,20,3,
        20,282,8,20,1,20,1,20,1,20,5,20,287,8,20,10,20,12,20,290,9,20,1,
        20,1,20,1,21,1,21,1,21,1,21,1,21,1,21,1,21,1,21,3,21,302,8,21,1,
        21,1,21,1,21,1,21,1,21,3,21,309,8,21,1,21,1,21,1,22,1,22,1,22,1,
        22,1,22,5,22,318,8,22,10,22,12,22,321,9,22,1,22,1,22,1,23,1,23,1,
        23,1,23,1,24,1,24,1,24,1,24,1,24,3,24,334,8,24,1,25,1,25,1,25,1,
        25,5,25,340,8,25,10,25,12,25,343,9,25,1,25,1,25,1,26,3,26,348,8,
        26,1,26,1,26,1,26,3,26,353,8,26,1,26,1,26,3,26,357,8,26,1,26,1,26,
        3,26,361,8,26,1,26,1,26,5,26,365,8,26,10,26,12,26,368,9,26,1,26,
        1,26,1,27,1,27,1,27,3,27,375,8,27,1,27,1,27,3,27,379,8,27,1,27,1,
        27,5,27,383,8,27,10,27,12,27,386,9,27,1,27,1,27,1,28,1,28,1,28,1,
        28,1,28,1,28,5,28,396,8,28,10,28,12,28,399,9,28,1,28,3,28,402,8,
        28,1,28,1,28,1,29,1,29,1,30,1,30,1,30,1,30,5,30,412,8,30,10,30,12,
        30,415,9,30,1,30,1,30,1,31,1,31,1,31,5,31,422,8,31,10,31,12,31,425,
        9,31,1,32,3,32,428,8,32,1,32,5,32,431,8,32,10,32,12,32,434,9,32,
        1,32,1,32,1,32,3,32,439,8,32,1,32,1,32,1,32,3,32,444,8,32,1,32,3,
        32,447,8,32,1,32,5,32,450,8,32,10,32,12,32,453,9,32,1,32,1,32,1,
        32,1,32,3,32,459,8,32,3,32,461,8,32,1,33,1,33,1,34,1,34,1,35,1,35,
        1,35,5,35,470,8,35,10,35,12,35,473,9,35,1,36,1,36,1,36,1,37,1,37,
        3,37,480,8,37,1,37,1,37,3,37,484,8,37,1,37,1,37,1,37,3,37,489,8,
        37,1,38,1,38,1,39,1,39,3,39,495,8,39,1,40,1,40,1,40,1,40,3,40,501,
        8,40,1,40,1,40,5,40,505,8,40,10,40,12,40,508,9,40,1,40,1,40,1,41,
        1,41,1,41,3,41,515,8,41,1,41,3,41,518,8,41,1,42,1,42,1,42,1,42,5,
        42,524,8,42,10,42,12,42,527,9,42,1,42,1,42,1,43,1,43,1,43,1,43,1,
        43,1,43,3,43,537,8,43,1,43,1,43,1,43,1,43,1,43,1,43,1,43,1,43,3,
        43,547,8,43,1,44,1,44,1,44,1,44,1,44,3,44,554,8,44,1,45,1,45,1,46,
        1,46,1,46,1,46,1,46,1,46,3,46,564,8,46,1,47,1,47,1,47,1,47,3,47,
        570,8,47,1,48,1,48,1,49,1,49,1,49,1,50,1,50,1,50,1,50,5,50,581,8,
        50,10,50,12,50,584,9,50,1,50,1,50,1,51,1,51,1,51,1,51,5,51,592,8,
        51,10,51,12,51,595,9,51,1,51,1,51,1,52,1,52,1,52,1,52,5,52,603,8,
        52,10,52,12,52,606,9,52,1,52,1,52,5,52,610,8,52,10,52,12,52,613,
        9,52,1,53,1,53,3,53,617,8,53,1,53,1,53,5,53,621,8,53,10,53,12,53,
        624,9,53,1,53,1,53,1,54,1,54,1,54,1,54,5,54,632,8,54,10,54,12,54,
        635,9,54,1,54,1,54,1,54,1,54,1,54,5,54,642,8,54,10,54,12,54,645,
        9,54,1,54,5,54,648,8,54,10,54,12,54,651,9,54,1,55,1,55,1,55,1,55,
        1,55,1,55,3,55,659,8,55,1,56,1,56,1,56,1,56,1,56,1,56,1,56,1,56,
        1,56,3,56,670,8,56,1,56,1,56,1,56,1,56,1,56,1,56,1,56,1,56,1,56,
        1,56,1,56,1,56,1,56,1,56,1,56,5,56,687,8,56,10,56,12,56,690,9,56,
        1,57,1,57,1,57,5,57,695,8,57,10,57,12,57,698,9,57,1,58,1,58,1,59,
        1,59,1,59,1,59,1,59,3,59,707,8,59,1,59,1,59,3,59,711,8,59,1,59,1,
        59,1,59,1,59,3,59,717,8,59,1,60,1,60,1,60,5,60,722,8,60,10,60,12,
        60,725,9,60,1,60,0,1,112,61,0,2,4,6,8,10,12,14,16,18,20,22,24,26,
        28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,
        72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,
        112,114,116,118,120,0,19,1,0,4,8,1,0,11,14,2,0,21,21,116,116,1,0,
        22,26,1,0,34,37,1,0,38,39,1,0,40,42,1,0,44,50,1,0,59,61,1,0,71,74,
        3,0,39,39,63,63,75,75,2,0,23,23,76,80,1,0,89,92,2,0,48,48,93,96,
        1,0,97,98,2,0,68,69,108,111,1,0,71,72,2,0,20,20,112,113,2,0,114,
        115,117,119,777,0,122,1,0,0,0,2,141,1,0,0,0,4,151,1,0,0,0,6,160,
        1,0,0,0,8,162,1,0,0,0,10,179,1,0,0,0,12,181,1,0,0,0,14,183,1,0,0,
        0,16,194,1,0,0,0,18,199,1,0,0,0,20,201,1,0,0,0,22,213,1,0,0,0,24,
        233,1,0,0,0,26,235,1,0,0,0,28,241,1,0,0,0,30,245,1,0,0,0,32,254,
        1,0,0,0,34,261,1,0,0,0,36,263,1,0,0,0,38,274,1,0,0,0,40,278,1,0,
        0,0,42,293,1,0,0,0,44,312,1,0,0,0,46,324,1,0,0,0,48,333,1,0,0,0,
        50,335,1,0,0,0,52,347,1,0,0,0,54,371,1,0,0,0,56,389,1,0,0,0,58,405,
        1,0,0,0,60,407,1,0,0,0,62,418,1,0,0,0,64,460,1,0,0,0,66,462,1,0,
        0,0,68,464,1,0,0,0,70,466,1,0,0,0,72,474,1,0,0,0,74,477,1,0,0,0,
        76,490,1,0,0,0,78,494,1,0,0,0,80,496,1,0,0,0,82,511,1,0,0,0,84,519,
        1,0,0,0,86,546,1,0,0,0,88,548,1,0,0,0,90,555,1,0,0,0,92,563,1,0,
        0,0,94,565,1,0,0,0,96,571,1,0,0,0,98,573,1,0,0,0,100,576,1,0,0,0,
        102,587,1,0,0,0,104,598,1,0,0,0,106,614,1,0,0,0,108,627,1,0,0,0,
        110,658,1,0,0,0,112,669,1,0,0,0,114,691,1,0,0,0,116,699,1,0,0,0,
        118,716,1,0,0,0,120,718,1,0,0,0,122,123,5,1,0,0,123,124,3,2,1,0,
        124,125,5,119,0,0,125,129,5,2,0,0,126,128,3,4,2,0,127,126,1,0,0,
        0,128,131,1,0,0,0,129,127,1,0,0,0,129,130,1,0,0,0,130,135,1,0,0,
        0,131,129,1,0,0,0,132,134,3,6,3,0,133,132,1,0,0,0,134,137,1,0,0,
        0,135,133,1,0,0,0,135,136,1,0,0,0,136,138,1,0,0,0,137,135,1,0,0,
        0,138,139,5,3,0,0,139,140,5,0,0,1,140,1,1,0,0,0,141,142,7,0,0,0,
        142,3,1,0,0,0,143,144,5,9,0,0,144,145,5,10,0,0,145,152,7,1,0,0,146,
        147,5,9,0,0,147,148,5,15,0,0,148,152,5,119,0,0,149,150,5,9,0,0,150,
        152,5,16,0,0,151,143,1,0,0,0,151,146,1,0,0,0,151,149,1,0,0,0,152,
        5,1,0,0,0,153,161,3,18,9,0,154,161,3,34,17,0,155,161,3,48,24,0,156,
        161,3,78,39,0,157,161,3,92,46,0,158,161,3,8,4,0,159,161,3,14,7,0,
        160,153,1,0,0,0,160,154,1,0,0,0,160,155,1,0,0,0,160,156,1,0,0,0,
        160,157,1,0,0,0,160,158,1,0,0,0,160,159,1,0,0,0,161,7,1,0,0,0,162,
        163,3,10,5,0,163,164,3,12,6,0,164,169,3,10,5,0,165,166,5,17,0,0,
        166,167,3,112,56,0,167,168,5,18,0,0,168,170,1,0,0,0,169,165,1,0,
        0,0,169,170,1,0,0,0,170,173,1,0,0,0,171,172,5,19,0,0,172,174,5,119,
        0,0,173,171,1,0,0,0,173,174,1,0,0,0,174,177,1,0,0,0,175,176,5,20,
        0,0,176,178,5,119,0,0,177,175,1,0,0,0,177,178,1,0,0,0,178,9,1,0,
        0,0,179,180,7,2,0,0,180,11,1,0,0,0,181,182,7,3,0,0,182,13,1,0,0,
        0,183,184,5,27,0,0,184,185,3,16,8,0,185,186,5,116,0,0,186,187,5,
        19,0,0,187,188,5,119,0,0,188,15,1,0,0,0,189,190,5,28,0,0,190,195,
        5,29,0,0,191,192,5,30,0,0,192,195,5,29,0,0,193,195,5,31,0,0,194,
        189,1,0,0,0,194,191,1,0,0,0,194,193,1,0,0,0,195,17,1,0,0,0,196,200,
        3,20,10,0,197,200,3,22,11,0,198,200,3,26,13,0,199,196,1,0,0,0,199,
        197,1,0,0,0,199,198,1,0,0,0,200,19,1,0,0,0,201,202,5,4,0,0,202,205,
        5,116,0,0,203,204,5,32,0,0,204,206,5,119,0,0,205,203,1,0,0,0,205,
        206,1,0,0,0,206,208,1,0,0,0,207,209,3,28,14,0,208,207,1,0,0,0,208,
        209,1,0,0,0,209,211,1,0,0,0,210,212,3,30,15,0,211,210,1,0,0,0,211,
        212,1,0,0,0,212,21,1,0,0,0,213,214,5,33,0,0,214,215,5,4,0,0,215,
        218,5,116,0,0,216,217,5,32,0,0,217,219,5,119,0,0,218,216,1,0,0,0,
        218,219,1,0,0,0,219,220,1,0,0,0,220,224,5,2,0,0,221,223,3,24,12,
        0,222,221,1,0,0,0,223,226,1,0,0,0,224,222,1,0,0,0,224,225,1,0,0,
        0,225,227,1,0,0,0,226,224,1,0,0,0,227,228,5,3,0,0,228,23,1,0,0,0,
        229,234,3,20,10,0,230,234,3,22,11,0,231,234,3,26,13,0,232,234,3,
        8,4,0,233,229,1,0,0,0,233,230,1,0,0,0,233,231,1,0,0,0,233,232,1,
        0,0,0,234,25,1,0,0,0,235,236,5,4,0,0,236,237,5,116,0,0,237,238,5,
        17,0,0,238,239,7,4,0,0,239,240,5,18,0,0,240,27,1,0,0,0,241,242,5,
        17,0,0,242,243,7,5,0,0,243,244,5,18,0,0,244,29,1,0,0,0,245,249,5,
        2,0,0,246,248,3,32,16,0,247,246,1,0,0,0,248,251,1,0,0,0,249,247,
        1,0,0,0,249,250,1,0,0,0,250,252,1,0,0,0,251,249,1,0,0,0,252,253,
        5,3,0,0,253,31,1,0,0,0,254,255,7,6,0,0,255,256,5,20,0,0,256,257,
        5,119,0,0,257,33,1,0,0,0,258,262,3,36,18,0,259,262,3,40,20,0,260,
        262,3,42,21,0,261,258,1,0,0,0,261,259,1,0,0,0,261,260,1,0,0,0,262,
        35,1,0,0,0,263,264,5,43,0,0,264,266,5,116,0,0,265,267,3,38,19,0,
        266,265,1,0,0,0,266,267,1,0,0,0,267,269,1,0,0,0,268,270,5,119,0,
        0,269,268,1,0,0,0,269,270,1,0,0,0,270,272,1,0,0,0,271,273,3,44,22,
        0,272,271,1,0,0,0,272,273,1,0,0,0,273,37,1,0,0,0,274,275,5,17,0,
        0,275,276,7,7,0,0,276,277,5,18,0,0,277,39,1,0,0,0,278,279,5,51,0,
        0,279,281,5,116,0,0,280,282,5,119,0,0,281,280,1,0,0,0,281,282,1,
        0,0,0,282,283,1,0,0,0,283,288,5,2,0,0,284,287,3,34,17,0,285,287,
        3,8,4,0,286,284,1,0,0,0,286,285,1,0,0,0,287,290,1,0,0,0,288,286,
        1,0,0,0,288,289,1,0,0,0,289,291,1,0,0,0,290,288,1,0,0,0,291,292,
        5,3,0,0,292,41,1,0,0,0,293,294,5,52,0,0,294,295,5,116,0,0,295,296,
        5,2,0,0,296,297,5,53,0,0,297,298,5,22,0,0,298,301,5,116,0,0,299,
        300,5,19,0,0,300,302,5,119,0,0,301,299,1,0,0,0,301,302,1,0,0,0,302,
        303,1,0,0,0,303,304,5,54,0,0,304,305,5,22,0,0,305,308,5,116,0,0,
        306,307,5,19,0,0,307,309,5,119,0,0,308,306,1,0,0,0,308,309,1,0,0,
        0,309,310,1,0,0,0,310,311,5,3,0,0,311,43,1,0,0,0,312,313,5,55,0,
        0,313,314,5,56,0,0,314,319,3,46,23,0,315,316,5,57,0,0,316,318,3,
        46,23,0,317,315,1,0,0,0,318,321,1,0,0,0,319,317,1,0,0,0,319,320,
        1,0,0,0,320,322,1,0,0,0,321,319,1,0,0,0,322,323,5,58,0,0,323,45,
        1,0,0,0,324,325,7,8,0,0,325,326,5,19,0,0,326,327,5,119,0,0,327,47,
        1,0,0,0,328,334,3,50,25,0,329,334,3,52,26,0,330,334,3,54,27,0,331,
        334,3,56,28,0,332,334,3,74,37,0,333,328,1,0,0,0,333,329,1,0,0,0,
        333,330,1,0,0,0,333,331,1,0,0,0,333,332,1,0,0,0,334,49,1,0,0,0,335,
        336,5,62,0,0,336,337,5,116,0,0,337,341,5,2,0,0,338,340,3,48,24,0,
        339,338,1,0,0,0,340,343,1,0,0,0,341,339,1,0,0,0,341,342,1,0,0,0,
        342,344,1,0,0,0,343,341,1,0,0,0,344,345,5,3,0,0,345,51,1,0,0,0,346,
        348,5,63,0,0,347,346,1,0,0,0,347,348,1,0,0,0,348,349,1,0,0,0,349,
        350,5,6,0,0,350,352,5,116,0,0,351,353,3,60,30,0,352,351,1,0,0,0,
        352,353,1,0,0,0,353,356,1,0,0,0,354,355,5,64,0,0,355,357,5,116,0,
        0,356,354,1,0,0,0,356,357,1,0,0,0,357,360,1,0,0,0,358,359,5,65,0,
        0,359,361,3,62,31,0,360,358,1,0,0,0,360,361,1,0,0,0,361,362,1,0,
        0,0,362,366,5,2,0,0,363,365,3,64,32,0,364,363,1,0,0,0,365,368,1,
        0,0,0,366,364,1,0,0,0,366,367,1,0,0,0,367,369,1,0,0,0,368,366,1,
        0,0,0,369,370,5,3,0,0,370,53,1,0,0,0,371,372,5,66,0,0,372,374,5,
        116,0,0,373,375,3,60,30,0,374,373,1,0,0,0,374,375,1,0,0,0,375,378,
        1,0,0,0,376,377,5,64,0,0,377,379,3,62,31,0,378,376,1,0,0,0,378,379,
        1,0,0,0,379,380,1,0,0,0,380,384,5,2,0,0,381,383,3,64,32,0,382,381,
        1,0,0,0,383,386,1,0,0,0,384,382,1,0,0,0,384,385,1,0,0,0,385,387,
        1,0,0,0,386,384,1,0,0,0,387,388,5,3,0,0,388,55,1,0,0,0,389,390,5,
        67,0,0,390,391,5,116,0,0,391,392,5,2,0,0,392,397,3,58,29,0,393,394,
        5,57,0,0,394,396,3,58,29,0,395,393,1,0,0,0,396,399,1,0,0,0,397,395,
        1,0,0,0,397,398,1,0,0,0,398,401,1,0,0,0,399,397,1,0,0,0,400,402,
        5,57,0,0,401,400,1,0,0,0,401,402,1,0,0,0,402,403,1,0,0,0,403,404,
        5,3,0,0,404,57,1,0,0,0,405,406,5,116,0,0,406,59,1,0,0,0,407,408,
        5,68,0,0,408,413,5,116,0,0,409,410,5,57,0,0,410,412,5,116,0,0,411,
        409,1,0,0,0,412,415,1,0,0,0,413,411,1,0,0,0,413,414,1,0,0,0,414,
        416,1,0,0,0,415,413,1,0,0,0,416,417,5,69,0,0,417,61,1,0,0,0,418,
        423,5,116,0,0,419,420,5,57,0,0,420,422,5,116,0,0,421,419,1,0,0,0,
        422,425,1,0,0,0,423,421,1,0,0,0,423,424,1,0,0,0,424,63,1,0,0,0,425,
        423,1,0,0,0,426,428,3,66,33,0,427,426,1,0,0,0,427,428,1,0,0,0,428,
        432,1,0,0,0,429,431,3,68,34,0,430,429,1,0,0,0,431,434,1,0,0,0,432,
        430,1,0,0,0,432,433,1,0,0,0,433,435,1,0,0,0,434,432,1,0,0,0,435,
        436,5,116,0,0,436,438,5,56,0,0,437,439,3,70,35,0,438,437,1,0,0,0,
        438,439,1,0,0,0,439,440,1,0,0,0,440,443,5,58,0,0,441,442,5,19,0,
        0,442,444,3,118,59,0,443,441,1,0,0,0,443,444,1,0,0,0,444,461,1,0,
        0,0,445,447,3,66,33,0,446,445,1,0,0,0,446,447,1,0,0,0,447,451,1,
        0,0,0,448,450,3,68,34,0,449,448,1,0,0,0,450,453,1,0,0,0,451,449,
        1,0,0,0,451,452,1,0,0,0,452,454,1,0,0,0,453,451,1,0,0,0,454,455,
        3,118,59,0,455,458,5,116,0,0,456,457,5,70,0,0,457,459,3,116,58,0,
        458,456,1,0,0,0,458,459,1,0,0,0,459,461,1,0,0,0,460,427,1,0,0,0,
        460,446,1,0,0,0,461,65,1,0,0,0,462,463,7,9,0,0,463,67,1,0,0,0,464,
        465,7,10,0,0,465,69,1,0,0,0,466,471,3,72,36,0,467,468,5,57,0,0,468,
        470,3,72,36,0,469,467,1,0,0,0,470,473,1,0,0,0,471,469,1,0,0,0,471,
        472,1,0,0,0,472,71,1,0,0,0,473,471,1,0,0,0,474,475,3,118,59,0,475,
        476,5,116,0,0,476,73,1,0,0,0,477,479,5,116,0,0,478,480,5,119,0,0,
        479,478,1,0,0,0,479,480,1,0,0,0,480,481,1,0,0,0,481,483,3,76,38,
        0,482,484,5,119,0,0,483,482,1,0,0,0,483,484,1,0,0,0,484,485,1,0,
        0,0,485,488,5,116,0,0,486,487,5,19,0,0,487,489,5,119,0,0,488,486,
        1,0,0,0,488,489,1,0,0,0,489,75,1,0,0,0,490,491,7,11,0,0,491,77,1,
        0,0,0,492,495,3,80,40,0,493,495,3,88,44,0,494,492,1,0,0,0,494,493,
        1,0,0,0,495,79,1,0,0,0,496,497,5,81,0,0,497,500,5,116,0,0,498,499,
        5,32,0,0,499,501,5,119,0,0,500,498,1,0,0,0,500,501,1,0,0,0,501,502,
        1,0,0,0,502,506,5,2,0,0,503,505,3,82,41,0,504,503,1,0,0,0,505,508,
        1,0,0,0,506,504,1,0,0,0,506,507,1,0,0,0,507,509,1,0,0,0,508,506,
        1,0,0,0,509,510,5,3,0,0,510,81,1,0,0,0,511,512,3,118,59,0,512,514,
        5,116,0,0,513,515,3,84,42,0,514,513,1,0,0,0,514,515,1,0,0,0,515,
        517,1,0,0,0,516,518,5,119,0,0,517,516,1,0,0,0,517,518,1,0,0,0,518,
        83,1,0,0,0,519,520,5,17,0,0,520,525,3,86,43,0,521,522,5,57,0,0,522,
        524,3,86,43,0,523,521,1,0,0,0,524,527,1,0,0,0,525,523,1,0,0,0,525,
        526,1,0,0,0,526,528,1,0,0,0,527,525,1,0,0,0,528,529,5,18,0,0,529,
        85,1,0,0,0,530,547,5,82,0,0,531,536,5,83,0,0,532,533,5,22,0,0,533,
        534,5,116,0,0,534,535,5,84,0,0,535,537,5,116,0,0,536,532,1,0,0,0,
        536,537,1,0,0,0,537,547,1,0,0,0,538,547,5,85,0,0,539,547,5,86,0,
        0,540,547,5,87,0,0,541,542,5,88,0,0,542,543,5,56,0,0,543,544,3,116,
        58,0,544,545,5,58,0,0,545,547,1,0,0,0,546,530,1,0,0,0,546,531,1,
        0,0,0,546,538,1,0,0,0,546,539,1,0,0,0,546,540,1,0,0,0,546,541,1,
        0,0,0,547,87,1,0,0,0,548,549,5,116,0,0,549,550,3,90,45,0,550,553,
        5,116,0,0,551,552,5,19,0,0,552,554,5,119,0,0,553,551,1,0,0,0,553,
        554,1,0,0,0,554,89,1,0,0,0,555,556,7,12,0,0,556,91,1,0,0,0,557,564,
        3,94,47,0,558,564,3,98,49,0,559,564,3,100,50,0,560,564,3,104,52,
        0,561,564,3,102,51,0,562,564,3,108,54,0,563,557,1,0,0,0,563,558,
        1,0,0,0,563,559,1,0,0,0,563,560,1,0,0,0,563,561,1,0,0,0,563,562,
        1,0,0,0,564,93,1,0,0,0,565,566,3,96,48,0,566,569,5,116,0,0,567,568,
        5,32,0,0,568,570,5,119,0,0,569,567,1,0,0,0,569,570,1,0,0,0,570,95,
        1,0,0,0,571,572,7,13,0,0,572,97,1,0,0,0,573,574,7,14,0,0,574,575,
        5,116,0,0,575,99,1,0,0,0,576,577,5,99,0,0,577,578,5,119,0,0,578,
        582,5,2,0,0,579,581,3,110,55,0,580,579,1,0,0,0,581,584,1,0,0,0,582,
        580,1,0,0,0,582,583,1,0,0,0,583,585,1,0,0,0,584,582,1,0,0,0,585,
        586,5,3,0,0,586,101,1,0,0,0,587,588,5,100,0,0,588,589,5,119,0,0,
        589,593,5,2,0,0,590,592,3,110,55,0,591,590,1,0,0,0,592,595,1,0,0,
        0,593,591,1,0,0,0,593,594,1,0,0,0,594,596,1,0,0,0,595,593,1,0,0,
        0,596,597,5,3,0,0,597,103,1,0,0,0,598,599,5,101,0,0,599,600,5,119,
        0,0,600,604,5,2,0,0,601,603,3,110,55,0,602,601,1,0,0,0,603,606,1,
        0,0,0,604,602,1,0,0,0,604,605,1,0,0,0,605,607,1,0,0,0,606,604,1,
        0,0,0,607,611,5,3,0,0,608,610,3,106,53,0,609,608,1,0,0,0,610,613,
        1,0,0,0,611,609,1,0,0,0,611,612,1,0,0,0,612,105,1,0,0,0,613,611,
        1,0,0,0,614,616,5,102,0,0,615,617,5,119,0,0,616,615,1,0,0,0,616,
        617,1,0,0,0,617,618,1,0,0,0,618,622,5,2,0,0,619,621,3,110,55,0,620,
        619,1,0,0,0,621,624,1,0,0,0,622,620,1,0,0,0,622,623,1,0,0,0,623,
        625,1,0,0,0,624,622,1,0,0,0,625,626,5,3,0,0,626,107,1,0,0,0,627,
        628,5,103,0,0,628,629,5,119,0,0,629,633,5,2,0,0,630,632,3,110,55,
        0,631,630,1,0,0,0,632,635,1,0,0,0,633,631,1,0,0,0,633,634,1,0,0,
        0,634,636,1,0,0,0,635,633,1,0,0,0,636,649,5,3,0,0,637,638,5,104,
        0,0,638,639,5,119,0,0,639,643,5,2,0,0,640,642,3,110,55,0,641,640,
        1,0,0,0,642,645,1,0,0,0,643,641,1,0,0,0,643,644,1,0,0,0,644,646,
        1,0,0,0,645,643,1,0,0,0,646,648,5,3,0,0,647,637,1,0,0,0,648,651,
        1,0,0,0,649,647,1,0,0,0,649,650,1,0,0,0,650,109,1,0,0,0,651,649,
        1,0,0,0,652,659,3,8,4,0,653,659,3,98,49,0,654,659,3,14,7,0,655,659,
        3,100,50,0,656,659,3,104,52,0,657,659,3,102,51,0,658,652,1,0,0,0,
        658,653,1,0,0,0,658,654,1,0,0,0,658,655,1,0,0,0,658,656,1,0,0,0,
        658,657,1,0,0,0,659,111,1,0,0,0,660,661,6,56,-1,0,661,662,5,107,
        0,0,662,670,3,112,56,7,663,664,5,56,0,0,664,665,3,112,56,0,665,666,
        5,58,0,0,666,670,1,0,0,0,667,670,3,116,58,0,668,670,3,114,57,0,669,
        660,1,0,0,0,669,663,1,0,0,0,669,667,1,0,0,0,669,668,1,0,0,0,670,
        688,1,0,0,0,671,672,10,9,0,0,672,673,5,105,0,0,673,687,3,112,56,
        10,674,675,10,8,0,0,675,676,5,106,0,0,676,687,3,112,56,9,677,678,
        10,6,0,0,678,679,7,15,0,0,679,687,3,112,56,7,680,681,10,5,0,0,681,
        682,7,16,0,0,682,687,3,112,56,6,683,684,10,4,0,0,684,685,7,17,0,
        0,685,687,3,112,56,5,686,671,1,0,0,0,686,674,1,0,0,0,686,677,1,0,
        0,0,686,680,1,0,0,0,686,683,1,0,0,0,687,690,1,0,0,0,688,686,1,0,
        0,0,688,689,1,0,0,0,689,113,1,0,0,0,690,688,1,0,0,0,691,696,5,116,
        0,0,692,693,5,84,0,0,693,695,5,116,0,0,694,692,1,0,0,0,695,698,1,
        0,0,0,696,694,1,0,0,0,696,697,1,0,0,0,697,115,1,0,0,0,698,696,1,
        0,0,0,699,700,7,18,0,0,700,117,1,0,0,0,701,706,5,116,0,0,702,703,
        5,68,0,0,703,704,3,120,60,0,704,705,5,69,0,0,705,707,1,0,0,0,706,
        702,1,0,0,0,706,707,1,0,0,0,707,710,1,0,0,0,708,709,5,17,0,0,709,
        711,5,18,0,0,710,708,1,0,0,0,710,711,1,0,0,0,711,717,1,0,0,0,712,
        713,5,116,0,0,713,714,5,56,0,0,714,715,5,117,0,0,715,717,5,58,0,
        0,716,701,1,0,0,0,716,712,1,0,0,0,717,119,1,0,0,0,718,723,3,118,
        59,0,719,720,5,57,0,0,720,722,3,118,59,0,721,719,1,0,0,0,722,725,
        1,0,0,0,723,721,1,0,0,0,723,724,1,0,0,0,724,121,1,0,0,0,725,723,
        1,0,0,0,81,129,135,151,160,169,173,177,194,199,205,208,211,218,224,
        233,249,261,266,269,272,281,286,288,301,308,319,333,341,347,352,
        356,360,366,374,378,384,397,401,413,423,427,432,438,443,446,451,
        458,460,471,479,483,488,494,500,506,514,517,525,536,546,553,563,
        569,582,593,604,611,616,622,633,643,649,658,669,686,688,696,706,
        710,716,723
    ];

    private static __ATN: antlr.ATN;
    public static get _ATN(): antlr.ATN {
        if (!DiagramDSLParser.__ATN) {
            DiagramDSLParser.__ATN = new antlr.ATNDeserializer().deserialize(DiagramDSLParser._serializedATN);
        }

        return DiagramDSLParser.__ATN;
    }


    private static readonly vocabulary = new antlr.Vocabulary(DiagramDSLParser.literalNames, DiagramDSLParser.symbolicNames, []);

    public override get vocabulary(): antlr.Vocabulary {
        return DiagramDSLParser.vocabulary;
    }

    private static readonly decisionsToDFA = DiagramDSLParser._ATN.decisionToState.map( (ds: antlr.DecisionState, index: number) => new antlr.DFA(ds, index) );
}

export class ProgramContext extends antlr.ParserRuleContext {
    public _title?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public diagramType(): DiagramTypeContext {
        return this.getRuleContext(0, DiagramTypeContext)!;
    }
    public EOF(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.EOF, 0)!;
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
    }
    public directive(): DirectiveContext[];
    public directive(i: number): DirectiveContext | null;
    public directive(i?: number): DirectiveContext[] | DirectiveContext | null {
        if (i === undefined) {
            return this.getRuleContexts(DirectiveContext);
        }

        return this.getRuleContext(i, DirectiveContext);
    }
    public statement(): StatementContext[];
    public statement(i: number): StatementContext | null;
    public statement(i?: number): StatementContext[] | StatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StatementContext);
        }

        return this.getRuleContext(i, StatementContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_program;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitProgram) {
            return visitor.visitProgram(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class DiagramTypeContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_diagramType;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitDiagramType) {
            return visitor.visitDiagramType(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class DirectiveContext extends antlr.ParserRuleContext {
    public _dir?: Token | null;
    public _themeName?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_directive;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitDirective) {
            return visitor.visitDirective(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateStatement(): StateStatementContext | null {
        return this.getRuleContext(0, StateStatementContext);
    }
    public flowchartStatement(): FlowchartStatementContext | null {
        return this.getRuleContext(0, FlowchartStatementContext);
    }
    public classStatement(): ClassStatementContext | null {
        return this.getRuleContext(0, ClassStatementContext);
    }
    public erStatement(): ErStatementContext | null {
        return this.getRuleContext(0, ErStatementContext);
    }
    public sequenceStatement(): SequenceStatementContext | null {
        return this.getRuleContext(0, SequenceStatementContext);
    }
    public commonTransition(): CommonTransitionContext | null {
        return this.getRuleContext(0, CommonTransitionContext);
    }
    public noteStatement(): NoteStatementContext | null {
        return this.getRuleContext(0, NoteStatementContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_statement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStatement) {
            return visitor.visitStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class CommonTransitionContext extends antlr.ParserRuleContext {
    public _from_?: StateEndpointContext;
    public _arrow?: TransitionArrowContext;
    public _to?: StateEndpointContext;
    public _guard?: ExprContext;
    public _label?: Token | null;
    public _effect?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateEndpoint(): StateEndpointContext[];
    public stateEndpoint(i: number): StateEndpointContext | null;
    public stateEndpoint(i?: number): StateEndpointContext[] | StateEndpointContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StateEndpointContext);
        }

        return this.getRuleContext(i, StateEndpointContext);
    }
    public transitionArrow(): TransitionArrowContext {
        return this.getRuleContext(0, TransitionArrowContext)!;
    }
    public expr(): ExprContext | null {
        return this.getRuleContext(0, ExprContext);
    }
    public STRING(): antlr.TerminalNode[];
    public STRING(i: number): antlr.TerminalNode | null;
    public STRING(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.STRING);
    	} else {
    		return this.getToken(DiagramDSLParser.STRING, i);
    	}
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_commonTransition;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitCommonTransition) {
            return visitor.visitCommonTransition(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateEndpointContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateEndpoint;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateEndpoint) {
            return visitor.visitStateEndpoint(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class TransitionArrowContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_transitionArrow;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitTransitionArrow) {
            return visitor.visitTransitionArrow(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class NoteStatementContext extends antlr.ParserRuleContext {
    public _target?: Token | null;
    public _text?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public notePosition(): NotePositionContext {
        return this.getRuleContext(0, NotePositionContext)!;
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_noteStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitNoteStatement) {
            return visitor.visitNoteStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class NotePositionContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_notePosition;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitNotePosition) {
            return visitor.visitNotePosition(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateDecl(): StateDeclContext | null {
        return this.getRuleContext(0, StateDeclContext);
    }
    public compositeStateDecl(): CompositeStateDeclContext | null {
        return this.getRuleContext(0, CompositeStateDeclContext);
    }
    public pseudoStateDecl(): PseudoStateDeclContext | null {
        return this.getRuleContext(0, PseudoStateDeclContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateStatement) {
            return visitor.visitStateStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public _alias?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public stateModifier(): StateModifierContext | null {
        return this.getRuleContext(0, StateModifierContext);
    }
    public stateBody(): StateBodyContext | null {
        return this.getRuleContext(0, StateBodyContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateDecl) {
            return visitor.visitStateDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class CompositeStateDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public _alias?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public stateInnerStatement(): StateInnerStatementContext[];
    public stateInnerStatement(i: number): StateInnerStatementContext | null;
    public stateInnerStatement(i?: number): StateInnerStatementContext[] | StateInnerStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StateInnerStatementContext);
        }

        return this.getRuleContext(i, StateInnerStatementContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_compositeStateDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitCompositeStateDecl) {
            return visitor.visitCompositeStateDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateInnerStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateDecl(): StateDeclContext | null {
        return this.getRuleContext(0, StateDeclContext);
    }
    public compositeStateDecl(): CompositeStateDeclContext | null {
        return this.getRuleContext(0, CompositeStateDeclContext);
    }
    public pseudoStateDecl(): PseudoStateDeclContext | null {
        return this.getRuleContext(0, PseudoStateDeclContext);
    }
    public commonTransition(): CommonTransitionContext | null {
        return this.getRuleContext(0, CommonTransitionContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateInnerStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateInnerStatement) {
            return visitor.visitStateInnerStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class PseudoStateDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public _kind?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_pseudoStateDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitPseudoStateDecl) {
            return visitor.visitPseudoStateDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateModifierContext extends antlr.ParserRuleContext {
    public _mod?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateModifier;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateModifier) {
            return visitor.visitStateModifier(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateBodyContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateBehavior(): StateBehaviorContext[];
    public stateBehavior(i: number): StateBehaviorContext | null;
    public stateBehavior(i?: number): StateBehaviorContext[] | StateBehaviorContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StateBehaviorContext);
        }

        return this.getRuleContext(i, StateBehaviorContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateBody;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateBody) {
            return visitor.visitStateBody(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateBehaviorContext extends antlr.ParserRuleContext {
    public _phase?: Token | null;
    public _action?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateBehavior;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateBehavior) {
            return visitor.visitStateBehavior(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class FlowchartStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public nodeDecl(): NodeDeclContext | null {
        return this.getRuleContext(0, NodeDeclContext);
    }
    public subgraphDecl(): SubgraphDeclContext | null {
        return this.getRuleContext(0, SubgraphDeclContext);
    }
    public conditionalFlow(): ConditionalFlowContext | null {
        return this.getRuleContext(0, ConditionalFlowContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_flowchartStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitFlowchartStatement) {
            return visitor.visitFlowchartStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class NodeDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public _label?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public nodeShape(): NodeShapeContext | null {
        return this.getRuleContext(0, NodeShapeContext);
    }
    public styleAnnotation(): StyleAnnotationContext | null {
        return this.getRuleContext(0, StyleAnnotationContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_nodeDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitNodeDecl) {
            return visitor.visitNodeDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class NodeShapeContext extends antlr.ParserRuleContext {
    public _shape?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_nodeShape;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitNodeShape) {
            return visitor.visitNodeShape(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class SubgraphDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public _label?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public flowchartStatement(): FlowchartStatementContext[];
    public flowchartStatement(i: number): FlowchartStatementContext | null;
    public flowchartStatement(i?: number): FlowchartStatementContext[] | FlowchartStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(FlowchartStatementContext);
        }

        return this.getRuleContext(i, FlowchartStatementContext);
    }
    public commonTransition(): CommonTransitionContext[];
    public commonTransition(i: number): CommonTransitionContext | null;
    public commonTransition(i?: number): CommonTransitionContext[] | CommonTransitionContext | null {
        if (i === undefined) {
            return this.getRuleContexts(CommonTransitionContext);
        }

        return this.getRuleContext(i, CommonTransitionContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_subgraphDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitSubgraphDecl) {
            return visitor.visitSubgraphDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ConditionalFlowContext extends antlr.ParserRuleContext {
    public _conditionNode?: Token | null;
    public _yesTarget?: Token | null;
    public _yesLabel?: Token | null;
    public _noTarget?: Token | null;
    public _noLabel?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode[];
    public ID(i: number): antlr.TerminalNode | null;
    public ID(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.ID);
    	} else {
    		return this.getToken(DiagramDSLParser.ID, i);
    	}
    }
    public STRING(): antlr.TerminalNode[];
    public STRING(i: number): antlr.TerminalNode | null;
    public STRING(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.STRING);
    	} else {
    		return this.getToken(DiagramDSLParser.STRING, i);
    	}
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_conditionalFlow;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitConditionalFlow) {
            return visitor.visitConditionalFlow(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StyleAnnotationContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public styleProp(): StylePropContext[];
    public styleProp(i: number): StylePropContext | null;
    public styleProp(i?: number): StylePropContext[] | StylePropContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StylePropContext);
        }

        return this.getRuleContext(i, StylePropContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_styleAnnotation;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStyleAnnotation) {
            return visitor.visitStyleAnnotation(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StylePropContext extends antlr.ParserRuleContext {
    public _prop?: Token | null;
    public _val?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_styleProp;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStyleProp) {
            return visitor.visitStyleProp(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ClassStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public packageDecl(): PackageDeclContext | null {
        return this.getRuleContext(0, PackageDeclContext);
    }
    public classDecl(): ClassDeclContext | null {
        return this.getRuleContext(0, ClassDeclContext);
    }
    public interfaceDecl(): InterfaceDeclContext | null {
        return this.getRuleContext(0, InterfaceDeclContext);
    }
    public enumDecl(): EnumDeclContext | null {
        return this.getRuleContext(0, EnumDeclContext);
    }
    public classRelation(): ClassRelationContext | null {
        return this.getRuleContext(0, ClassRelationContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_classStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitClassStatement) {
            return visitor.visitClassStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class PackageDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public classStatement(): ClassStatementContext[];
    public classStatement(i: number): ClassStatementContext | null;
    public classStatement(i?: number): ClassStatementContext[] | ClassStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ClassStatementContext);
        }

        return this.getRuleContext(i, ClassStatementContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_packageDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitPackageDecl) {
            return visitor.visitPackageDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ClassDeclContext extends antlr.ParserRuleContext {
    public _isAbstract?: Token | null;
    public _name?: Token | null;
    public _parent?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode[];
    public ID(i: number): antlr.TerminalNode | null;
    public ID(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.ID);
    	} else {
    		return this.getToken(DiagramDSLParser.ID, i);
    	}
    }
    public typeParams(): TypeParamsContext | null {
        return this.getRuleContext(0, TypeParamsContext);
    }
    public ifaceList(): IfaceListContext | null {
        return this.getRuleContext(0, IfaceListContext);
    }
    public classMember(): ClassMemberContext[];
    public classMember(i: number): ClassMemberContext | null;
    public classMember(i?: number): ClassMemberContext[] | ClassMemberContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ClassMemberContext);
        }

        return this.getRuleContext(i, ClassMemberContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_classDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitClassDecl) {
            return visitor.visitClassDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class InterfaceDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public typeParams(): TypeParamsContext | null {
        return this.getRuleContext(0, TypeParamsContext);
    }
    public ifaceList(): IfaceListContext | null {
        return this.getRuleContext(0, IfaceListContext);
    }
    public classMember(): ClassMemberContext[];
    public classMember(i: number): ClassMemberContext | null;
    public classMember(i?: number): ClassMemberContext[] | ClassMemberContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ClassMemberContext);
        }

        return this.getRuleContext(i, ClassMemberContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_interfaceDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitInterfaceDecl) {
            return visitor.visitInterfaceDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class EnumDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public enumValue(): EnumValueContext[];
    public enumValue(i: number): EnumValueContext | null;
    public enumValue(i?: number): EnumValueContext[] | EnumValueContext | null {
        if (i === undefined) {
            return this.getRuleContexts(EnumValueContext);
        }

        return this.getRuleContext(i, EnumValueContext);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_enumDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitEnumDecl) {
            return visitor.visitEnumDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class EnumValueContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_enumValue;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitEnumValue) {
            return visitor.visitEnumValue(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class TypeParamsContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode[];
    public ID(i: number): antlr.TerminalNode | null;
    public ID(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.ID);
    	} else {
    		return this.getToken(DiagramDSLParser.ID, i);
    	}
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_typeParams;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitTypeParams) {
            return visitor.visitTypeParams(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class IfaceListContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode[];
    public ID(i: number): antlr.TerminalNode | null;
    public ID(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.ID);
    	} else {
    		return this.getToken(DiagramDSLParser.ID, i);
    	}
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_ifaceList;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitIfaceList) {
            return visitor.visitIfaceList(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ClassMemberContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_classMember;
    }
    public override copyFrom(ctx: ClassMemberContext): void {
        super.copyFrom(ctx);
    }
}
export class FieldDeclContext extends ClassMemberContext {
    public _fieldType?: TypeRefContext;
    public _name?: Token | null;
    public _defaultVal?: LiteralContext;
    public constructor(ctx: ClassMemberContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public typeRef(): TypeRefContext {
        return this.getRuleContext(0, TypeRefContext)!;
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public visibility(): VisibilityContext | null {
        return this.getRuleContext(0, VisibilityContext);
    }
    public memberModifier(): MemberModifierContext[];
    public memberModifier(i: number): MemberModifierContext | null;
    public memberModifier(i?: number): MemberModifierContext[] | MemberModifierContext | null {
        if (i === undefined) {
            return this.getRuleContexts(MemberModifierContext);
        }

        return this.getRuleContext(i, MemberModifierContext);
    }
    public literal(): LiteralContext | null {
        return this.getRuleContext(0, LiteralContext);
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitFieldDecl) {
            return visitor.visitFieldDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class MethodDeclContext extends ClassMemberContext {
    public _name?: Token | null;
    public _returnType?: TypeRefContext;
    public constructor(ctx: ClassMemberContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public visibility(): VisibilityContext | null {
        return this.getRuleContext(0, VisibilityContext);
    }
    public memberModifier(): MemberModifierContext[];
    public memberModifier(i: number): MemberModifierContext | null;
    public memberModifier(i?: number): MemberModifierContext[] | MemberModifierContext | null {
        if (i === undefined) {
            return this.getRuleContexts(MemberModifierContext);
        }

        return this.getRuleContext(i, MemberModifierContext);
    }
    public paramList(): ParamListContext | null {
        return this.getRuleContext(0, ParamListContext);
    }
    public typeRef(): TypeRefContext | null {
        return this.getRuleContext(0, TypeRefContext);
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitMethodDecl) {
            return visitor.visitMethodDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class VisibilityContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_visibility;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitVisibility) {
            return visitor.visitVisibility(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class MemberModifierContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_memberModifier;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitMemberModifier) {
            return visitor.visitMemberModifier(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ParamListContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public param(): ParamContext[];
    public param(i: number): ParamContext | null;
    public param(i?: number): ParamContext[] | ParamContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ParamContext);
        }

        return this.getRuleContext(i, ParamContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_paramList;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitParamList) {
            return visitor.visitParamList(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ParamContext extends antlr.ParserRuleContext {
    public _paramType?: TypeRefContext;
    public _name?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public typeRef(): TypeRefContext {
        return this.getRuleContext(0, TypeRefContext)!;
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_param;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitParam) {
            return visitor.visitParam(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ClassRelationContext extends antlr.ParserRuleContext {
    public _left?: Token | null;
    public _leftMult?: Token | null;
    public _relType?: ClassRelArrowContext;
    public _rightMult?: Token | null;
    public _right?: Token | null;
    public _label?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode[];
    public ID(i: number): antlr.TerminalNode | null;
    public ID(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.ID);
    	} else {
    		return this.getToken(DiagramDSLParser.ID, i);
    	}
    }
    public classRelArrow(): ClassRelArrowContext {
        return this.getRuleContext(0, ClassRelArrowContext)!;
    }
    public STRING(): antlr.TerminalNode[];
    public STRING(i: number): antlr.TerminalNode | null;
    public STRING(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.STRING);
    	} else {
    		return this.getToken(DiagramDSLParser.STRING, i);
    	}
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_classRelation;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitClassRelation) {
            return visitor.visitClassRelation(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ClassRelArrowContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_classRelArrow;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitClassRelArrow) {
            return visitor.visitClassRelArrow(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ErStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public entityDecl(): EntityDeclContext | null {
        return this.getRuleContext(0, EntityDeclContext);
    }
    public erRelation(): ErRelationContext | null {
        return this.getRuleContext(0, ErRelationContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_erStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitErStatement) {
            return visitor.visitErStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class EntityDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public _alias?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public erAttribute(): ErAttributeContext[];
    public erAttribute(i: number): ErAttributeContext | null;
    public erAttribute(i?: number): ErAttributeContext[] | ErAttributeContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ErAttributeContext);
        }

        return this.getRuleContext(i, ErAttributeContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_entityDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitEntityDecl) {
            return visitor.visitEntityDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ErAttributeContext extends antlr.ParserRuleContext {
    public _attrType?: TypeRefContext;
    public _name?: Token | null;
    public _comment?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public typeRef(): TypeRefContext {
        return this.getRuleContext(0, TypeRefContext)!;
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public erConstraints(): ErConstraintsContext | null {
        return this.getRuleContext(0, ErConstraintsContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_erAttribute;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitErAttribute) {
            return visitor.visitErAttribute(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ErConstraintsContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public erConstraint(): ErConstraintContext[];
    public erConstraint(i: number): ErConstraintContext | null;
    public erConstraint(i?: number): ErConstraintContext[] | ErConstraintContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ErConstraintContext);
        }

        return this.getRuleContext(i, ErConstraintContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_erConstraints;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitErConstraints) {
            return visitor.visitErConstraints(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ErConstraintContext extends antlr.ParserRuleContext {
    public _targetEntity?: Token | null;
    public _targetAttr?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode[];
    public ID(i: number): antlr.TerminalNode | null;
    public ID(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.ID);
    	} else {
    		return this.getToken(DiagramDSLParser.ID, i);
    	}
    }
    public literal(): LiteralContext | null {
        return this.getRuleContext(0, LiteralContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_erConstraint;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitErConstraint) {
            return visitor.visitErConstraint(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ErRelationContext extends antlr.ParserRuleContext {
    public _left?: Token | null;
    public _cardinality?: ErCardinalityContext;
    public _right?: Token | null;
    public _label?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode[];
    public ID(i: number): antlr.TerminalNode | null;
    public ID(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.ID);
    	} else {
    		return this.getToken(DiagramDSLParser.ID, i);
    	}
    }
    public erCardinality(): ErCardinalityContext {
        return this.getRuleContext(0, ErCardinalityContext)!;
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_erRelation;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitErRelation) {
            return visitor.visitErRelation(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ErCardinalityContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_erCardinality;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitErCardinality) {
            return visitor.visitErCardinality(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class SequenceStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public participantDecl(): ParticipantDeclContext | null {
        return this.getRuleContext(0, ParticipantDeclContext);
    }
    public activationStmt(): ActivationStmtContext | null {
        return this.getRuleContext(0, ActivationStmtContext);
    }
    public loopBlock(): LoopBlockContext | null {
        return this.getRuleContext(0, LoopBlockContext);
    }
    public altBlock(): AltBlockContext | null {
        return this.getRuleContext(0, AltBlockContext);
    }
    public optBlock(): OptBlockContext | null {
        return this.getRuleContext(0, OptBlockContext);
    }
    public parBlock(): ParBlockContext | null {
        return this.getRuleContext(0, ParBlockContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_sequenceStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitSequenceStatement) {
            return visitor.visitSequenceStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ParticipantDeclContext extends antlr.ParserRuleContext {
    public _role?: ParticipantRoleContext;
    public _name?: Token | null;
    public _alias?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public participantRole(): ParticipantRoleContext {
        return this.getRuleContext(0, ParticipantRoleContext)!;
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_participantDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitParticipantDecl) {
            return visitor.visitParticipantDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ParticipantRoleContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_participantRole;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitParticipantRole) {
            return visitor.visitParticipantRole(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ActivationStmtContext extends antlr.ParserRuleContext {
    public _action?: Token | null;
    public _target?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_activationStmt;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitActivationStmt) {
            return visitor.visitActivationStmt(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class LoopBlockContext extends antlr.ParserRuleContext {
    public _condition?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
    }
    public sequenceInnerStatement(): SequenceInnerStatementContext[];
    public sequenceInnerStatement(i: number): SequenceInnerStatementContext | null;
    public sequenceInnerStatement(i?: number): SequenceInnerStatementContext[] | SequenceInnerStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(SequenceInnerStatementContext);
        }

        return this.getRuleContext(i, SequenceInnerStatementContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_loopBlock;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitLoopBlock) {
            return visitor.visitLoopBlock(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class OptBlockContext extends antlr.ParserRuleContext {
    public _condition?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
    }
    public sequenceInnerStatement(): SequenceInnerStatementContext[];
    public sequenceInnerStatement(i: number): SequenceInnerStatementContext | null;
    public sequenceInnerStatement(i?: number): SequenceInnerStatementContext[] | SequenceInnerStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(SequenceInnerStatementContext);
        }

        return this.getRuleContext(i, SequenceInnerStatementContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_optBlock;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitOptBlock) {
            return visitor.visitOptBlock(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class AltBlockContext extends antlr.ParserRuleContext {
    public _condition?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
    }
    public sequenceInnerStatement(): SequenceInnerStatementContext[];
    public sequenceInnerStatement(i: number): SequenceInnerStatementContext | null;
    public sequenceInnerStatement(i?: number): SequenceInnerStatementContext[] | SequenceInnerStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(SequenceInnerStatementContext);
        }

        return this.getRuleContext(i, SequenceInnerStatementContext);
    }
    public elseBranch(): ElseBranchContext[];
    public elseBranch(i: number): ElseBranchContext | null;
    public elseBranch(i?: number): ElseBranchContext[] | ElseBranchContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ElseBranchContext);
        }

        return this.getRuleContext(i, ElseBranchContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_altBlock;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitAltBlock) {
            return visitor.visitAltBlock(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ElseBranchContext extends antlr.ParserRuleContext {
    public _condition?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public sequenceInnerStatement(): SequenceInnerStatementContext[];
    public sequenceInnerStatement(i: number): SequenceInnerStatementContext | null;
    public sequenceInnerStatement(i?: number): SequenceInnerStatementContext[] | SequenceInnerStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(SequenceInnerStatementContext);
        }

        return this.getRuleContext(i, SequenceInnerStatementContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_elseBranch;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitElseBranch) {
            return visitor.visitElseBranch(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ParBlockContext extends antlr.ParserRuleContext {
    public _label?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public STRING(): antlr.TerminalNode[];
    public STRING(i: number): antlr.TerminalNode | null;
    public STRING(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.STRING);
    	} else {
    		return this.getToken(DiagramDSLParser.STRING, i);
    	}
    }
    public sequenceInnerStatement(): SequenceInnerStatementContext[];
    public sequenceInnerStatement(i: number): SequenceInnerStatementContext | null;
    public sequenceInnerStatement(i?: number): SequenceInnerStatementContext[] | SequenceInnerStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(SequenceInnerStatementContext);
        }

        return this.getRuleContext(i, SequenceInnerStatementContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_parBlock;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitParBlock) {
            return visitor.visitParBlock(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class SequenceInnerStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public commonTransition(): CommonTransitionContext | null {
        return this.getRuleContext(0, CommonTransitionContext);
    }
    public activationStmt(): ActivationStmtContext | null {
        return this.getRuleContext(0, ActivationStmtContext);
    }
    public noteStatement(): NoteStatementContext | null {
        return this.getRuleContext(0, NoteStatementContext);
    }
    public loopBlock(): LoopBlockContext | null {
        return this.getRuleContext(0, LoopBlockContext);
    }
    public altBlock(): AltBlockContext | null {
        return this.getRuleContext(0, AltBlockContext);
    }
    public optBlock(): OptBlockContext | null {
        return this.getRuleContext(0, OptBlockContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_sequenceInnerStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitSequenceInnerStatement) {
            return visitor.visitSequenceInnerStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ExprContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_expr;
    }
    public override copyFrom(ctx: ExprContext): void {
        super.copyFrom(ctx);
    }
}
export class LogicalNotExprContext extends ExprContext {
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public expr(): ExprContext {
        return this.getRuleContext(0, ExprContext)!;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitLogicalNotExpr) {
            return visitor.visitLogicalNotExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class LogicalOrExprContext extends ExprContext {
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public expr(): ExprContext[];
    public expr(i: number): ExprContext | null;
    public expr(i?: number): ExprContext[] | ExprContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ExprContext);
        }

        return this.getRuleContext(i, ExprContext);
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitLogicalOrExpr) {
            return visitor.visitLogicalOrExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class LogicalAndExprContext extends ExprContext {
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public expr(): ExprContext[];
    public expr(i: number): ExprContext | null;
    public expr(i?: number): ExprContext[] | ExprContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ExprContext);
        }

        return this.getRuleContext(i, ExprContext);
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitLogicalAndExpr) {
            return visitor.visitLogicalAndExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class LiteralExprContext extends ExprContext {
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public literal(): LiteralContext {
        return this.getRuleContext(0, LiteralContext)!;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitLiteralExpr) {
            return visitor.visitLiteralExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class ComparisonExprContext extends ExprContext {
    public _op?: Token | null;
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public expr(): ExprContext[];
    public expr(i: number): ExprContext | null;
    public expr(i?: number): ExprContext[] | ExprContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ExprContext);
        }

        return this.getRuleContext(i, ExprContext);
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitComparisonExpr) {
            return visitor.visitComparisonExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class AdditiveExprContext extends ExprContext {
    public _op?: Token | null;
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public expr(): ExprContext[];
    public expr(i: number): ExprContext | null;
    public expr(i?: number): ExprContext[] | ExprContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ExprContext);
        }

        return this.getRuleContext(i, ExprContext);
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitAdditiveExpr) {
            return visitor.visitAdditiveExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class MultiplicativeExprContext extends ExprContext {
    public _op?: Token | null;
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public expr(): ExprContext[];
    public expr(i: number): ExprContext | null;
    public expr(i?: number): ExprContext[] | ExprContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ExprContext);
        }

        return this.getRuleContext(i, ExprContext);
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitMultiplicativeExpr) {
            return visitor.visitMultiplicativeExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class ParenExprContext extends ExprContext {
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public expr(): ExprContext {
        return this.getRuleContext(0, ExprContext)!;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitParenExpr) {
            return visitor.visitParenExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class IdentifierExprContext extends ExprContext {
    public constructor(ctx: ExprContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public qualifiedName(): QualifiedNameContext {
        return this.getRuleContext(0, QualifiedNameContext)!;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitIdentifierExpr) {
            return visitor.visitIdentifierExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class QualifiedNameContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode[];
    public ID(i: number): antlr.TerminalNode | null;
    public ID(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.ID);
    	} else {
    		return this.getToken(DiagramDSLParser.ID, i);
    	}
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_qualifiedName;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitQualifiedName) {
            return visitor.visitQualifiedName(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class LiteralContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public INT_LIT(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.INT_LIT, 0);
    }
    public FLOAT_LIT(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.FLOAT_LIT, 0);
    }
    public BOOL_LIT(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.BOOL_LIT, 0);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_literal;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitLiteral) {
            return visitor.visitLiteral(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class TypeRefContext extends antlr.ParserRuleContext {
    public _baseType?: Token | null;
    public _size?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public typeArgList(): TypeArgListContext | null {
        return this.getRuleContext(0, TypeArgListContext);
    }
    public INT_LIT(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.INT_LIT, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_typeRef;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitTypeRef) {
            return visitor.visitTypeRef(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class TypeArgListContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public typeRef(): TypeRefContext[];
    public typeRef(i: number): TypeRefContext | null;
    public typeRef(i?: number): TypeRefContext[] | TypeRefContext | null {
        if (i === undefined) {
            return this.getRuleContexts(TypeRefContext);
        }

        return this.getRuleContext(i, TypeRefContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_typeArgList;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitTypeArgList) {
            return visitor.visitTypeArgList(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
