// Generated from src/grammar/DiagramDSL.g4 by ANTLR 4.13.1

import { AbstractParseTreeVisitor } from "antlr4ng";


import { ProgramContext } from "./DiagramDSLParser.js";
import { DiagramTypeContext } from "./DiagramDSLParser.js";
import { StatementContext } from "./DiagramDSLParser.js";
import { StateDeclContext } from "./DiagramDSLParser.js";
import { TransitionContext } from "./DiagramDSLParser.js";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `DiagramDSLParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export class DiagramDSLVisitor<Result> extends AbstractParseTreeVisitor<Result> {
    /**
     * Visit a parse tree produced by `DiagramDSLParser.program`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitProgram?: (ctx: ProgramContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.diagramType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDiagramType?: (ctx: DiagramTypeContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.statement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStatement?: (ctx: StatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.stateDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStateDecl?: (ctx: StateDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.transition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransition?: (ctx: TransitionContext) => Result;
}

