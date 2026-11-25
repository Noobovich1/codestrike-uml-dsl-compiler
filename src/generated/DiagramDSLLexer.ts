// Generated from src/grammar/DiagramDSL.g4 by ANTLR 4.13.1

import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";


export class DiagramDSLLexer extends antlr.Lexer {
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

    public static readonly channelNames = [
        "DEFAULT_TOKEN_CHANNEL", "HIDDEN"
    ];

    public static readonly literalNames = [
        null, "'diagram'", "'{'", "'}'", "'state'", "'flowchart'", "'class'", 
        "'er'", "'sequence'", "'['", "']'", "'->'", "':'"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, "WS", "ID", "STRING", "COMMENT"
    ];

    public static readonly modeNames = [
        "DEFAULT_MODE",
    ];

    public static readonly ruleNames = [
        "T__0", "T__1", "T__2", "T__3", "T__4", "T__5", "T__6", "T__7", 
        "T__8", "T__9", "T__10", "T__11", "WS", "ID", "STRING", "COMMENT",
    ];


    public constructor(input: antlr.CharStream) {
        super(input);
        this.interpreter = new antlr.LexerATNSimulator(this, DiagramDSLLexer._ATN, DiagramDSLLexer.decisionsToDFA, new antlr.PredictionContextCache());
    }

    public get grammarFileName(): string { return "DiagramDSL.g4"; }

    public get literalNames(): (string | null)[] { return DiagramDSLLexer.literalNames; }
    public get symbolicNames(): (string | null)[] { return DiagramDSLLexer.symbolicNames; }
    public get ruleNames(): string[] { return DiagramDSLLexer.ruleNames; }

    public get serializedATN(): number[] { return DiagramDSLLexer._serializedATN; }

    public get channelNames(): string[] { return DiagramDSLLexer.channelNames; }

    public get modeNames(): string[] { return DiagramDSLLexer.modeNames; }

    public static readonly _serializedATN: number[] = [
        4,0,16,122,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,
        2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,
        13,7,13,2,14,7,14,2,15,7,15,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,
        1,1,1,2,1,2,1,3,1,3,1,3,1,3,1,3,1,3,1,4,1,4,1,4,1,4,1,4,1,4,1,4,
        1,4,1,4,1,4,1,5,1,5,1,5,1,5,1,5,1,5,1,6,1,6,1,6,1,7,1,7,1,7,1,7,
        1,7,1,7,1,7,1,7,1,7,1,8,1,8,1,9,1,9,1,10,1,10,1,10,1,11,1,11,1,12,
        4,12,90,8,12,11,12,12,12,91,1,12,1,12,1,13,1,13,5,13,98,8,13,10,
        13,12,13,101,9,13,1,14,1,14,5,14,105,8,14,10,14,12,14,108,9,14,1,
        14,1,14,1,15,1,15,1,15,1,15,5,15,116,8,15,10,15,12,15,119,9,15,1,
        15,1,15,0,0,16,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,19,10,21,
        11,23,12,25,13,27,14,29,15,31,16,1,0,5,3,0,9,10,13,13,32,32,3,0,
        65,90,95,95,97,122,4,0,48,57,65,90,95,95,97,122,3,0,10,10,13,13,
        34,34,2,0,10,10,13,13,125,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,
        7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,
        1,0,0,0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,0,0,27,
        1,0,0,0,0,29,1,0,0,0,0,31,1,0,0,0,1,33,1,0,0,0,3,41,1,0,0,0,5,43,
        1,0,0,0,7,45,1,0,0,0,9,51,1,0,0,0,11,61,1,0,0,0,13,67,1,0,0,0,15,
        70,1,0,0,0,17,79,1,0,0,0,19,81,1,0,0,0,21,83,1,0,0,0,23,86,1,0,0,
        0,25,89,1,0,0,0,27,95,1,0,0,0,29,102,1,0,0,0,31,111,1,0,0,0,33,34,
        5,100,0,0,34,35,5,105,0,0,35,36,5,97,0,0,36,37,5,103,0,0,37,38,5,
        114,0,0,38,39,5,97,0,0,39,40,5,109,0,0,40,2,1,0,0,0,41,42,5,123,
        0,0,42,4,1,0,0,0,43,44,5,125,0,0,44,6,1,0,0,0,45,46,5,115,0,0,46,
        47,5,116,0,0,47,48,5,97,0,0,48,49,5,116,0,0,49,50,5,101,0,0,50,8,
        1,0,0,0,51,52,5,102,0,0,52,53,5,108,0,0,53,54,5,111,0,0,54,55,5,
        119,0,0,55,56,5,99,0,0,56,57,5,104,0,0,57,58,5,97,0,0,58,59,5,114,
        0,0,59,60,5,116,0,0,60,10,1,0,0,0,61,62,5,99,0,0,62,63,5,108,0,0,
        63,64,5,97,0,0,64,65,5,115,0,0,65,66,5,115,0,0,66,12,1,0,0,0,67,
        68,5,101,0,0,68,69,5,114,0,0,69,14,1,0,0,0,70,71,5,115,0,0,71,72,
        5,101,0,0,72,73,5,113,0,0,73,74,5,117,0,0,74,75,5,101,0,0,75,76,
        5,110,0,0,76,77,5,99,0,0,77,78,5,101,0,0,78,16,1,0,0,0,79,80,5,91,
        0,0,80,18,1,0,0,0,81,82,5,93,0,0,82,20,1,0,0,0,83,84,5,45,0,0,84,
        85,5,62,0,0,85,22,1,0,0,0,86,87,5,58,0,0,87,24,1,0,0,0,88,90,7,0,
        0,0,89,88,1,0,0,0,90,91,1,0,0,0,91,89,1,0,0,0,91,92,1,0,0,0,92,93,
        1,0,0,0,93,94,6,12,0,0,94,26,1,0,0,0,95,99,7,1,0,0,96,98,7,2,0,0,
        97,96,1,0,0,0,98,101,1,0,0,0,99,97,1,0,0,0,99,100,1,0,0,0,100,28,
        1,0,0,0,101,99,1,0,0,0,102,106,5,34,0,0,103,105,8,3,0,0,104,103,
        1,0,0,0,105,108,1,0,0,0,106,104,1,0,0,0,106,107,1,0,0,0,107,109,
        1,0,0,0,108,106,1,0,0,0,109,110,5,34,0,0,110,30,1,0,0,0,111,112,
        5,47,0,0,112,113,5,47,0,0,113,117,1,0,0,0,114,116,8,4,0,0,115,114,
        1,0,0,0,116,119,1,0,0,0,117,115,1,0,0,0,117,118,1,0,0,0,118,120,
        1,0,0,0,119,117,1,0,0,0,120,121,6,15,0,0,121,32,1,0,0,0,5,0,91,99,
        106,117,1,6,0,0
    ];

    private static __ATN: antlr.ATN;
    public static get _ATN(): antlr.ATN {
        if (!DiagramDSLLexer.__ATN) {
            DiagramDSLLexer.__ATN = new antlr.ATNDeserializer().deserialize(DiagramDSLLexer._serializedATN);
        }

        return DiagramDSLLexer.__ATN;
    }


    private static readonly vocabulary = new antlr.Vocabulary(DiagramDSLLexer.literalNames, DiagramDSLLexer.symbolicNames, []);

    public override get vocabulary(): antlr.Vocabulary {
        return DiagramDSLLexer.vocabulary;
    }

    private static readonly decisionsToDFA = DiagramDSLLexer._ATN.decisionToState.map( (ds: antlr.DecisionState, index: number) => new antlr.DFA(ds, index) );
}