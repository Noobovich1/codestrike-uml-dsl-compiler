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
    public static readonly BOOL_LIT = 114;
    public static readonly FLOAT_LIT = 115;
    public static readonly INT_LIT = 116;
    public static readonly ID = 117;
    public static readonly STRING = 118;
    public static readonly WS = 119;
    public static readonly LINE_COMMENT = 120;
    public static readonly BLOCK_COMMENT = 121;
    public static readonly RULE_program = 0;
    public static readonly RULE_diagramHeader = 1;
    public static readonly RULE_diagramType = 2;
    public static readonly RULE_headerOption = 3;
    public static readonly RULE_directionOption = 4;
    public static readonly RULE_themeValue = 5;
    public static readonly RULE_statement = 6;
    public static readonly RULE_databaseDecl = 7;
    public static readonly RULE_commonTransition = 8;
    public static readonly RULE_noteStatement = 9;
    public static readonly RULE_notePosition = 10;
    public static readonly RULE_expr = 11;
    public static readonly RULE_qualifiedName = 12;
    public static readonly RULE_literal = 13;
    public static readonly RULE_typeRef = 14;
    public static readonly RULE_typeArgList = 15;
    public static readonly RULE_stateStatement = 16;
    public static readonly RULE_stateDecl = 17;
    public static readonly RULE_stateBlockBody = 18;
    public static readonly RULE_stateInner = 19;
    public static readonly RULE_compositeDecl = 20;
    public static readonly RULE_stateInnerStatement = 21;
    public static readonly RULE_pseudoDecl = 22;
    public static readonly RULE_flowchartStatement = 23;
    public static readonly RULE_nodeDecl = 24;
    public static readonly RULE_styleAnnotation = 25;
    public static readonly RULE_styleProp = 26;
    public static readonly RULE_groupDecl = 27;
    public static readonly RULE_flowInnerStatement = 28;
    public static readonly RULE_flowEdge = 29;
    public static readonly RULE_classStatement = 30;
    public static readonly RULE_packageDecl = 31;
    public static readonly RULE_classDecl = 32;
    public static readonly RULE_interfaceDecl = 33;
    public static readonly RULE_enumDecl = 34;
    public static readonly RULE_enumValue = 35;
    public static readonly RULE_typeParams = 36;
    public static readonly RULE_ifaceList = 37;
    public static readonly RULE_classMember = 38;
    public static readonly RULE_visibility = 39;
    public static readonly RULE_memberModifier = 40;
    public static readonly RULE_paramList = 41;
    public static readonly RULE_param = 42;
    public static readonly RULE_classRelation = 43;
    public static readonly RULE_erStatement = 44;
    public static readonly RULE_entityDecl = 45;
    public static readonly RULE_erAttribute = 46;
    public static readonly RULE_erConstraint = 47;
    public static readonly RULE_erRelation = 48;
    public static readonly RULE_erCardinality = 49;
    public static readonly RULE_sequenceStatement = 50;
    public static readonly RULE_participantDecl = 51;
    public static readonly RULE_participantRole = 52;
    public static readonly RULE_activationStmt = 53;
    public static readonly RULE_loopBlock = 54;
    public static readonly RULE_optBlock = 55;
    public static readonly RULE_altBlock = 56;
    public static readonly RULE_elseBranch = 57;
    public static readonly RULE_parBlock = 58;
    public static readonly RULE_andBranch = 59;
    public static readonly RULE_sequenceInnerStatement = 60;

    public static readonly literalNames = [
        null, "'flowchart'", "'statechart'", "'classdiagram'", "'erdiagram'", 
        "'sequence'", "'theme'", "'autonumber'", "'top'", "'to'", "'bottom'", 
        "'left'", "'right'", "'TB'", "'LR'", "'BT'", "'RL'", "'vertical'", 
        "'horizontal'", "'default'", "'database'", "'->'", "'-->'", "'if'", 
        "':'", "'do'", "'note'", "','", "'of'", "'over'", "'('", "')'", 
        "'not'", "'*'", "'/'", "'%'", "'+'", "'-'", "'=='", "'!='", "'<'", 
        "'<='", "'>'", "'>='", "'and'", "'or'", "'.'", "'null'", "'['", 
        "']'", "'initial'", "'final'", "'state'", "'end'", "'entry'", "'exit'", 
        "'composite'", "'history'", "'choice'", "'fork'", "'join'", "'start'", 
        "'stop'", "'step'", "'decide'", "'input'", "'subroutine'", "'circle'", 
        "'style'", "'fill'", "'stroke'", "'color'", "'group'", "'-['", "']->'", 
        "'package'", "'abstract'", "'class'", "'extends'", "'implements'", 
        "'interface'", "'enum'", "'='", "'public'", "'private'", "'protected'", 
        "'#'", "'~'", "'static'", "'contains'", "'aggregates'", "'associates'", 
        "'depends'", "'entity'", "'primary'", "'unique'", "'required'", 
        "'auto'", "'ref'", "'1-1'", "'1-N'", "'1-0..N'", "'N-M'", "'actor'", 
        "'participant'", "'boundary'", "'control'", "'activate'", "'deactivate'", 
        "'loop'", "'opt'", "'alt'", "'else'", "'par'"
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
        null, null, null, null, "BOOL_LIT", "FLOAT_LIT", "INT_LIT", "ID", 
        "STRING", "WS", "LINE_COMMENT", "BLOCK_COMMENT"
    ];
    public static readonly ruleNames = [
        "program", "diagramHeader", "diagramType", "headerOption", "directionOption", 
        "themeValue", "statement", "databaseDecl", "commonTransition", "noteStatement", 
        "notePosition", "expr", "qualifiedName", "literal", "typeRef", "typeArgList", 
        "stateStatement", "stateDecl", "stateBlockBody", "stateInner", "compositeDecl", 
        "stateInnerStatement", "pseudoDecl", "flowchartStatement", "nodeDecl", 
        "styleAnnotation", "styleProp", "groupDecl", "flowInnerStatement", 
        "flowEdge", "classStatement", "packageDecl", "classDecl", "interfaceDecl", 
        "enumDecl", "enumValue", "typeParams", "ifaceList", "classMember", 
        "visibility", "memberModifier", "paramList", "param", "classRelation", 
        "erStatement", "entityDecl", "erAttribute", "erConstraint", "erRelation", 
        "erCardinality", "sequenceStatement", "participantDecl", "participantRole", 
        "activationStmt", "loopBlock", "optBlock", "altBlock", "elseBranch", 
        "parBlock", "andBranch", "sequenceInnerStatement",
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
            this.diagramHeader();
            this.state = 126;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 20 || _la === 26 || ((((_la - 50)) & ~0x1F) === 0 && ((1 << (_la - 50)) & 3460562887) !== 0) || ((((_la - 93)) & ~0x1F) === 0 && ((1 << (_la - 93)) & 18349057) !== 0)) {
                {
                {
                this.state = 123;
                this.statement();
                }
                }
                this.state = 128;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 129;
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
    public diagramHeader(): DiagramHeaderContext {
        let localContext = new DiagramHeaderContext(this.context, this.state);
        this.enterRule(localContext, 2, DiagramDSLParser.RULE_diagramHeader);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 131;
            this.diagramType();
            this.state = 132;
            localContext._title = this.match(DiagramDSLParser.STRING);
            this.state = 136;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 523712) !== 0)) {
                {
                {
                this.state = 133;
                this.headerOption();
                }
                }
                this.state = 138;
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
    public diagramType(): DiagramTypeContext {
        let localContext = new DiagramTypeContext(this.context, this.state);
        this.enterRule(localContext, 4, DiagramDSLParser.RULE_diagramType);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 139;
            _la = this.tokenStream.LA(1);
            if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 62) !== 0))) {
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
    public headerOption(): HeaderOptionContext {
        let localContext = new HeaderOptionContext(this.context, this.state);
        this.enterRule(localContext, 6, DiagramDSLParser.RULE_headerOption);
        try {
            this.state = 145;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__7:
            case DiagramDSLParser.T__9:
            case DiagramDSLParser.T__10:
            case DiagramDSLParser.T__11:
            case DiagramDSLParser.T__12:
            case DiagramDSLParser.T__13:
            case DiagramDSLParser.T__14:
            case DiagramDSLParser.T__15:
            case DiagramDSLParser.T__16:
            case DiagramDSLParser.T__17:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 141;
                this.directionOption();
                }
                break;
            case DiagramDSLParser.T__5:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 142;
                this.match(DiagramDSLParser.T__5);
                this.state = 143;
                localContext._themeName = this.themeValue();
                }
                break;
            case DiagramDSLParser.T__6:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 144;
                this.match(DiagramDSLParser.T__6);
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
    public directionOption(): DirectionOptionContext {
        let localContext = new DirectionOptionContext(this.context, this.state);
        this.enterRule(localContext, 8, DiagramDSLParser.RULE_directionOption);
        try {
            this.state = 165;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__7:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 147;
                this.match(DiagramDSLParser.T__7);
                this.state = 148;
                this.match(DiagramDSLParser.T__8);
                this.state = 149;
                this.match(DiagramDSLParser.T__9);
                }
                break;
            case DiagramDSLParser.T__10:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 150;
                this.match(DiagramDSLParser.T__10);
                this.state = 151;
                this.match(DiagramDSLParser.T__8);
                this.state = 152;
                this.match(DiagramDSLParser.T__11);
                }
                break;
            case DiagramDSLParser.T__9:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 153;
                this.match(DiagramDSLParser.T__9);
                this.state = 154;
                this.match(DiagramDSLParser.T__8);
                this.state = 155;
                this.match(DiagramDSLParser.T__7);
                }
                break;
            case DiagramDSLParser.T__11:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 156;
                this.match(DiagramDSLParser.T__11);
                this.state = 157;
                this.match(DiagramDSLParser.T__8);
                this.state = 158;
                this.match(DiagramDSLParser.T__10);
                }
                break;
            case DiagramDSLParser.T__12:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 159;
                this.match(DiagramDSLParser.T__12);
                }
                break;
            case DiagramDSLParser.T__13:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 160;
                this.match(DiagramDSLParser.T__13);
                }
                break;
            case DiagramDSLParser.T__14:
                this.enterOuterAlt(localContext, 7);
                {
                this.state = 161;
                this.match(DiagramDSLParser.T__14);
                }
                break;
            case DiagramDSLParser.T__15:
                this.enterOuterAlt(localContext, 8);
                {
                this.state = 162;
                this.match(DiagramDSLParser.T__15);
                }
                break;
            case DiagramDSLParser.T__16:
                this.enterOuterAlt(localContext, 9);
                {
                this.state = 163;
                this.match(DiagramDSLParser.T__16);
                }
                break;
            case DiagramDSLParser.T__17:
                this.enterOuterAlt(localContext, 10);
                {
                this.state = 164;
                this.match(DiagramDSLParser.T__17);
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
    public themeValue(): ThemeValueContext {
        let localContext = new ThemeValueContext(this.context, this.state);
        this.enterRule(localContext, 10, DiagramDSLParser.RULE_themeValue);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 167;
            _la = this.tokenStream.LA(1);
            if(!(_la === 19 || _la === 117)) {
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
    public statement(): StatementContext {
        let localContext = new StatementContext(this.context, this.state);
        this.enterRule(localContext, 12, DiagramDSLParser.RULE_statement);
        try {
            this.state = 177;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 4, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 169;
                this.stateStatement();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 170;
                this.flowchartStatement();
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 171;
                this.databaseDecl();
                }
                break;
            case 4:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 172;
                this.classStatement();
                }
                break;
            case 5:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 173;
                this.erStatement();
                }
                break;
            case 6:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 174;
                this.sequenceStatement();
                }
                break;
            case 7:
                this.enterOuterAlt(localContext, 7);
                {
                this.state = 175;
                this.commonTransition();
                }
                break;
            case 8:
                this.enterOuterAlt(localContext, 8);
                {
                this.state = 176;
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
    public databaseDecl(): DatabaseDeclContext {
        let localContext = new DatabaseDeclContext(this.context, this.state);
        this.enterRule(localContext, 14, DiagramDSLParser.RULE_databaseDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 179;
            this.match(DiagramDSLParser.T__19);
            this.state = 180;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 182;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 181;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 185;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 68) {
                {
                this.state = 184;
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
    public commonTransition(): CommonTransitionContext {
        let localContext = new CommonTransitionContext(this.context, this.state);
        this.enterRule(localContext, 16, DiagramDSLParser.RULE_commonTransition);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 187;
            localContext._from_ = this.match(DiagramDSLParser.ID);
            this.state = 188;
            localContext._arrow = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(_la === 21 || _la === 22)) {
                localContext._arrow = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 189;
            localContext._to = this.match(DiagramDSLParser.ID);
            this.state = 192;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 23) {
                {
                this.state = 190;
                this.match(DiagramDSLParser.T__22);
                this.state = 191;
                localContext._guard = this.expr(0);
                }
            }

            this.state = 196;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 24) {
                {
                this.state = 194;
                this.match(DiagramDSLParser.T__23);
                this.state = 195;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 200;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 25) {
                {
                this.state = 198;
                this.match(DiagramDSLParser.T__24);
                this.state = 199;
                localContext._action = this.match(DiagramDSLParser.STRING);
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
    public noteStatement(): NoteStatementContext {
        let localContext = new NoteStatementContext(this.context, this.state);
        this.enterRule(localContext, 18, DiagramDSLParser.RULE_noteStatement);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 202;
            this.match(DiagramDSLParser.T__25);
            this.state = 203;
            this.notePosition();
            this.state = 204;
            localContext._ID = this.match(DiagramDSLParser.ID);
            localContext._targets.push(localContext._ID!);
            this.state = 209;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 27) {
                {
                {
                this.state = 205;
                this.match(DiagramDSLParser.T__26);
                this.state = 206;
                localContext._ID = this.match(DiagramDSLParser.ID);
                localContext._targets.push(localContext._ID!);
                }
                }
                this.state = 211;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 212;
            this.match(DiagramDSLParser.T__23);
            this.state = 213;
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
        this.enterRule(localContext, 20, DiagramDSLParser.RULE_notePosition);
        try {
            this.state = 220;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__10:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 215;
                this.match(DiagramDSLParser.T__10);
                this.state = 216;
                this.match(DiagramDSLParser.T__27);
                }
                break;
            case DiagramDSLParser.T__11:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 217;
                this.match(DiagramDSLParser.T__11);
                this.state = 218;
                this.match(DiagramDSLParser.T__27);
                }
                break;
            case DiagramDSLParser.T__28:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 219;
                this.match(DiagramDSLParser.T__28);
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
        let _startState = 22;
        this.enterRecursionRule(localContext, 22, DiagramDSLParser.RULE_expr, _p);
        let _la: number;
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 231;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__29:
                {
                localContext = new ParenExprContext(localContext);
                this.context = localContext;
                previousContext = localContext;

                this.state = 223;
                this.match(DiagramDSLParser.T__29);
                this.state = 224;
                this.expr(0);
                this.state = 225;
                this.match(DiagramDSLParser.T__30);
                }
                break;
            case DiagramDSLParser.T__46:
            case DiagramDSLParser.BOOL_LIT:
            case DiagramDSLParser.FLOAT_LIT:
            case DiagramDSLParser.INT_LIT:
            case DiagramDSLParser.STRING:
                {
                localContext = new LiteralExprContext(localContext);
                this.context = localContext;
                previousContext = localContext;
                this.state = 227;
                this.literal();
                }
                break;
            case DiagramDSLParser.ID:
                {
                localContext = new IdentifierExprContext(localContext);
                this.context = localContext;
                previousContext = localContext;
                this.state = 228;
                this.qualifiedName();
                }
                break;
            case DiagramDSLParser.T__31:
                {
                localContext = new LogicalNotExprContext(localContext);
                this.context = localContext;
                previousContext = localContext;
                this.state = 229;
                this.match(DiagramDSLParser.T__31);
                this.state = 230;
                this.expr(6);
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 250;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 14, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    this.state = 248;
                    this.errorHandler.sync(this);
                    switch (this.interpreter.adaptivePredict(this.tokenStream, 13, this.context) ) {
                    case 1:
                        {
                        localContext = new MultiplicativeExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 233;
                        if (!(this.precpred(this.context, 5))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 5)");
                        }
                        this.state = 234;
                        (localContext as MultiplicativeExprContext)._op = this.tokenStream.LT(1);
                        _la = this.tokenStream.LA(1);
                        if(!(((((_la - 33)) & ~0x1F) === 0 && ((1 << (_la - 33)) & 7) !== 0))) {
                            (localContext as MultiplicativeExprContext)._op = this.errorHandler.recoverInline(this);
                        }
                        else {
                            this.errorHandler.reportMatch(this);
                            this.consume();
                        }
                        this.state = 235;
                        this.expr(6);
                        }
                        break;
                    case 2:
                        {
                        localContext = new AdditiveExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 236;
                        if (!(this.precpred(this.context, 4))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 4)");
                        }
                        this.state = 237;
                        (localContext as AdditiveExprContext)._op = this.tokenStream.LT(1);
                        _la = this.tokenStream.LA(1);
                        if(!(_la === 36 || _la === 37)) {
                            (localContext as AdditiveExprContext)._op = this.errorHandler.recoverInline(this);
                        }
                        else {
                            this.errorHandler.reportMatch(this);
                            this.consume();
                        }
                        this.state = 238;
                        this.expr(5);
                        }
                        break;
                    case 3:
                        {
                        localContext = new ComparisonExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 239;
                        if (!(this.precpred(this.context, 3))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 3)");
                        }
                        this.state = 240;
                        (localContext as ComparisonExprContext)._op = this.tokenStream.LT(1);
                        _la = this.tokenStream.LA(1);
                        if(!(((((_la - 38)) & ~0x1F) === 0 && ((1 << (_la - 38)) & 63) !== 0))) {
                            (localContext as ComparisonExprContext)._op = this.errorHandler.recoverInline(this);
                        }
                        else {
                            this.errorHandler.reportMatch(this);
                            this.consume();
                        }
                        this.state = 241;
                        this.expr(4);
                        }
                        break;
                    case 4:
                        {
                        localContext = new LogicalAndExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 242;
                        if (!(this.precpred(this.context, 2))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                        }
                        this.state = 243;
                        this.match(DiagramDSLParser.T__43);
                        this.state = 244;
                        this.expr(3);
                        }
                        break;
                    case 5:
                        {
                        localContext = new LogicalOrExprContext(new ExprContext(parentContext, parentState));
                        this.pushNewRecursionContext(localContext, _startState, DiagramDSLParser.RULE_expr);
                        this.state = 245;
                        if (!(this.precpred(this.context, 1))) {
                            throw this.createFailedPredicateException("this.precpred(this.context, 1)");
                        }
                        this.state = 246;
                        this.match(DiagramDSLParser.T__44);
                        this.state = 247;
                        this.expr(2);
                        }
                        break;
                    }
                    }
                }
                this.state = 252;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 14, this.context);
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
        this.enterRule(localContext, 24, DiagramDSLParser.RULE_qualifiedName);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 253;
            this.match(DiagramDSLParser.ID);
            this.state = 258;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 15, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    {
                    {
                    this.state = 254;
                    this.match(DiagramDSLParser.T__45);
                    this.state = 255;
                    this.match(DiagramDSLParser.ID);
                    }
                    }
                }
                this.state = 260;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 15, this.context);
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
        this.enterRule(localContext, 26, DiagramDSLParser.RULE_literal);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 261;
            _la = this.tokenStream.LA(1);
            if(!(_la === 47 || ((((_la - 114)) & ~0x1F) === 0 && ((1 << (_la - 114)) & 23) !== 0))) {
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
        this.enterRule(localContext, 28, DiagramDSLParser.RULE_typeRef);
        let _la: number;
        try {
            this.state = 288;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 19, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 263;
                localContext._baseType = this.match(DiagramDSLParser.ID);
                this.state = 268;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 40) {
                    {
                    this.state = 264;
                    this.match(DiagramDSLParser.T__39);
                    this.state = 265;
                    this.typeArgList();
                    this.state = 266;
                    this.match(DiagramDSLParser.T__41);
                    }
                }

                this.state = 274;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 48) {
                    {
                    {
                    this.state = 270;
                    this.match(DiagramDSLParser.T__47);
                    this.state = 271;
                    this.match(DiagramDSLParser.T__48);
                    }
                    }
                    this.state = 276;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 277;
                localContext._baseType = this.match(DiagramDSLParser.ID);
                this.state = 278;
                this.match(DiagramDSLParser.T__29);
                this.state = 279;
                localContext._INT_LIT = this.match(DiagramDSLParser.INT_LIT);
                localContext._typeSizes.push(localContext._INT_LIT!);
                this.state = 284;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 27) {
                    {
                    {
                    this.state = 280;
                    this.match(DiagramDSLParser.T__26);
                    this.state = 281;
                    localContext._INT_LIT = this.match(DiagramDSLParser.INT_LIT);
                    localContext._typeSizes.push(localContext._INT_LIT!);
                    }
                    }
                    this.state = 286;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                this.state = 287;
                this.match(DiagramDSLParser.T__30);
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
        this.enterRule(localContext, 30, DiagramDSLParser.RULE_typeArgList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 290;
            this.typeRef();
            this.state = 295;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 27) {
                {
                {
                this.state = 291;
                this.match(DiagramDSLParser.T__26);
                this.state = 292;
                this.typeRef();
                }
                }
                this.state = 297;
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
    public stateStatement(): StateStatementContext {
        let localContext = new StateStatementContext(this.context, this.state);
        this.enterRule(localContext, 32, DiagramDSLParser.RULE_stateStatement);
        try {
            this.state = 301;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__49:
            case DiagramDSLParser.T__50:
            case DiagramDSLParser.T__51:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 298;
                this.stateDecl();
                }
                break;
            case DiagramDSLParser.T__55:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 299;
                this.compositeDecl();
                }
                break;
            case DiagramDSLParser.T__56:
            case DiagramDSLParser.T__57:
            case DiagramDSLParser.T__58:
            case DiagramDSLParser.T__59:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 300;
                this.pseudoDecl();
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
    public stateDecl(): StateDeclContext {
        let localContext = new StateDeclContext(this.context, this.state);
        this.enterRule(localContext, 34, DiagramDSLParser.RULE_stateDecl);
        let _la: number;
        try {
            this.state = 322;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__49:
            case DiagramDSLParser.T__50:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 303;
                localContext._modifier = this.tokenStream.LT(1);
                _la = this.tokenStream.LA(1);
                if(!(_la === 50 || _la === 51)) {
                    localContext._modifier = this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 305;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 52) {
                    {
                    this.state = 304;
                    this.match(DiagramDSLParser.T__51);
                    }
                }

                this.state = 307;
                localContext._name = this.match(DiagramDSLParser.ID);
                this.state = 309;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 118) {
                    {
                    this.state = 308;
                    localContext._alias = this.match(DiagramDSLParser.STRING);
                    }
                }

                this.state = 312;
                this.errorHandler.sync(this);
                switch (this.interpreter.adaptivePredict(this.tokenStream, 24, this.context) ) {
                case 1:
                    {
                    this.state = 311;
                    this.stateBlockBody();
                    }
                    break;
                }
                }
                break;
            case DiagramDSLParser.T__51:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 314;
                this.match(DiagramDSLParser.T__51);
                this.state = 315;
                localContext._name = this.match(DiagramDSLParser.ID);
                this.state = 317;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 118) {
                    {
                    this.state = 316;
                    localContext._alias = this.match(DiagramDSLParser.STRING);
                    }
                }

                this.state = 320;
                this.errorHandler.sync(this);
                switch (this.interpreter.adaptivePredict(this.tokenStream, 26, this.context) ) {
                case 1:
                    {
                    this.state = 319;
                    this.stateBlockBody();
                    }
                    break;
                }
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
    public stateBlockBody(): StateBlockBodyContext {
        let localContext = new StateBlockBodyContext(this.context, this.state);
        this.enterRule(localContext, 36, DiagramDSLParser.RULE_stateBlockBody);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 325;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            do {
                {
                {
                this.state = 324;
                this.stateInner();
                }
                }
                this.state = 327;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            } while (((((_la - 25)) & ~0x1F) === 0 && ((1 << (_la - 25)) & 1610612739) !== 0));
            this.state = 329;
            this.match(DiagramDSLParser.T__52);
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
    public stateInner(): StateInnerContext {
        let localContext = new StateInnerContext(this.context, this.state);
        this.enterRule(localContext, 38, DiagramDSLParser.RULE_stateInner);
        let _la: number;
        try {
            this.state = 334;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__24:
            case DiagramDSLParser.T__53:
            case DiagramDSLParser.T__54:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 331;
                localContext._phase = this.tokenStream.LT(1);
                _la = this.tokenStream.LA(1);
                if(!(((((_la - 25)) & ~0x1F) === 0 && ((1 << (_la - 25)) & 1610612737) !== 0))) {
                    localContext._phase = this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 332;
                localContext._action = this.match(DiagramDSLParser.STRING);
                }
                break;
            case DiagramDSLParser.T__25:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 333;
                this.noteStatement();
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
    public compositeDecl(): CompositeDeclContext {
        let localContext = new CompositeDeclContext(this.context, this.state);
        this.enterRule(localContext, 40, DiagramDSLParser.RULE_compositeDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 336;
            this.match(DiagramDSLParser.T__55);
            this.state = 337;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 339;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 338;
                localContext._alias = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 344;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 26 || ((((_la - 50)) & ~0x1F) === 0 && ((1 << (_la - 50)) & 1991) !== 0) || _la === 117) {
                {
                {
                this.state = 341;
                this.stateInnerStatement();
                }
                }
                this.state = 346;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 347;
            this.match(DiagramDSLParser.T__52);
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
        this.enterRule(localContext, 42, DiagramDSLParser.RULE_stateInnerStatement);
        try {
            this.state = 352;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__49:
            case DiagramDSLParser.T__50:
            case DiagramDSLParser.T__51:
            case DiagramDSLParser.T__55:
            case DiagramDSLParser.T__56:
            case DiagramDSLParser.T__57:
            case DiagramDSLParser.T__58:
            case DiagramDSLParser.T__59:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 349;
                this.stateStatement();
                }
                break;
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 350;
                this.commonTransition();
                }
                break;
            case DiagramDSLParser.T__25:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 351;
                this.noteStatement();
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
    public pseudoDecl(): PseudoDeclContext {
        let localContext = new PseudoDeclContext(this.context, this.state);
        this.enterRule(localContext, 44, DiagramDSLParser.RULE_pseudoDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 354;
            localContext._kind = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 57)) & ~0x1F) === 0 && ((1 << (_la - 57)) & 15) !== 0))) {
                localContext._kind = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 355;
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
    public flowchartStatement(): FlowchartStatementContext {
        let localContext = new FlowchartStatementContext(this.context, this.state);
        this.enterRule(localContext, 46, DiagramDSLParser.RULE_flowchartStatement);
        try {
            this.state = 360;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__60:
            case DiagramDSLParser.T__61:
            case DiagramDSLParser.T__62:
            case DiagramDSLParser.T__63:
            case DiagramDSLParser.T__64:
            case DiagramDSLParser.T__65:
            case DiagramDSLParser.T__66:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 357;
                this.nodeDecl();
                }
                break;
            case DiagramDSLParser.T__71:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 358;
                this.groupDecl();
                }
                break;
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 359;
                this.flowEdge();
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
        this.enterRule(localContext, 48, DiagramDSLParser.RULE_nodeDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 362;
            localContext._kind = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 61)) & ~0x1F) === 0 && ((1 << (_la - 61)) & 127) !== 0))) {
                localContext._kind = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 363;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 365;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 364;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 368;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 68) {
                {
                this.state = 367;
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
    public styleAnnotation(): StyleAnnotationContext {
        let localContext = new StyleAnnotationContext(this.context, this.state);
        this.enterRule(localContext, 50, DiagramDSLParser.RULE_styleAnnotation);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 370;
            this.match(DiagramDSLParser.T__67);
            this.state = 371;
            this.styleProp();
            this.state = 376;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 27) {
                {
                {
                this.state = 372;
                this.match(DiagramDSLParser.T__26);
                this.state = 373;
                this.styleProp();
                }
                }
                this.state = 378;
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
    public styleProp(): StylePropContext {
        let localContext = new StylePropContext(this.context, this.state);
        this.enterRule(localContext, 52, DiagramDSLParser.RULE_styleProp);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 379;
            localContext._prop = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 69)) & ~0x1F) === 0 && ((1 << (_la - 69)) & 7) !== 0))) {
                localContext._prop = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 380;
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
    public groupDecl(): GroupDeclContext {
        let localContext = new GroupDeclContext(this.context, this.state);
        this.enterRule(localContext, 54, DiagramDSLParser.RULE_groupDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 382;
            this.match(DiagramDSLParser.T__71);
            this.state = 383;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 385;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 384;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 390;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 20 || ((((_la - 61)) & ~0x1F) === 0 && ((1 << (_la - 61)) & 2175) !== 0) || _la === 117) {
                {
                {
                this.state = 387;
                this.flowInnerStatement();
                }
                }
                this.state = 392;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 393;
            this.match(DiagramDSLParser.T__52);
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
    public flowInnerStatement(): FlowInnerStatementContext {
        let localContext = new FlowInnerStatementContext(this.context, this.state);
        this.enterRule(localContext, 56, DiagramDSLParser.RULE_flowInnerStatement);
        try {
            this.state = 398;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 39, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 395;
                this.flowchartStatement();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 396;
                this.databaseDecl();
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 397;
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
    public flowEdge(): FlowEdgeContext {
        let localContext = new FlowEdgeContext(this.context, this.state);
        this.enterRule(localContext, 58, DiagramDSLParser.RULE_flowEdge);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 400;
            localContext._from_ = this.match(DiagramDSLParser.ID);
            this.state = 401;
            this.match(DiagramDSLParser.T__72);
            this.state = 402;
            localContext._branch = this.match(DiagramDSLParser.ID);
            this.state = 403;
            this.match(DiagramDSLParser.T__73);
            this.state = 404;
            localContext._to = this.match(DiagramDSLParser.ID);
            this.state = 407;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 24) {
                {
                this.state = 405;
                this.match(DiagramDSLParser.T__23);
                this.state = 406;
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
    public classStatement(): ClassStatementContext {
        let localContext = new ClassStatementContext(this.context, this.state);
        this.enterRule(localContext, 60, DiagramDSLParser.RULE_classStatement);
        try {
            this.state = 414;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__74:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 409;
                this.packageDecl();
                }
                break;
            case DiagramDSLParser.T__75:
            case DiagramDSLParser.T__76:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 410;
                this.classDecl();
                }
                break;
            case DiagramDSLParser.T__79:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 411;
                this.interfaceDecl();
                }
                break;
            case DiagramDSLParser.T__80:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 412;
                this.enumDecl();
                }
                break;
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 413;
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
        this.enterRule(localContext, 62, DiagramDSLParser.RULE_packageDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 416;
            this.match(DiagramDSLParser.T__74);
            this.state = 417;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 421;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (((((_la - 75)) & ~0x1F) === 0 && ((1 << (_la - 75)) & 103) !== 0) || _la === 117) {
                {
                {
                this.state = 418;
                this.classStatement();
                }
                }
                this.state = 423;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 424;
            this.match(DiagramDSLParser.T__52);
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
        this.enterRule(localContext, 64, DiagramDSLParser.RULE_classDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 427;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 76) {
                {
                this.state = 426;
                localContext._isAbstract = this.match(DiagramDSLParser.T__75);
                }
            }

            this.state = 429;
            this.match(DiagramDSLParser.T__76);
            this.state = 430;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 432;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 40) {
                {
                this.state = 431;
                this.typeParams();
                }
            }

            this.state = 436;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 78) {
                {
                this.state = 434;
                this.match(DiagramDSLParser.T__77);
                this.state = 435;
                localContext._parent = this.match(DiagramDSLParser.ID);
                }
            }

            this.state = 440;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 79) {
                {
                this.state = 438;
                this.match(DiagramDSLParser.T__78);
                this.state = 439;
                this.ifaceList();
                }
            }

            this.state = 445;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 32771) !== 0) || ((((_la - 75)) & ~0x1F) === 0 && ((1 << (_la - 75)) & 16131) !== 0) || _la === 117) {
                {
                {
                this.state = 442;
                this.classMember();
                }
                }
                this.state = 447;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 448;
            this.match(DiagramDSLParser.T__52);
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
        this.enterRule(localContext, 66, DiagramDSLParser.RULE_interfaceDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 450;
            this.match(DiagramDSLParser.T__79);
            this.state = 451;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 453;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 40) {
                {
                this.state = 452;
                this.typeParams();
                }
            }

            this.state = 457;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 78) {
                {
                this.state = 455;
                this.match(DiagramDSLParser.T__77);
                this.state = 456;
                this.ifaceList();
                }
            }

            this.state = 462;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 32771) !== 0) || ((((_la - 75)) & ~0x1F) === 0 && ((1 << (_la - 75)) & 16131) !== 0) || _la === 117) {
                {
                {
                this.state = 459;
                this.classMember();
                }
                }
                this.state = 464;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 465;
            this.match(DiagramDSLParser.T__52);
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
        this.enterRule(localContext, 68, DiagramDSLParser.RULE_enumDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 467;
            this.match(DiagramDSLParser.T__80);
            this.state = 468;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 469;
            this.match(DiagramDSLParser.T__23);
            this.state = 470;
            this.enumValue();
            this.state = 475;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 27) {
                {
                {
                this.state = 471;
                this.match(DiagramDSLParser.T__26);
                this.state = 472;
                this.enumValue();
                }
                }
                this.state = 477;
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
    public enumValue(): EnumValueContext {
        let localContext = new EnumValueContext(this.context, this.state);
        this.enterRule(localContext, 70, DiagramDSLParser.RULE_enumValue);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 478;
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
        this.enterRule(localContext, 72, DiagramDSLParser.RULE_typeParams);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 480;
            this.match(DiagramDSLParser.T__39);
            this.state = 481;
            this.match(DiagramDSLParser.ID);
            this.state = 486;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 27) {
                {
                {
                this.state = 482;
                this.match(DiagramDSLParser.T__26);
                this.state = 483;
                this.match(DiagramDSLParser.ID);
                }
                }
                this.state = 488;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 489;
            this.match(DiagramDSLParser.T__41);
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
        this.enterRule(localContext, 74, DiagramDSLParser.RULE_ifaceList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 491;
            this.match(DiagramDSLParser.ID);
            this.state = 496;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 27) {
                {
                {
                this.state = 492;
                this.match(DiagramDSLParser.T__26);
                this.state = 493;
                this.match(DiagramDSLParser.ID);
                }
                }
                this.state = 498;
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
        this.enterRule(localContext, 76, DiagramDSLParser.RULE_classMember);
        let _la: number;
        try {
            this.state = 534;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 61, this.context) ) {
            case 1:
                localContext = new MethodDeclContext(localContext);
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 500;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 36 || _la === 37 || ((((_la - 75)) & ~0x1F) === 0 && ((1 << (_la - 75)) & 7937) !== 0)) {
                    {
                    this.state = 499;
                    this.visibility();
                    }
                }

                this.state = 505;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 51 || _la === 76 || _la === 88) {
                    {
                    {
                    this.state = 502;
                    this.memberModifier();
                    }
                    }
                    this.state = 507;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                this.state = 508;
                (localContext as MethodDeclContext)._name = this.match(DiagramDSLParser.ID);
                this.state = 509;
                this.match(DiagramDSLParser.T__29);
                this.state = 511;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 117) {
                    {
                    this.state = 510;
                    this.paramList();
                    }
                }

                this.state = 513;
                this.match(DiagramDSLParser.T__30);
                this.state = 516;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 24) {
                    {
                    this.state = 514;
                    this.match(DiagramDSLParser.T__23);
                    this.state = 515;
                    (localContext as MethodDeclContext)._returnType = this.typeRef();
                    }
                }

                }
                break;
            case 2:
                localContext = new FieldDeclContext(localContext);
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 519;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 36 || _la === 37 || ((((_la - 75)) & ~0x1F) === 0 && ((1 << (_la - 75)) & 7937) !== 0)) {
                    {
                    this.state = 518;
                    this.visibility();
                    }
                }

                this.state = 524;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 51 || _la === 76 || _la === 88) {
                    {
                    {
                    this.state = 521;
                    this.memberModifier();
                    }
                    }
                    this.state = 526;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                this.state = 527;
                (localContext as FieldDeclContext)._name = this.match(DiagramDSLParser.ID);
                this.state = 528;
                this.match(DiagramDSLParser.T__23);
                this.state = 529;
                (localContext as FieldDeclContext)._fieldType = this.typeRef();
                this.state = 532;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 82) {
                    {
                    this.state = 530;
                    this.match(DiagramDSLParser.T__81);
                    this.state = 531;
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
        this.enterRule(localContext, 78, DiagramDSLParser.RULE_visibility);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 536;
            _la = this.tokenStream.LA(1);
            if(!(_la === 36 || _la === 37 || ((((_la - 75)) & ~0x1F) === 0 && ((1 << (_la - 75)) & 7937) !== 0))) {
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
        this.enterRule(localContext, 80, DiagramDSLParser.RULE_memberModifier);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 538;
            _la = this.tokenStream.LA(1);
            if(!(_la === 51 || _la === 76 || _la === 88)) {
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
        this.enterRule(localContext, 82, DiagramDSLParser.RULE_paramList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 540;
            this.param();
            this.state = 545;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 27) {
                {
                {
                this.state = 541;
                this.match(DiagramDSLParser.T__26);
                this.state = 542;
                this.param();
                }
                }
                this.state = 547;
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
        this.enterRule(localContext, 84, DiagramDSLParser.RULE_param);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 548;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 549;
            this.match(DiagramDSLParser.T__23);
            this.state = 550;
            localContext._paramType = this.typeRef();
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
        this.enterRule(localContext, 86, DiagramDSLParser.RULE_classRelation);
        let _la: number;
        try {
            this.state = 572;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 67, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 552;
                localContext._left = this.match(DiagramDSLParser.ID);
                this.state = 554;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 118) {
                    {
                    this.state = 553;
                    localContext._leftMult = this.match(DiagramDSLParser.STRING);
                    }
                }

                this.state = 556;
                localContext._relOp = this.tokenStream.LT(1);
                _la = this.tokenStream.LA(1);
                if(!(((((_la - 89)) & ~0x1F) === 0 && ((1 << (_la - 89)) & 7) !== 0))) {
                    localContext._relOp = this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 558;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 118) {
                    {
                    this.state = 557;
                    localContext._rightMult = this.match(DiagramDSLParser.STRING);
                    }
                }

                this.state = 560;
                localContext._right = this.match(DiagramDSLParser.ID);
                this.state = 563;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 24) {
                    {
                    this.state = 561;
                    this.match(DiagramDSLParser.T__23);
                    this.state = 562;
                    localContext._label = this.match(DiagramDSLParser.STRING);
                    }
                }

                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 565;
                localContext._left = this.match(DiagramDSLParser.ID);
                this.state = 566;
                localContext._relOp = this.tokenStream.LT(1);
                _la = this.tokenStream.LA(1);
                if(!(((((_la - 78)) & ~0x1F) === 0 && ((1 << (_la - 78)) & 16387) !== 0))) {
                    localContext._relOp = this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 567;
                localContext._right = this.match(DiagramDSLParser.ID);
                this.state = 570;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                if (_la === 24) {
                    {
                    this.state = 568;
                    this.match(DiagramDSLParser.T__23);
                    this.state = 569;
                    localContext._label = this.match(DiagramDSLParser.STRING);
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
    public erStatement(): ErStatementContext {
        let localContext = new ErStatementContext(this.context, this.state);
        this.enterRule(localContext, 88, DiagramDSLParser.RULE_erStatement);
        try {
            this.state = 576;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__92:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 574;
                this.entityDecl();
                }
                break;
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 575;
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
        this.enterRule(localContext, 90, DiagramDSLParser.RULE_entityDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 578;
            this.match(DiagramDSLParser.T__92);
            this.state = 579;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 581;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 580;
                localContext._alias = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 586;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 117) {
                {
                {
                this.state = 583;
                this.erAttribute();
                }
                }
                this.state = 588;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 589;
            this.match(DiagramDSLParser.T__52);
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
        this.enterRule(localContext, 92, DiagramDSLParser.RULE_erAttribute);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 591;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 592;
            this.match(DiagramDSLParser.T__23);
            this.state = 593;
            localContext._attrType = this.typeRef();
            this.state = 597;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 19 || ((((_la - 94)) & ~0x1F) === 0 && ((1 << (_la - 94)) & 31) !== 0)) {
                {
                {
                this.state = 594;
                this.erConstraint();
                }
                }
                this.state = 599;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 601;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 600;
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
    public erConstraint(): ErConstraintContext {
        let localContext = new ErConstraintContext(this.context, this.state);
        this.enterRule(localContext, 94, DiagramDSLParser.RULE_erConstraint);
        try {
            this.state = 613;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__93:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 603;
                this.match(DiagramDSLParser.T__93);
                }
                break;
            case DiagramDSLParser.T__94:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 604;
                this.match(DiagramDSLParser.T__94);
                }
                break;
            case DiagramDSLParser.T__95:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 605;
                this.match(DiagramDSLParser.T__95);
                }
                break;
            case DiagramDSLParser.T__96:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 606;
                this.match(DiagramDSLParser.T__96);
                }
                break;
            case DiagramDSLParser.T__97:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 607;
                this.match(DiagramDSLParser.T__97);
                this.state = 608;
                localContext._targetEntity = this.match(DiagramDSLParser.ID);
                this.state = 609;
                this.match(DiagramDSLParser.T__45);
                this.state = 610;
                localContext._targetAttr = this.match(DiagramDSLParser.ID);
                }
                break;
            case DiagramDSLParser.T__18:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 611;
                this.match(DiagramDSLParser.T__18);
                this.state = 612;
                localContext._defaultVal = this.literal();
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
        this.enterRule(localContext, 96, DiagramDSLParser.RULE_erRelation);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 615;
            localContext._left = this.match(DiagramDSLParser.ID);
            this.state = 616;
            localContext._cardinality = this.erCardinality();
            this.state = 617;
            localContext._right = this.match(DiagramDSLParser.ID);
            this.state = 620;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 24) {
                {
                this.state = 618;
                this.match(DiagramDSLParser.T__23);
                this.state = 619;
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
        this.enterRule(localContext, 98, DiagramDSLParser.RULE_erCardinality);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 622;
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 99)) & ~0x1F) === 0 && ((1 << (_la - 99)) & 15) !== 0))) {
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
        this.enterRule(localContext, 100, DiagramDSLParser.RULE_sequenceStatement);
        try {
            this.state = 630;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__102:
            case DiagramDSLParser.T__103:
            case DiagramDSLParser.T__104:
            case DiagramDSLParser.T__105:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 624;
                this.participantDecl();
                }
                break;
            case DiagramDSLParser.T__106:
            case DiagramDSLParser.T__107:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 625;
                this.activationStmt();
                }
                break;
            case DiagramDSLParser.T__108:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 626;
                this.loopBlock();
                }
                break;
            case DiagramDSLParser.T__109:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 627;
                this.optBlock();
                }
                break;
            case DiagramDSLParser.T__110:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 628;
                this.altBlock();
                }
                break;
            case DiagramDSLParser.T__112:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 629;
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
        this.enterRule(localContext, 102, DiagramDSLParser.RULE_participantDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 632;
            localContext._role = this.participantRole();
            this.state = 633;
            localContext._name = this.match(DiagramDSLParser.ID);
            this.state = 635;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 634;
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
        this.enterRule(localContext, 104, DiagramDSLParser.RULE_participantRole);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 637;
            _la = this.tokenStream.LA(1);
            if(!(((((_la - 103)) & ~0x1F) === 0 && ((1 << (_la - 103)) & 15) !== 0))) {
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
        this.enterRule(localContext, 106, DiagramDSLParser.RULE_activationStmt);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 639;
            localContext._action = this.tokenStream.LT(1);
            _la = this.tokenStream.LA(1);
            if(!(_la === 107 || _la === 108)) {
                localContext._action = this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 640;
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
        this.enterRule(localContext, 108, DiagramDSLParser.RULE_loopBlock);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 642;
            this.match(DiagramDSLParser.T__108);
            this.state = 643;
            localContext._condition = this.match(DiagramDSLParser.STRING);
            this.state = 647;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 26 || ((((_la - 107)) & ~0x1F) === 0 && ((1 << (_la - 107)) & 1119) !== 0)) {
                {
                {
                this.state = 644;
                this.sequenceInnerStatement();
                }
                }
                this.state = 649;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 650;
            this.match(DiagramDSLParser.T__52);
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
        this.enterRule(localContext, 110, DiagramDSLParser.RULE_optBlock);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 652;
            this.match(DiagramDSLParser.T__109);
            this.state = 653;
            localContext._condition = this.match(DiagramDSLParser.STRING);
            this.state = 657;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 26 || ((((_la - 107)) & ~0x1F) === 0 && ((1 << (_la - 107)) & 1119) !== 0)) {
                {
                {
                this.state = 654;
                this.sequenceInnerStatement();
                }
                }
                this.state = 659;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 660;
            this.match(DiagramDSLParser.T__52);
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
        this.enterRule(localContext, 112, DiagramDSLParser.RULE_altBlock);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 662;
            this.match(DiagramDSLParser.T__110);
            this.state = 663;
            localContext._condition = this.match(DiagramDSLParser.STRING);
            this.state = 667;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 26 || ((((_la - 107)) & ~0x1F) === 0 && ((1 << (_la - 107)) & 1119) !== 0)) {
                {
                {
                this.state = 664;
                this.sequenceInnerStatement();
                }
                }
                this.state = 669;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 673;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 112) {
                {
                {
                this.state = 670;
                this.elseBranch();
                }
                }
                this.state = 675;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 676;
            this.match(DiagramDSLParser.T__52);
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
        this.enterRule(localContext, 114, DiagramDSLParser.RULE_elseBranch);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 678;
            this.match(DiagramDSLParser.T__111);
            this.state = 680;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 679;
                localContext._condition = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 685;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 26 || ((((_la - 107)) & ~0x1F) === 0 && ((1 << (_la - 107)) & 1119) !== 0)) {
                {
                {
                this.state = 682;
                this.sequenceInnerStatement();
                }
                }
                this.state = 687;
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
    public parBlock(): ParBlockContext {
        let localContext = new ParBlockContext(this.context, this.state);
        this.enterRule(localContext, 116, DiagramDSLParser.RULE_parBlock);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 688;
            this.match(DiagramDSLParser.T__112);
            this.state = 689;
            localContext._label = this.match(DiagramDSLParser.STRING);
            this.state = 693;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 26 || ((((_la - 107)) & ~0x1F) === 0 && ((1 << (_la - 107)) & 1119) !== 0)) {
                {
                {
                this.state = 690;
                this.sequenceInnerStatement();
                }
                }
                this.state = 695;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 699;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 44) {
                {
                {
                this.state = 696;
                this.andBranch();
                }
                }
                this.state = 701;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 702;
            this.match(DiagramDSLParser.T__52);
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
    public andBranch(): AndBranchContext {
        let localContext = new AndBranchContext(this.context, this.state);
        this.enterRule(localContext, 118, DiagramDSLParser.RULE_andBranch);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 704;
            this.match(DiagramDSLParser.T__43);
            this.state = 706;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 118) {
                {
                this.state = 705;
                localContext._label = this.match(DiagramDSLParser.STRING);
                }
            }

            this.state = 711;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 26 || ((((_la - 107)) & ~0x1F) === 0 && ((1 << (_la - 107)) & 1119) !== 0)) {
                {
                {
                this.state = 708;
                this.sequenceInnerStatement();
                }
                }
                this.state = 713;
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
        this.enterRule(localContext, 120, DiagramDSLParser.RULE_sequenceInnerStatement);
        try {
            this.state = 721;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 714;
                this.commonTransition();
                }
                break;
            case DiagramDSLParser.T__106:
            case DiagramDSLParser.T__107:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 715;
                this.activationStmt();
                }
                break;
            case DiagramDSLParser.T__25:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 716;
                this.noteStatement();
                }
                break;
            case DiagramDSLParser.T__108:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 717;
                this.loopBlock();
                }
                break;
            case DiagramDSLParser.T__109:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 718;
                this.optBlock();
                }
                break;
            case DiagramDSLParser.T__110:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 719;
                this.altBlock();
                }
                break;
            case DiagramDSLParser.T__112:
                this.enterOuterAlt(localContext, 7);
                {
                this.state = 720;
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

    public override sempred(localContext: antlr.ParserRuleContext | null, ruleIndex: number, predIndex: number): boolean {
        switch (ruleIndex) {
        case 11:
            return this.expr_sempred(localContext as ExprContext, predIndex);
        }
        return true;
    }
    private expr_sempred(localContext: ExprContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 0:
            return this.precpred(this.context, 5);
        case 1:
            return this.precpred(this.context, 4);
        case 2:
            return this.precpred(this.context, 3);
        case 3:
            return this.precpred(this.context, 2);
        case 4:
            return this.precpred(this.context, 1);
        }
        return true;
    }

    public static readonly _serializedATN: number[] = [
        4,1,121,724,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,2,6,
        7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,13,7,
        13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,7,17,2,18,7,18,2,19,7,19,2,
        20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,24,2,25,7,25,2,26,7,
        26,2,27,7,27,2,28,7,28,2,29,7,29,2,30,7,30,2,31,7,31,2,32,7,32,2,
        33,7,33,2,34,7,34,2,35,7,35,2,36,7,36,2,37,7,37,2,38,7,38,2,39,7,
        39,2,40,7,40,2,41,7,41,2,42,7,42,2,43,7,43,2,44,7,44,2,45,7,45,2,
        46,7,46,2,47,7,47,2,48,7,48,2,49,7,49,2,50,7,50,2,51,7,51,2,52,7,
        52,2,53,7,53,2,54,7,54,2,55,7,55,2,56,7,56,2,57,7,57,2,58,7,58,2,
        59,7,59,2,60,7,60,1,0,1,0,5,0,125,8,0,10,0,12,0,128,9,0,1,0,1,0,
        1,1,1,1,1,1,5,1,135,8,1,10,1,12,1,138,9,1,1,2,1,2,1,3,1,3,1,3,1,
        3,3,3,146,8,3,1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,
        4,1,4,1,4,1,4,1,4,1,4,3,4,166,8,4,1,5,1,5,1,6,1,6,1,6,1,6,1,6,1,
        6,1,6,1,6,3,6,178,8,6,1,7,1,7,1,7,3,7,183,8,7,1,7,3,7,186,8,7,1,
        8,1,8,1,8,1,8,1,8,3,8,193,8,8,1,8,1,8,3,8,197,8,8,1,8,1,8,3,8,201,
        8,8,1,9,1,9,1,9,1,9,1,9,5,9,208,8,9,10,9,12,9,211,9,9,1,9,1,9,1,
        9,1,10,1,10,1,10,1,10,1,10,3,10,221,8,10,1,11,1,11,1,11,1,11,1,11,
        1,11,1,11,1,11,1,11,3,11,232,8,11,1,11,1,11,1,11,1,11,1,11,1,11,
        1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,5,11,249,8,11,10,11,
        12,11,252,9,11,1,12,1,12,1,12,5,12,257,8,12,10,12,12,12,260,9,12,
        1,13,1,13,1,14,1,14,1,14,1,14,1,14,3,14,269,8,14,1,14,1,14,5,14,
        273,8,14,10,14,12,14,276,9,14,1,14,1,14,1,14,1,14,1,14,5,14,283,
        8,14,10,14,12,14,286,9,14,1,14,3,14,289,8,14,1,15,1,15,1,15,5,15,
        294,8,15,10,15,12,15,297,9,15,1,16,1,16,1,16,3,16,302,8,16,1,17,
        1,17,3,17,306,8,17,1,17,1,17,3,17,310,8,17,1,17,3,17,313,8,17,1,
        17,1,17,1,17,3,17,318,8,17,1,17,3,17,321,8,17,3,17,323,8,17,1,18,
        4,18,326,8,18,11,18,12,18,327,1,18,1,18,1,19,1,19,1,19,3,19,335,
        8,19,1,20,1,20,1,20,3,20,340,8,20,1,20,5,20,343,8,20,10,20,12,20,
        346,9,20,1,20,1,20,1,21,1,21,1,21,3,21,353,8,21,1,22,1,22,1,22,1,
        23,1,23,1,23,3,23,361,8,23,1,24,1,24,1,24,3,24,366,8,24,1,24,3,24,
        369,8,24,1,25,1,25,1,25,1,25,5,25,375,8,25,10,25,12,25,378,9,25,
        1,26,1,26,1,26,1,27,1,27,1,27,3,27,386,8,27,1,27,5,27,389,8,27,10,
        27,12,27,392,9,27,1,27,1,27,1,28,1,28,1,28,3,28,399,8,28,1,29,1,
        29,1,29,1,29,1,29,1,29,1,29,3,29,408,8,29,1,30,1,30,1,30,1,30,1,
        30,3,30,415,8,30,1,31,1,31,1,31,5,31,420,8,31,10,31,12,31,423,9,
        31,1,31,1,31,1,32,3,32,428,8,32,1,32,1,32,1,32,3,32,433,8,32,1,32,
        1,32,3,32,437,8,32,1,32,1,32,3,32,441,8,32,1,32,5,32,444,8,32,10,
        32,12,32,447,9,32,1,32,1,32,1,33,1,33,1,33,3,33,454,8,33,1,33,1,
        33,3,33,458,8,33,1,33,5,33,461,8,33,10,33,12,33,464,9,33,1,33,1,
        33,1,34,1,34,1,34,1,34,1,34,1,34,5,34,474,8,34,10,34,12,34,477,9,
        34,1,35,1,35,1,36,1,36,1,36,1,36,5,36,485,8,36,10,36,12,36,488,9,
        36,1,36,1,36,1,37,1,37,1,37,5,37,495,8,37,10,37,12,37,498,9,37,1,
        38,3,38,501,8,38,1,38,5,38,504,8,38,10,38,12,38,507,9,38,1,38,1,
        38,1,38,3,38,512,8,38,1,38,1,38,1,38,3,38,517,8,38,1,38,3,38,520,
        8,38,1,38,5,38,523,8,38,10,38,12,38,526,9,38,1,38,1,38,1,38,1,38,
        1,38,3,38,533,8,38,3,38,535,8,38,1,39,1,39,1,40,1,40,1,41,1,41,1,
        41,5,41,544,8,41,10,41,12,41,547,9,41,1,42,1,42,1,42,1,42,1,43,1,
        43,3,43,555,8,43,1,43,1,43,3,43,559,8,43,1,43,1,43,1,43,3,43,564,
        8,43,1,43,1,43,1,43,1,43,1,43,3,43,571,8,43,3,43,573,8,43,1,44,1,
        44,3,44,577,8,44,1,45,1,45,1,45,3,45,582,8,45,1,45,5,45,585,8,45,
        10,45,12,45,588,9,45,1,45,1,45,1,46,1,46,1,46,1,46,5,46,596,8,46,
        10,46,12,46,599,9,46,1,46,3,46,602,8,46,1,47,1,47,1,47,1,47,1,47,
        1,47,1,47,1,47,1,47,1,47,3,47,614,8,47,1,48,1,48,1,48,1,48,1,48,
        3,48,621,8,48,1,49,1,49,1,50,1,50,1,50,1,50,1,50,1,50,3,50,631,8,
        50,1,51,1,51,1,51,3,51,636,8,51,1,52,1,52,1,53,1,53,1,53,1,54,1,
        54,1,54,5,54,646,8,54,10,54,12,54,649,9,54,1,54,1,54,1,55,1,55,1,
        55,5,55,656,8,55,10,55,12,55,659,9,55,1,55,1,55,1,56,1,56,1,56,5,
        56,666,8,56,10,56,12,56,669,9,56,1,56,5,56,672,8,56,10,56,12,56,
        675,9,56,1,56,1,56,1,57,1,57,3,57,681,8,57,1,57,5,57,684,8,57,10,
        57,12,57,687,9,57,1,58,1,58,1,58,5,58,692,8,58,10,58,12,58,695,9,
        58,1,58,5,58,698,8,58,10,58,12,58,701,9,58,1,58,1,58,1,59,1,59,3,
        59,707,8,59,1,59,5,59,710,8,59,10,59,12,59,713,9,59,1,60,1,60,1,
        60,1,60,1,60,1,60,1,60,3,60,722,8,60,1,60,0,1,22,61,0,2,4,6,8,10,
        12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,
        56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,
        100,102,104,106,108,110,112,114,116,118,120,0,19,1,0,1,5,2,0,19,
        19,117,117,1,0,21,22,1,0,33,35,1,0,36,37,1,0,38,43,3,0,47,47,114,
        116,118,118,1,0,50,51,2,0,25,25,54,55,1,0,57,60,1,0,61,67,1,0,69,
        71,3,0,36,37,75,75,83,87,3,0,51,51,76,76,88,88,1,0,89,91,2,0,78,
        79,92,92,1,0,99,102,1,0,103,106,1,0,107,108,791,0,122,1,0,0,0,2,
        131,1,0,0,0,4,139,1,0,0,0,6,145,1,0,0,0,8,165,1,0,0,0,10,167,1,0,
        0,0,12,177,1,0,0,0,14,179,1,0,0,0,16,187,1,0,0,0,18,202,1,0,0,0,
        20,220,1,0,0,0,22,231,1,0,0,0,24,253,1,0,0,0,26,261,1,0,0,0,28,288,
        1,0,0,0,30,290,1,0,0,0,32,301,1,0,0,0,34,322,1,0,0,0,36,325,1,0,
        0,0,38,334,1,0,0,0,40,336,1,0,0,0,42,352,1,0,0,0,44,354,1,0,0,0,
        46,360,1,0,0,0,48,362,1,0,0,0,50,370,1,0,0,0,52,379,1,0,0,0,54,382,
        1,0,0,0,56,398,1,0,0,0,58,400,1,0,0,0,60,414,1,0,0,0,62,416,1,0,
        0,0,64,427,1,0,0,0,66,450,1,0,0,0,68,467,1,0,0,0,70,478,1,0,0,0,
        72,480,1,0,0,0,74,491,1,0,0,0,76,534,1,0,0,0,78,536,1,0,0,0,80,538,
        1,0,0,0,82,540,1,0,0,0,84,548,1,0,0,0,86,572,1,0,0,0,88,576,1,0,
        0,0,90,578,1,0,0,0,92,591,1,0,0,0,94,613,1,0,0,0,96,615,1,0,0,0,
        98,622,1,0,0,0,100,630,1,0,0,0,102,632,1,0,0,0,104,637,1,0,0,0,106,
        639,1,0,0,0,108,642,1,0,0,0,110,652,1,0,0,0,112,662,1,0,0,0,114,
        678,1,0,0,0,116,688,1,0,0,0,118,704,1,0,0,0,120,721,1,0,0,0,122,
        126,3,2,1,0,123,125,3,12,6,0,124,123,1,0,0,0,125,128,1,0,0,0,126,
        124,1,0,0,0,126,127,1,0,0,0,127,129,1,0,0,0,128,126,1,0,0,0,129,
        130,5,0,0,1,130,1,1,0,0,0,131,132,3,4,2,0,132,136,5,118,0,0,133,
        135,3,6,3,0,134,133,1,0,0,0,135,138,1,0,0,0,136,134,1,0,0,0,136,
        137,1,0,0,0,137,3,1,0,0,0,138,136,1,0,0,0,139,140,7,0,0,0,140,5,
        1,0,0,0,141,146,3,8,4,0,142,143,5,6,0,0,143,146,3,10,5,0,144,146,
        5,7,0,0,145,141,1,0,0,0,145,142,1,0,0,0,145,144,1,0,0,0,146,7,1,
        0,0,0,147,148,5,8,0,0,148,149,5,9,0,0,149,166,5,10,0,0,150,151,5,
        11,0,0,151,152,5,9,0,0,152,166,5,12,0,0,153,154,5,10,0,0,154,155,
        5,9,0,0,155,166,5,8,0,0,156,157,5,12,0,0,157,158,5,9,0,0,158,166,
        5,11,0,0,159,166,5,13,0,0,160,166,5,14,0,0,161,166,5,15,0,0,162,
        166,5,16,0,0,163,166,5,17,0,0,164,166,5,18,0,0,165,147,1,0,0,0,165,
        150,1,0,0,0,165,153,1,0,0,0,165,156,1,0,0,0,165,159,1,0,0,0,165,
        160,1,0,0,0,165,161,1,0,0,0,165,162,1,0,0,0,165,163,1,0,0,0,165,
        164,1,0,0,0,166,9,1,0,0,0,167,168,7,1,0,0,168,11,1,0,0,0,169,178,
        3,32,16,0,170,178,3,46,23,0,171,178,3,14,7,0,172,178,3,60,30,0,173,
        178,3,88,44,0,174,178,3,100,50,0,175,178,3,16,8,0,176,178,3,18,9,
        0,177,169,1,0,0,0,177,170,1,0,0,0,177,171,1,0,0,0,177,172,1,0,0,
        0,177,173,1,0,0,0,177,174,1,0,0,0,177,175,1,0,0,0,177,176,1,0,0,
        0,178,13,1,0,0,0,179,180,5,20,0,0,180,182,5,117,0,0,181,183,5,118,
        0,0,182,181,1,0,0,0,182,183,1,0,0,0,183,185,1,0,0,0,184,186,3,50,
        25,0,185,184,1,0,0,0,185,186,1,0,0,0,186,15,1,0,0,0,187,188,5,117,
        0,0,188,189,7,2,0,0,189,192,5,117,0,0,190,191,5,23,0,0,191,193,3,
        22,11,0,192,190,1,0,0,0,192,193,1,0,0,0,193,196,1,0,0,0,194,195,
        5,24,0,0,195,197,5,118,0,0,196,194,1,0,0,0,196,197,1,0,0,0,197,200,
        1,0,0,0,198,199,5,25,0,0,199,201,5,118,0,0,200,198,1,0,0,0,200,201,
        1,0,0,0,201,17,1,0,0,0,202,203,5,26,0,0,203,204,3,20,10,0,204,209,
        5,117,0,0,205,206,5,27,0,0,206,208,5,117,0,0,207,205,1,0,0,0,208,
        211,1,0,0,0,209,207,1,0,0,0,209,210,1,0,0,0,210,212,1,0,0,0,211,
        209,1,0,0,0,212,213,5,24,0,0,213,214,5,118,0,0,214,19,1,0,0,0,215,
        216,5,11,0,0,216,221,5,28,0,0,217,218,5,12,0,0,218,221,5,28,0,0,
        219,221,5,29,0,0,220,215,1,0,0,0,220,217,1,0,0,0,220,219,1,0,0,0,
        221,21,1,0,0,0,222,223,6,11,-1,0,223,224,5,30,0,0,224,225,3,22,11,
        0,225,226,5,31,0,0,226,232,1,0,0,0,227,232,3,26,13,0,228,232,3,24,
        12,0,229,230,5,32,0,0,230,232,3,22,11,6,231,222,1,0,0,0,231,227,
        1,0,0,0,231,228,1,0,0,0,231,229,1,0,0,0,232,250,1,0,0,0,233,234,
        10,5,0,0,234,235,7,3,0,0,235,249,3,22,11,6,236,237,10,4,0,0,237,
        238,7,4,0,0,238,249,3,22,11,5,239,240,10,3,0,0,240,241,7,5,0,0,241,
        249,3,22,11,4,242,243,10,2,0,0,243,244,5,44,0,0,244,249,3,22,11,
        3,245,246,10,1,0,0,246,247,5,45,0,0,247,249,3,22,11,2,248,233,1,
        0,0,0,248,236,1,0,0,0,248,239,1,0,0,0,248,242,1,0,0,0,248,245,1,
        0,0,0,249,252,1,0,0,0,250,248,1,0,0,0,250,251,1,0,0,0,251,23,1,0,
        0,0,252,250,1,0,0,0,253,258,5,117,0,0,254,255,5,46,0,0,255,257,5,
        117,0,0,256,254,1,0,0,0,257,260,1,0,0,0,258,256,1,0,0,0,258,259,
        1,0,0,0,259,25,1,0,0,0,260,258,1,0,0,0,261,262,7,6,0,0,262,27,1,
        0,0,0,263,268,5,117,0,0,264,265,5,40,0,0,265,266,3,30,15,0,266,267,
        5,42,0,0,267,269,1,0,0,0,268,264,1,0,0,0,268,269,1,0,0,0,269,274,
        1,0,0,0,270,271,5,48,0,0,271,273,5,49,0,0,272,270,1,0,0,0,273,276,
        1,0,0,0,274,272,1,0,0,0,274,275,1,0,0,0,275,289,1,0,0,0,276,274,
        1,0,0,0,277,278,5,117,0,0,278,279,5,30,0,0,279,284,5,116,0,0,280,
        281,5,27,0,0,281,283,5,116,0,0,282,280,1,0,0,0,283,286,1,0,0,0,284,
        282,1,0,0,0,284,285,1,0,0,0,285,287,1,0,0,0,286,284,1,0,0,0,287,
        289,5,31,0,0,288,263,1,0,0,0,288,277,1,0,0,0,289,29,1,0,0,0,290,
        295,3,28,14,0,291,292,5,27,0,0,292,294,3,28,14,0,293,291,1,0,0,0,
        294,297,1,0,0,0,295,293,1,0,0,0,295,296,1,0,0,0,296,31,1,0,0,0,297,
        295,1,0,0,0,298,302,3,34,17,0,299,302,3,40,20,0,300,302,3,44,22,
        0,301,298,1,0,0,0,301,299,1,0,0,0,301,300,1,0,0,0,302,33,1,0,0,0,
        303,305,7,7,0,0,304,306,5,52,0,0,305,304,1,0,0,0,305,306,1,0,0,0,
        306,307,1,0,0,0,307,309,5,117,0,0,308,310,5,118,0,0,309,308,1,0,
        0,0,309,310,1,0,0,0,310,312,1,0,0,0,311,313,3,36,18,0,312,311,1,
        0,0,0,312,313,1,0,0,0,313,323,1,0,0,0,314,315,5,52,0,0,315,317,5,
        117,0,0,316,318,5,118,0,0,317,316,1,0,0,0,317,318,1,0,0,0,318,320,
        1,0,0,0,319,321,3,36,18,0,320,319,1,0,0,0,320,321,1,0,0,0,321,323,
        1,0,0,0,322,303,1,0,0,0,322,314,1,0,0,0,323,35,1,0,0,0,324,326,3,
        38,19,0,325,324,1,0,0,0,326,327,1,0,0,0,327,325,1,0,0,0,327,328,
        1,0,0,0,328,329,1,0,0,0,329,330,5,53,0,0,330,37,1,0,0,0,331,332,
        7,8,0,0,332,335,5,118,0,0,333,335,3,18,9,0,334,331,1,0,0,0,334,333,
        1,0,0,0,335,39,1,0,0,0,336,337,5,56,0,0,337,339,5,117,0,0,338,340,
        5,118,0,0,339,338,1,0,0,0,339,340,1,0,0,0,340,344,1,0,0,0,341,343,
        3,42,21,0,342,341,1,0,0,0,343,346,1,0,0,0,344,342,1,0,0,0,344,345,
        1,0,0,0,345,347,1,0,0,0,346,344,1,0,0,0,347,348,5,53,0,0,348,41,
        1,0,0,0,349,353,3,32,16,0,350,353,3,16,8,0,351,353,3,18,9,0,352,
        349,1,0,0,0,352,350,1,0,0,0,352,351,1,0,0,0,353,43,1,0,0,0,354,355,
        7,9,0,0,355,356,5,117,0,0,356,45,1,0,0,0,357,361,3,48,24,0,358,361,
        3,54,27,0,359,361,3,58,29,0,360,357,1,0,0,0,360,358,1,0,0,0,360,
        359,1,0,0,0,361,47,1,0,0,0,362,363,7,10,0,0,363,365,5,117,0,0,364,
        366,5,118,0,0,365,364,1,0,0,0,365,366,1,0,0,0,366,368,1,0,0,0,367,
        369,3,50,25,0,368,367,1,0,0,0,368,369,1,0,0,0,369,49,1,0,0,0,370,
        371,5,68,0,0,371,376,3,52,26,0,372,373,5,27,0,0,373,375,3,52,26,
        0,374,372,1,0,0,0,375,378,1,0,0,0,376,374,1,0,0,0,376,377,1,0,0,
        0,377,51,1,0,0,0,378,376,1,0,0,0,379,380,7,11,0,0,380,381,5,118,
        0,0,381,53,1,0,0,0,382,383,5,72,0,0,383,385,5,117,0,0,384,386,5,
        118,0,0,385,384,1,0,0,0,385,386,1,0,0,0,386,390,1,0,0,0,387,389,
        3,56,28,0,388,387,1,0,0,0,389,392,1,0,0,0,390,388,1,0,0,0,390,391,
        1,0,0,0,391,393,1,0,0,0,392,390,1,0,0,0,393,394,5,53,0,0,394,55,
        1,0,0,0,395,399,3,46,23,0,396,399,3,14,7,0,397,399,3,16,8,0,398,
        395,1,0,0,0,398,396,1,0,0,0,398,397,1,0,0,0,399,57,1,0,0,0,400,401,
        5,117,0,0,401,402,5,73,0,0,402,403,5,117,0,0,403,404,5,74,0,0,404,
        407,5,117,0,0,405,406,5,24,0,0,406,408,5,118,0,0,407,405,1,0,0,0,
        407,408,1,0,0,0,408,59,1,0,0,0,409,415,3,62,31,0,410,415,3,64,32,
        0,411,415,3,66,33,0,412,415,3,68,34,0,413,415,3,86,43,0,414,409,
        1,0,0,0,414,410,1,0,0,0,414,411,1,0,0,0,414,412,1,0,0,0,414,413,
        1,0,0,0,415,61,1,0,0,0,416,417,5,75,0,0,417,421,5,117,0,0,418,420,
        3,60,30,0,419,418,1,0,0,0,420,423,1,0,0,0,421,419,1,0,0,0,421,422,
        1,0,0,0,422,424,1,0,0,0,423,421,1,0,0,0,424,425,5,53,0,0,425,63,
        1,0,0,0,426,428,5,76,0,0,427,426,1,0,0,0,427,428,1,0,0,0,428,429,
        1,0,0,0,429,430,5,77,0,0,430,432,5,117,0,0,431,433,3,72,36,0,432,
        431,1,0,0,0,432,433,1,0,0,0,433,436,1,0,0,0,434,435,5,78,0,0,435,
        437,5,117,0,0,436,434,1,0,0,0,436,437,1,0,0,0,437,440,1,0,0,0,438,
        439,5,79,0,0,439,441,3,74,37,0,440,438,1,0,0,0,440,441,1,0,0,0,441,
        445,1,0,0,0,442,444,3,76,38,0,443,442,1,0,0,0,444,447,1,0,0,0,445,
        443,1,0,0,0,445,446,1,0,0,0,446,448,1,0,0,0,447,445,1,0,0,0,448,
        449,5,53,0,0,449,65,1,0,0,0,450,451,5,80,0,0,451,453,5,117,0,0,452,
        454,3,72,36,0,453,452,1,0,0,0,453,454,1,0,0,0,454,457,1,0,0,0,455,
        456,5,78,0,0,456,458,3,74,37,0,457,455,1,0,0,0,457,458,1,0,0,0,458,
        462,1,0,0,0,459,461,3,76,38,0,460,459,1,0,0,0,461,464,1,0,0,0,462,
        460,1,0,0,0,462,463,1,0,0,0,463,465,1,0,0,0,464,462,1,0,0,0,465,
        466,5,53,0,0,466,67,1,0,0,0,467,468,5,81,0,0,468,469,5,117,0,0,469,
        470,5,24,0,0,470,475,3,70,35,0,471,472,5,27,0,0,472,474,3,70,35,
        0,473,471,1,0,0,0,474,477,1,0,0,0,475,473,1,0,0,0,475,476,1,0,0,
        0,476,69,1,0,0,0,477,475,1,0,0,0,478,479,5,117,0,0,479,71,1,0,0,
        0,480,481,5,40,0,0,481,486,5,117,0,0,482,483,5,27,0,0,483,485,5,
        117,0,0,484,482,1,0,0,0,485,488,1,0,0,0,486,484,1,0,0,0,486,487,
        1,0,0,0,487,489,1,0,0,0,488,486,1,0,0,0,489,490,5,42,0,0,490,73,
        1,0,0,0,491,496,5,117,0,0,492,493,5,27,0,0,493,495,5,117,0,0,494,
        492,1,0,0,0,495,498,1,0,0,0,496,494,1,0,0,0,496,497,1,0,0,0,497,
        75,1,0,0,0,498,496,1,0,0,0,499,501,3,78,39,0,500,499,1,0,0,0,500,
        501,1,0,0,0,501,505,1,0,0,0,502,504,3,80,40,0,503,502,1,0,0,0,504,
        507,1,0,0,0,505,503,1,0,0,0,505,506,1,0,0,0,506,508,1,0,0,0,507,
        505,1,0,0,0,508,509,5,117,0,0,509,511,5,30,0,0,510,512,3,82,41,0,
        511,510,1,0,0,0,511,512,1,0,0,0,512,513,1,0,0,0,513,516,5,31,0,0,
        514,515,5,24,0,0,515,517,3,28,14,0,516,514,1,0,0,0,516,517,1,0,0,
        0,517,535,1,0,0,0,518,520,3,78,39,0,519,518,1,0,0,0,519,520,1,0,
        0,0,520,524,1,0,0,0,521,523,3,80,40,0,522,521,1,0,0,0,523,526,1,
        0,0,0,524,522,1,0,0,0,524,525,1,0,0,0,525,527,1,0,0,0,526,524,1,
        0,0,0,527,528,5,117,0,0,528,529,5,24,0,0,529,532,3,28,14,0,530,531,
        5,82,0,0,531,533,3,26,13,0,532,530,1,0,0,0,532,533,1,0,0,0,533,535,
        1,0,0,0,534,500,1,0,0,0,534,519,1,0,0,0,535,77,1,0,0,0,536,537,7,
        12,0,0,537,79,1,0,0,0,538,539,7,13,0,0,539,81,1,0,0,0,540,545,3,
        84,42,0,541,542,5,27,0,0,542,544,3,84,42,0,543,541,1,0,0,0,544,547,
        1,0,0,0,545,543,1,0,0,0,545,546,1,0,0,0,546,83,1,0,0,0,547,545,1,
        0,0,0,548,549,5,117,0,0,549,550,5,24,0,0,550,551,3,28,14,0,551,85,
        1,0,0,0,552,554,5,117,0,0,553,555,5,118,0,0,554,553,1,0,0,0,554,
        555,1,0,0,0,555,556,1,0,0,0,556,558,7,14,0,0,557,559,5,118,0,0,558,
        557,1,0,0,0,558,559,1,0,0,0,559,560,1,0,0,0,560,563,5,117,0,0,561,
        562,5,24,0,0,562,564,5,118,0,0,563,561,1,0,0,0,563,564,1,0,0,0,564,
        573,1,0,0,0,565,566,5,117,0,0,566,567,7,15,0,0,567,570,5,117,0,0,
        568,569,5,24,0,0,569,571,5,118,0,0,570,568,1,0,0,0,570,571,1,0,0,
        0,571,573,1,0,0,0,572,552,1,0,0,0,572,565,1,0,0,0,573,87,1,0,0,0,
        574,577,3,90,45,0,575,577,3,96,48,0,576,574,1,0,0,0,576,575,1,0,
        0,0,577,89,1,0,0,0,578,579,5,93,0,0,579,581,5,117,0,0,580,582,5,
        118,0,0,581,580,1,0,0,0,581,582,1,0,0,0,582,586,1,0,0,0,583,585,
        3,92,46,0,584,583,1,0,0,0,585,588,1,0,0,0,586,584,1,0,0,0,586,587,
        1,0,0,0,587,589,1,0,0,0,588,586,1,0,0,0,589,590,5,53,0,0,590,91,
        1,0,0,0,591,592,5,117,0,0,592,593,5,24,0,0,593,597,3,28,14,0,594,
        596,3,94,47,0,595,594,1,0,0,0,596,599,1,0,0,0,597,595,1,0,0,0,597,
        598,1,0,0,0,598,601,1,0,0,0,599,597,1,0,0,0,600,602,5,118,0,0,601,
        600,1,0,0,0,601,602,1,0,0,0,602,93,1,0,0,0,603,614,5,94,0,0,604,
        614,5,95,0,0,605,614,5,96,0,0,606,614,5,97,0,0,607,608,5,98,0,0,
        608,609,5,117,0,0,609,610,5,46,0,0,610,614,5,117,0,0,611,612,5,19,
        0,0,612,614,3,26,13,0,613,603,1,0,0,0,613,604,1,0,0,0,613,605,1,
        0,0,0,613,606,1,0,0,0,613,607,1,0,0,0,613,611,1,0,0,0,614,95,1,0,
        0,0,615,616,5,117,0,0,616,617,3,98,49,0,617,620,5,117,0,0,618,619,
        5,24,0,0,619,621,5,118,0,0,620,618,1,0,0,0,620,621,1,0,0,0,621,97,
        1,0,0,0,622,623,7,16,0,0,623,99,1,0,0,0,624,631,3,102,51,0,625,631,
        3,106,53,0,626,631,3,108,54,0,627,631,3,110,55,0,628,631,3,112,56,
        0,629,631,3,116,58,0,630,624,1,0,0,0,630,625,1,0,0,0,630,626,1,0,
        0,0,630,627,1,0,0,0,630,628,1,0,0,0,630,629,1,0,0,0,631,101,1,0,
        0,0,632,633,3,104,52,0,633,635,5,117,0,0,634,636,5,118,0,0,635,634,
        1,0,0,0,635,636,1,0,0,0,636,103,1,0,0,0,637,638,7,17,0,0,638,105,
        1,0,0,0,639,640,7,18,0,0,640,641,5,117,0,0,641,107,1,0,0,0,642,643,
        5,109,0,0,643,647,5,118,0,0,644,646,3,120,60,0,645,644,1,0,0,0,646,
        649,1,0,0,0,647,645,1,0,0,0,647,648,1,0,0,0,648,650,1,0,0,0,649,
        647,1,0,0,0,650,651,5,53,0,0,651,109,1,0,0,0,652,653,5,110,0,0,653,
        657,5,118,0,0,654,656,3,120,60,0,655,654,1,0,0,0,656,659,1,0,0,0,
        657,655,1,0,0,0,657,658,1,0,0,0,658,660,1,0,0,0,659,657,1,0,0,0,
        660,661,5,53,0,0,661,111,1,0,0,0,662,663,5,111,0,0,663,667,5,118,
        0,0,664,666,3,120,60,0,665,664,1,0,0,0,666,669,1,0,0,0,667,665,1,
        0,0,0,667,668,1,0,0,0,668,673,1,0,0,0,669,667,1,0,0,0,670,672,3,
        114,57,0,671,670,1,0,0,0,672,675,1,0,0,0,673,671,1,0,0,0,673,674,
        1,0,0,0,674,676,1,0,0,0,675,673,1,0,0,0,676,677,5,53,0,0,677,113,
        1,0,0,0,678,680,5,112,0,0,679,681,5,118,0,0,680,679,1,0,0,0,680,
        681,1,0,0,0,681,685,1,0,0,0,682,684,3,120,60,0,683,682,1,0,0,0,684,
        687,1,0,0,0,685,683,1,0,0,0,685,686,1,0,0,0,686,115,1,0,0,0,687,
        685,1,0,0,0,688,689,5,113,0,0,689,693,5,118,0,0,690,692,3,120,60,
        0,691,690,1,0,0,0,692,695,1,0,0,0,693,691,1,0,0,0,693,694,1,0,0,
        0,694,699,1,0,0,0,695,693,1,0,0,0,696,698,3,118,59,0,697,696,1,0,
        0,0,698,701,1,0,0,0,699,697,1,0,0,0,699,700,1,0,0,0,700,702,1,0,
        0,0,701,699,1,0,0,0,702,703,5,53,0,0,703,117,1,0,0,0,704,706,5,44,
        0,0,705,707,5,118,0,0,706,705,1,0,0,0,706,707,1,0,0,0,707,711,1,
        0,0,0,708,710,3,120,60,0,709,708,1,0,0,0,710,713,1,0,0,0,711,709,
        1,0,0,0,711,712,1,0,0,0,712,119,1,0,0,0,713,711,1,0,0,0,714,722,
        3,16,8,0,715,722,3,106,53,0,716,722,3,18,9,0,717,722,3,108,54,0,
        718,722,3,110,55,0,719,722,3,112,56,0,720,722,3,116,58,0,721,714,
        1,0,0,0,721,715,1,0,0,0,721,716,1,0,0,0,721,717,1,0,0,0,721,718,
        1,0,0,0,721,719,1,0,0,0,721,720,1,0,0,0,722,121,1,0,0,0,88,126,136,
        145,165,177,182,185,192,196,200,209,220,231,248,250,258,268,274,
        284,288,295,301,305,309,312,317,320,322,327,334,339,344,352,360,
        365,368,376,385,390,398,407,414,421,427,432,436,440,445,453,457,
        462,475,486,496,500,505,511,516,519,524,532,534,545,554,558,563,
        570,572,576,581,586,597,601,613,620,630,635,647,657,667,673,680,
        685,693,699,706,711,721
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
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public diagramHeader(): DiagramHeaderContext {
        return this.getRuleContext(0, DiagramHeaderContext)!;
    }
    public EOF(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.EOF, 0)!;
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


export class DiagramHeaderContext extends antlr.ParserRuleContext {
    public _title?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public diagramType(): DiagramTypeContext {
        return this.getRuleContext(0, DiagramTypeContext)!;
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
    }
    public headerOption(): HeaderOptionContext[];
    public headerOption(i: number): HeaderOptionContext | null;
    public headerOption(i?: number): HeaderOptionContext[] | HeaderOptionContext | null {
        if (i === undefined) {
            return this.getRuleContexts(HeaderOptionContext);
        }

        return this.getRuleContext(i, HeaderOptionContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_diagramHeader;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitDiagramHeader) {
            return visitor.visitDiagramHeader(this);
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


export class HeaderOptionContext extends antlr.ParserRuleContext {
    public _themeName?: ThemeValueContext;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public directionOption(): DirectionOptionContext | null {
        return this.getRuleContext(0, DirectionOptionContext);
    }
    public themeValue(): ThemeValueContext | null {
        return this.getRuleContext(0, ThemeValueContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_headerOption;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitHeaderOption) {
            return visitor.visitHeaderOption(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class DirectionOptionContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_directionOption;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitDirectionOption) {
            return visitor.visitDirectionOption(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ThemeValueContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_themeValue;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitThemeValue) {
            return visitor.visitThemeValue(this);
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
    public databaseDecl(): DatabaseDeclContext | null {
        return this.getRuleContext(0, DatabaseDeclContext);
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


export class DatabaseDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public _label?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public styleAnnotation(): StyleAnnotationContext | null {
        return this.getRuleContext(0, StyleAnnotationContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_databaseDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitDatabaseDecl) {
            return visitor.visitDatabaseDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class CommonTransitionContext extends antlr.ParserRuleContext {
    public _from_?: Token | null;
    public _arrow?: Token | null;
    public _to?: Token | null;
    public _guard?: ExprContext;
    public _label?: Token | null;
    public _action?: Token | null;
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


export class NoteStatementContext extends antlr.ParserRuleContext {
    public _ID?: Token | null;
    public _targets: antlr.Token[] = [];
    public _text?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public notePosition(): NotePositionContext {
        return this.getRuleContext(0, NotePositionContext)!;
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
    public _INT_LIT?: Token | null;
    public _typeSizes: antlr.Token[] = [];
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public typeArgList(): TypeArgListContext | null {
        return this.getRuleContext(0, TypeArgListContext);
    }
    public INT_LIT(): antlr.TerminalNode[];
    public INT_LIT(i: number): antlr.TerminalNode | null;
    public INT_LIT(i?: number): antlr.TerminalNode | null | antlr.TerminalNode[] {
    	if (i === undefined) {
    		return this.getTokens(DiagramDSLParser.INT_LIT);
    	} else {
    		return this.getToken(DiagramDSLParser.INT_LIT, i);
    	}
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


export class StateStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateDecl(): StateDeclContext | null {
        return this.getRuleContext(0, StateDeclContext);
    }
    public compositeDecl(): CompositeDeclContext | null {
        return this.getRuleContext(0, CompositeDeclContext);
    }
    public pseudoDecl(): PseudoDeclContext | null {
        return this.getRuleContext(0, PseudoDeclContext);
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
    public _modifier?: Token | null;
    public _name?: Token | null;
    public _alias?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public stateBlockBody(): StateBlockBodyContext | null {
        return this.getRuleContext(0, StateBlockBodyContext);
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


export class StateBlockBodyContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateInner(): StateInnerContext[];
    public stateInner(i: number): StateInnerContext | null;
    public stateInner(i?: number): StateInnerContext[] | StateInnerContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StateInnerContext);
        }

        return this.getRuleContext(i, StateInnerContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateBlockBody;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateBlockBody) {
            return visitor.visitStateBlockBody(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateInnerContext extends antlr.ParserRuleContext {
    public _phase?: Token | null;
    public _action?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public noteStatement(): NoteStatementContext | null {
        return this.getRuleContext(0, NoteStatementContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_stateInner;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitStateInner) {
            return visitor.visitStateInner(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class CompositeDeclContext extends antlr.ParserRuleContext {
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
        return DiagramDSLParser.RULE_compositeDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitCompositeDecl) {
            return visitor.visitCompositeDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StateInnerStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateStatement(): StateStatementContext | null {
        return this.getRuleContext(0, StateStatementContext);
    }
    public commonTransition(): CommonTransitionContext | null {
        return this.getRuleContext(0, CommonTransitionContext);
    }
    public noteStatement(): NoteStatementContext | null {
        return this.getRuleContext(0, NoteStatementContext);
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


export class PseudoDeclContext extends antlr.ParserRuleContext {
    public _kind?: Token | null;
    public _name?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_pseudoDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitPseudoDecl) {
            return visitor.visitPseudoDecl(this);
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
    public groupDecl(): GroupDeclContext | null {
        return this.getRuleContext(0, GroupDeclContext);
    }
    public flowEdge(): FlowEdgeContext | null {
        return this.getRuleContext(0, FlowEdgeContext);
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
    public _kind?: Token | null;
    public _name?: Token | null;
    public _label?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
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


export class GroupDeclContext extends antlr.ParserRuleContext {
    public _name?: Token | null;
    public _label?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public flowInnerStatement(): FlowInnerStatementContext[];
    public flowInnerStatement(i: number): FlowInnerStatementContext | null;
    public flowInnerStatement(i?: number): FlowInnerStatementContext[] | FlowInnerStatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(FlowInnerStatementContext);
        }

        return this.getRuleContext(i, FlowInnerStatementContext);
    }
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_groupDecl;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitGroupDecl) {
            return visitor.visitGroupDecl(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class FlowInnerStatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public flowchartStatement(): FlowchartStatementContext | null {
        return this.getRuleContext(0, FlowchartStatementContext);
    }
    public databaseDecl(): DatabaseDeclContext | null {
        return this.getRuleContext(0, DatabaseDeclContext);
    }
    public commonTransition(): CommonTransitionContext | null {
        return this.getRuleContext(0, CommonTransitionContext);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_flowInnerStatement;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitFlowInnerStatement) {
            return visitor.visitFlowInnerStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class FlowEdgeContext extends antlr.ParserRuleContext {
    public _from_?: Token | null;
    public _branch?: Token | null;
    public _to?: Token | null;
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
    public STRING(): antlr.TerminalNode | null {
        return this.getToken(DiagramDSLParser.STRING, 0);
    }
    public override get ruleIndex(): number {
        return DiagramDSLParser.RULE_flowEdge;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitFlowEdge) {
            return visitor.visitFlowEdge(this);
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
    public _name?: Token | null;
    public _fieldType?: TypeRefContext;
    public _defaultVal?: LiteralContext;
    public constructor(ctx: ClassMemberContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public typeRef(): TypeRefContext {
        return this.getRuleContext(0, TypeRefContext)!;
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
    public _name?: Token | null;
    public _paramType?: TypeRefContext;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public typeRef(): TypeRefContext {
        return this.getRuleContext(0, TypeRefContext)!;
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
    public _relOp?: Token | null;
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
    public _name?: Token | null;
    public _attrType?: TypeRefContext;
    public _comment?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.ID, 0)!;
    }
    public typeRef(): TypeRefContext {
        return this.getRuleContext(0, TypeRefContext)!;
    }
    public erConstraint(): ErConstraintContext[];
    public erConstraint(i: number): ErConstraintContext | null;
    public erConstraint(i?: number): ErConstraintContext[] | ErConstraintContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ErConstraintContext);
        }

        return this.getRuleContext(i, ErConstraintContext);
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


export class ErConstraintContext extends antlr.ParserRuleContext {
    public _targetEntity?: Token | null;
    public _targetAttr?: Token | null;
    public _defaultVal?: LiteralContext;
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
    public optBlock(): OptBlockContext | null {
        return this.getRuleContext(0, OptBlockContext);
    }
    public altBlock(): AltBlockContext | null {
        return this.getRuleContext(0, AltBlockContext);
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
    public andBranch(): AndBranchContext[];
    public andBranch(i: number): AndBranchContext | null;
    public andBranch(i?: number): AndBranchContext[] | AndBranchContext | null {
        if (i === undefined) {
            return this.getRuleContexts(AndBranchContext);
        }

        return this.getRuleContext(i, AndBranchContext);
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


export class AndBranchContext extends antlr.ParserRuleContext {
    public _label?: Token | null;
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
        return DiagramDSLParser.RULE_andBranch;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitAndBranch) {
            return visitor.visitAndBranch(this);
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
    public optBlock(): OptBlockContext | null {
        return this.getRuleContext(0, OptBlockContext);
    }
    public altBlock(): AltBlockContext | null {
        return this.getRuleContext(0, AltBlockContext);
    }
    public parBlock(): ParBlockContext | null {
        return this.getRuleContext(0, ParBlockContext);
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
