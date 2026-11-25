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
    public static readonly WS = 13;
    public static readonly ID = 14;
    public static readonly STRING = 15;
    public static readonly COMMENT = 16;
    public static readonly RULE_program = 0;
    public static readonly RULE_diagramType = 1;
    public static readonly RULE_statement = 2;
    public static readonly RULE_stateDecl = 3;
    public static readonly RULE_transition = 4;

    public static readonly literalNames = [
        null, "'diagram'", "'{'", "'}'", "'state'", "'flowchart'", "'class'", 
        "'er'", "'sequence'", "'['", "']'", "'->'", "':'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, "WS", "ID", "STRING", "COMMENT"
    ];
    public static readonly ruleNames = [
        "program", "diagramType", "statement", "stateDecl", "transition",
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
            this.state = 10;
            this.match(DiagramDSLParser.T__0);
            this.state = 11;
            this.diagramType();
            this.state = 12;
            this.match(DiagramDSLParser.STRING);
            this.state = 13;
            this.match(DiagramDSLParser.T__1);
            this.state = 17;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 4 || _la === 14) {
                {
                {
                this.state = 14;
                this.statement();
                }
                }
                this.state = 19;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 20;
            this.match(DiagramDSLParser.T__2);
            this.state = 21;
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
            this.state = 23;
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
    public statement(): StatementContext {
        let localContext = new StatementContext(this.context, this.state);
        this.enterRule(localContext, 4, DiagramDSLParser.RULE_statement);
        try {
            this.state = 27;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case DiagramDSLParser.T__3:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 25;
                this.stateDecl();
                }
                break;
            case DiagramDSLParser.ID:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 26;
                this.transition();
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
        this.enterRule(localContext, 6, DiagramDSLParser.RULE_stateDecl);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 29;
            this.match(DiagramDSLParser.T__3);
            this.state = 30;
            this.match(DiagramDSLParser.ID);
            this.state = 34;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 9) {
                {
                this.state = 31;
                this.match(DiagramDSLParser.T__8);
                this.state = 32;
                localContext._modifier = this.match(DiagramDSLParser.ID);
                this.state = 33;
                this.match(DiagramDSLParser.T__9);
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
    public transition(): TransitionContext {
        let localContext = new TransitionContext(this.context, this.state);
        this.enterRule(localContext, 8, DiagramDSLParser.RULE_transition);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 36;
            localContext._from_ = this.match(DiagramDSLParser.ID);
            this.state = 37;
            this.match(DiagramDSLParser.T__10);
            this.state = 38;
            localContext._to = this.match(DiagramDSLParser.ID);
            this.state = 41;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 12) {
                {
                this.state = 39;
                this.match(DiagramDSLParser.T__11);
                this.state = 40;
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

    public static readonly _serializedATN: number[] = [
        4,1,16,44,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,1,0,1,0,1,0,1,
        0,1,0,5,0,16,8,0,10,0,12,0,19,9,0,1,0,1,0,1,0,1,1,1,1,1,2,1,2,3,
        2,28,8,2,1,3,1,3,1,3,1,3,1,3,3,3,35,8,3,1,4,1,4,1,4,1,4,1,4,3,4,
        42,8,4,1,4,0,0,5,0,2,4,6,8,0,1,1,0,4,8,42,0,10,1,0,0,0,2,23,1,0,
        0,0,4,27,1,0,0,0,6,29,1,0,0,0,8,36,1,0,0,0,10,11,5,1,0,0,11,12,3,
        2,1,0,12,13,5,15,0,0,13,17,5,2,0,0,14,16,3,4,2,0,15,14,1,0,0,0,16,
        19,1,0,0,0,17,15,1,0,0,0,17,18,1,0,0,0,18,20,1,0,0,0,19,17,1,0,0,
        0,20,21,5,3,0,0,21,22,5,0,0,1,22,1,1,0,0,0,23,24,7,0,0,0,24,3,1,
        0,0,0,25,28,3,6,3,0,26,28,3,8,4,0,27,25,1,0,0,0,27,26,1,0,0,0,28,
        5,1,0,0,0,29,30,5,4,0,0,30,34,5,14,0,0,31,32,5,9,0,0,32,33,5,14,
        0,0,33,35,5,10,0,0,34,31,1,0,0,0,34,35,1,0,0,0,35,7,1,0,0,0,36,37,
        5,14,0,0,37,38,5,11,0,0,38,41,5,14,0,0,39,40,5,12,0,0,40,42,5,15,
        0,0,41,39,1,0,0,0,41,42,1,0,0,0,42,9,1,0,0,0,4,17,27,34,41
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
    public diagramType(): DiagramTypeContext {
        return this.getRuleContext(0, DiagramTypeContext)!;
    }
    public STRING(): antlr.TerminalNode {
        return this.getToken(DiagramDSLParser.STRING, 0)!;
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


export class StatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public stateDecl(): StateDeclContext | null {
        return this.getRuleContext(0, StateDeclContext);
    }
    public transition(): TransitionContext | null {
        return this.getRuleContext(0, TransitionContext);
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


export class StateDeclContext extends antlr.ParserRuleContext {
    public _modifier?: Token | null;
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


export class TransitionContext extends antlr.ParserRuleContext {
    public _from_?: Token | null;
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
        return DiagramDSLParser.RULE_transition;
    }
    public override accept<Result>(visitor: DiagramDSLVisitor<Result>): Result | null {
        if (visitor.visitTransition) {
            return visitor.visitTransition(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
