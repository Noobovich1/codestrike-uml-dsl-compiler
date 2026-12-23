// Generated from src/grammar/DiagramDSL.g4 by ANTLR 4.13.1

import { AbstractParseTreeVisitor } from "antlr4ng";


import { ProgramContext } from "./DiagramDSLParser.js";
import { DiagramHeaderContext } from "./DiagramDSLParser.js";
import { DiagramTypeContext } from "./DiagramDSLParser.js";
import { HeaderOptionContext } from "./DiagramDSLParser.js";
import { DirectionOptionContext } from "./DiagramDSLParser.js";
import { ThemeValueContext } from "./DiagramDSLParser.js";
import { StatementContext } from "./DiagramDSLParser.js";
import { DatabaseDeclContext } from "./DiagramDSLParser.js";
import { CommonTransitionContext } from "./DiagramDSLParser.js";
import { NoteStatementContext } from "./DiagramDSLParser.js";
import { NotePositionContext } from "./DiagramDSLParser.js";
import { LogicalNotExprContext } from "./DiagramDSLParser.js";
import { LogicalOrExprContext } from "./DiagramDSLParser.js";
import { LogicalAndExprContext } from "./DiagramDSLParser.js";
import { LiteralExprContext } from "./DiagramDSLParser.js";
import { ComparisonExprContext } from "./DiagramDSLParser.js";
import { AdditiveExprContext } from "./DiagramDSLParser.js";
import { MultiplicativeExprContext } from "./DiagramDSLParser.js";
import { ParenExprContext } from "./DiagramDSLParser.js";
import { IdentifierExprContext } from "./DiagramDSLParser.js";
import { QualifiedNameContext } from "./DiagramDSLParser.js";
import { LiteralContext } from "./DiagramDSLParser.js";
import { TypeRefContext } from "./DiagramDSLParser.js";
import { TypeArgListContext } from "./DiagramDSLParser.js";
import { StateStatementContext } from "./DiagramDSLParser.js";
import { StateDeclContext } from "./DiagramDSLParser.js";
import { StateBlockBodyContext } from "./DiagramDSLParser.js";
import { StateInnerContext } from "./DiagramDSLParser.js";
import { CompositeDeclContext } from "./DiagramDSLParser.js";
import { StateInnerStatementContext } from "./DiagramDSLParser.js";
import { PseudoDeclContext } from "./DiagramDSLParser.js";
import { FlowchartStatementContext } from "./DiagramDSLParser.js";
import { NodeDeclContext } from "./DiagramDSLParser.js";
import { StyleAnnotationContext } from "./DiagramDSLParser.js";
import { StylePropContext } from "./DiagramDSLParser.js";
import { GroupDeclContext } from "./DiagramDSLParser.js";
import { FlowInnerStatementContext } from "./DiagramDSLParser.js";
import { FlowEdgeContext } from "./DiagramDSLParser.js";
import { ClassStatementContext } from "./DiagramDSLParser.js";
import { PackageDeclContext } from "./DiagramDSLParser.js";
import { ClassDeclContext } from "./DiagramDSLParser.js";
import { InterfaceDeclContext } from "./DiagramDSLParser.js";
import { EnumDeclContext } from "./DiagramDSLParser.js";
import { EnumValueContext } from "./DiagramDSLParser.js";
import { TypeParamsContext } from "./DiagramDSLParser.js";
import { IfaceListContext } from "./DiagramDSLParser.js";
import { MethodDeclContext } from "./DiagramDSLParser.js";
import { FieldDeclContext } from "./DiagramDSLParser.js";
import { VisibilityContext } from "./DiagramDSLParser.js";
import { MemberModifierContext } from "./DiagramDSLParser.js";
import { ParamListContext } from "./DiagramDSLParser.js";
import { ParamContext } from "./DiagramDSLParser.js";
import { ClassRelationContext } from "./DiagramDSLParser.js";
import { ErStatementContext } from "./DiagramDSLParser.js";
import { EntityDeclContext } from "./DiagramDSLParser.js";
import { ErAttributeContext } from "./DiagramDSLParser.js";
import { ErConstraintContext } from "./DiagramDSLParser.js";
import { ErRelationContext } from "./DiagramDSLParser.js";
import { ErCardinalityContext } from "./DiagramDSLParser.js";
import { SequenceStatementContext } from "./DiagramDSLParser.js";
import { ParticipantDeclContext } from "./DiagramDSLParser.js";
import { ParticipantRoleContext } from "./DiagramDSLParser.js";
import { ActivationStmtContext } from "./DiagramDSLParser.js";
import { LoopBlockContext } from "./DiagramDSLParser.js";
import { OptBlockContext } from "./DiagramDSLParser.js";
import { AltBlockContext } from "./DiagramDSLParser.js";
import { ElseBranchContext } from "./DiagramDSLParser.js";
import { ParBlockContext } from "./DiagramDSLParser.js";
import { AndBranchContext } from "./DiagramDSLParser.js";
import { SequenceMessageContext } from "./DiagramDSLParser.js";
import { SequenceInnerStatementContext } from "./DiagramDSLParser.js";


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
     * Visit a parse tree produced by `DiagramDSLParser.diagramHeader`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDiagramHeader?: (ctx: DiagramHeaderContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.diagramType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDiagramType?: (ctx: DiagramTypeContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.headerOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitHeaderOption?: (ctx: HeaderOptionContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.directionOption`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDirectionOption?: (ctx: DirectionOptionContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.themeValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitThemeValue?: (ctx: ThemeValueContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.statement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStatement?: (ctx: StatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.databaseDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDatabaseDecl?: (ctx: DatabaseDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.commonTransition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCommonTransition?: (ctx: CommonTransitionContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.noteStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNoteStatement?: (ctx: NoteStatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.notePosition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNotePosition?: (ctx: NotePositionContext) => Result;
    /**
     * Visit a parse tree produced by the `logicalNotExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLogicalNotExpr?: (ctx: LogicalNotExprContext) => Result;
    /**
     * Visit a parse tree produced by the `logicalOrExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLogicalOrExpr?: (ctx: LogicalOrExprContext) => Result;
    /**
     * Visit a parse tree produced by the `logicalAndExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLogicalAndExpr?: (ctx: LogicalAndExprContext) => Result;
    /**
     * Visit a parse tree produced by the `literalExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLiteralExpr?: (ctx: LiteralExprContext) => Result;
    /**
     * Visit a parse tree produced by the `comparisonExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitComparisonExpr?: (ctx: ComparisonExprContext) => Result;
    /**
     * Visit a parse tree produced by the `additiveExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAdditiveExpr?: (ctx: AdditiveExprContext) => Result;
    /**
     * Visit a parse tree produced by the `multiplicativeExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMultiplicativeExpr?: (ctx: MultiplicativeExprContext) => Result;
    /**
     * Visit a parse tree produced by the `parenExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParenExpr?: (ctx: ParenExprContext) => Result;
    /**
     * Visit a parse tree produced by the `identifierExpr`
     * labeled alternative in `DiagramDSLParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIdentifierExpr?: (ctx: IdentifierExprContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.qualifiedName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQualifiedName?: (ctx: QualifiedNameContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.literal`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLiteral?: (ctx: LiteralContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.typeRef`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTypeRef?: (ctx: TypeRefContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.typeArgList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTypeArgList?: (ctx: TypeArgListContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.stateStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStateStatement?: (ctx: StateStatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.stateDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStateDecl?: (ctx: StateDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.stateBlockBody`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStateBlockBody?: (ctx: StateBlockBodyContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.stateInner`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStateInner?: (ctx: StateInnerContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.compositeDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCompositeDecl?: (ctx: CompositeDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.stateInnerStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStateInnerStatement?: (ctx: StateInnerStatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.pseudoDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPseudoDecl?: (ctx: PseudoDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.flowchartStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFlowchartStatement?: (ctx: FlowchartStatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.nodeDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNodeDecl?: (ctx: NodeDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.styleAnnotation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStyleAnnotation?: (ctx: StyleAnnotationContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.styleProp`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStyleProp?: (ctx: StylePropContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.groupDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGroupDecl?: (ctx: GroupDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.flowInnerStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFlowInnerStatement?: (ctx: FlowInnerStatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.flowEdge`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFlowEdge?: (ctx: FlowEdgeContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.classStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitClassStatement?: (ctx: ClassStatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.packageDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPackageDecl?: (ctx: PackageDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.classDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitClassDecl?: (ctx: ClassDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.interfaceDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInterfaceDecl?: (ctx: InterfaceDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.enumDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEnumDecl?: (ctx: EnumDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.enumValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEnumValue?: (ctx: EnumValueContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.typeParams`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTypeParams?: (ctx: TypeParamsContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.ifaceList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIfaceList?: (ctx: IfaceListContext) => Result;
    /**
     * Visit a parse tree produced by the `methodDecl`
     * labeled alternative in `DiagramDSLParser.classMember`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMethodDecl?: (ctx: MethodDeclContext) => Result;
    /**
     * Visit a parse tree produced by the `fieldDecl`
     * labeled alternative in `DiagramDSLParser.classMember`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFieldDecl?: (ctx: FieldDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.visibility`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVisibility?: (ctx: VisibilityContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.memberModifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMemberModifier?: (ctx: MemberModifierContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.paramList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParamList?: (ctx: ParamListContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.param`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParam?: (ctx: ParamContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.classRelation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitClassRelation?: (ctx: ClassRelationContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.erStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitErStatement?: (ctx: ErStatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.entityDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEntityDecl?: (ctx: EntityDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.erAttribute`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitErAttribute?: (ctx: ErAttributeContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.erConstraint`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitErConstraint?: (ctx: ErConstraintContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.erRelation`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitErRelation?: (ctx: ErRelationContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.erCardinality`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitErCardinality?: (ctx: ErCardinalityContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.sequenceStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSequenceStatement?: (ctx: SequenceStatementContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.participantDecl`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParticipantDecl?: (ctx: ParticipantDeclContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.participantRole`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParticipantRole?: (ctx: ParticipantRoleContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.activationStmt`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitActivationStmt?: (ctx: ActivationStmtContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.loopBlock`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLoopBlock?: (ctx: LoopBlockContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.optBlock`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOptBlock?: (ctx: OptBlockContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.altBlock`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAltBlock?: (ctx: AltBlockContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.elseBranch`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitElseBranch?: (ctx: ElseBranchContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.parBlock`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParBlock?: (ctx: ParBlockContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.andBranch`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAndBranch?: (ctx: AndBranchContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.sequenceMessage`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSequenceMessage?: (ctx: SequenceMessageContext) => Result;
    /**
     * Visit a parse tree produced by `DiagramDSLParser.sequenceInnerStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSequenceInnerStatement?: (ctx: SequenceInnerStatementContext) => Result;
}

