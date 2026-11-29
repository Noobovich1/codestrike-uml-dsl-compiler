import { CharStream, CommonTokenStream, BaseErrorListener, type RecognitionException, type Token, type ATNSimulator } from 'antlr4ng';
import { DiagramDSLLexer } from '../../generated/DiagramDSLLexer';
import {
  DiagramDSLParser,
  type ProgramContext,
  type DirectiveContext,
  type StateDeclContext,
  type CompositeStateDeclContext,
  type PseudoStateDeclContext,
  type NodeDeclContext,
  type SubgraphDeclContext,
  type ConditionalFlowContext,
  type PackageDeclContext,
  type ClassDeclContext,
  type InterfaceDeclContext,
  type EnumDeclContext,
  type MethodDeclContext,
  type FieldDeclContext,
  type ClassRelationContext,
  type EntityDeclContext,
  type ErRelationContext,
  type ParticipantDeclContext,
  type ActivationStmtContext,
  type LoopBlockContext,
  type OptBlockContext,
  type AltBlockContext,
  type CommonTransitionContext,
  type NoteStatementContext,
} from '../../generated/DiagramDSLParser';
import { DiagramDSLVisitor } from '../../generated/DiagramDSLVisitor';
import type {
  CompilationResult,
  CompilerDiagnostic,
  DiagramDirection,
  DiagramKind,
  SymbolEntry,
} from './ast';

// =========================================================
// 1. SYNTAX ERROR LISTENER (Lexing & Parsing Errors)
// =========================================================
class SyntaxErrorListener extends BaseErrorListener {
  public errors: CompilerDiagnostic[] = [];

  public override syntaxError<S extends Token, _T extends ATNSimulator>(
    _recognizer: unknown,
    _offendingSymbol: S | null,
    line: number,
    charPositionInLine: number,
    msg: string,
    _e: RecognitionException | null
  ): void {
    this.errors.push({
      line,
      column: charPositionInLine + 1,
      message: msg,
      type: 'SYNTAX',
      severity: 'error',
    });
  }
}

// =========================================================
// 2. SEMANTIC ANALYZER & CODE GENERATOR (All 5 Diagrams)
// =========================================================
class SemanticCompilerVisitor extends DiagramDSLVisitor<void> {
  public symbolTable = new Map<string, SymbolEntry>();
  public errors: CompilerDiagnostic[] = [];
  public mermaidLines: string[] = [];
  public diagramType: DiagramKind = 'state';
  public title = '';
  public direction: DiagramDirection = 'TB';
  private currentScope = 'global';
  private inheritanceGraph = new Map<string, string>(); // child -> parent

  private cleanStr(raw?: string | null): string {
    return raw ? raw.replace(/^"|"$/g, '') : '';
  }

  private declareSymbol(name: string, kind: string, line: number, column: number): boolean {
    const key = `${this.currentScope}::${name}`;
    if (this.symbolTable.has(name) || this.symbolTable.has(key)) {
      this.errors.push({
        line,
        column,
        message: `Duplicate declaration: '${name}' (${kind}) is already defined in scope '${this.currentScope}'.`,
        type: 'SEMANTIC',
        severity: 'error',
      });
      return false;
    }
    this.symbolTable.set(name, { name, kind, scope: this.currentScope, line, column });
    return true;
  }

  private checkDomain(allowedTypes: string[], constructName: string, line: number): boolean {
    if (!allowedTypes.includes(this.diagramType)) {
      this.errors.push({
        line,
        column: 1,
        message: `Domain Error: '${constructName}' cannot be used inside a '${this.diagramType}' diagram.`,
        type: 'SEMANTIC',
        severity: 'error',
      });
      return false;
    }
    return true;
  }

  // --- Root Program ---
  public override visitProgram = (ctx: ProgramContext): void => {
    const rawType = ctx.diagramType().getText();
    this.diagramType = (
      ['state', 'flowchart', 'class', 'er', 'sequence'].includes(rawType) ? rawType : 'state'
    ) as DiagramKind;
    this.title = this.cleanStr(ctx._title?.text);

    // Initialize Mermaid header based on diagram type
    switch (this.diagramType) {
      case 'state':
        this.mermaidLines.push('stateDiagram-v2');
        break;
      case 'flowchart':
        this.mermaidLines.push(`flowchart ${this.direction}`);
        break;
      case 'class':
        this.mermaidLines.push('classDiagram');
        break;
      case 'er':
        this.mermaidLines.push('erDiagram');
        break;
      case 'sequence':
        this.mermaidLines.push('sequenceDiagram');
        break;
    }

    this.visitChildren(ctx);
    this.validatePostPasses();
  };

  // --- Compiler Directives (@direction, @autonumber) ---
  public override visitDirective = (ctx: DirectiveContext): void => {
    const text = ctx.getText();
    if (ctx._dir) {
      const rawDir = ctx._dir.text!;
      if (rawDir === 'TB' || rawDir === 'BT' || rawDir === 'LR' || rawDir === 'RL') {
        this.direction = rawDir;
      }
      if (this.diagramType === 'flowchart') {
        this.mermaidLines[0] = `flowchart ${this.direction}`;
      } else if (this.diagramType === 'state' || this.diagramType === 'class') {
        this.mermaidLines.push(`    direction ${this.direction}`);
      }
    } else if (text.includes('autonumber') && this.diagramType === 'sequence') {
      this.mermaidLines.push('    autonumber');
    }
  };

  // ==========================================
  // ENGINE 1: STATE MACHINE
  // ==========================================
  public override visitStateDecl = (ctx: StateDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['state'], 'state', line)) return;

    const name = ctx._name!.text!;
    this.declareSymbol(name, 'State', line, (ctx._name?.column ?? 0) + 1);

    const alias = this.cleanStr(ctx._alias?.text);
    if (alias) {
      this.mermaidLines.push(`    state "${alias}" as ${name}`);
    }

    const mod = ctx.stateModifier()?._mod?.text;
    if (mod === 'initial') {
      this.mermaidLines.push(`    [*] --> ${name}`);
    } else if (mod === 'final') {
      this.mermaidLines.push(`    ${name} --> [*]`);
    }

    const body = ctx.stateBody();
    if (body) {
      for (const b of body.stateBehavior()) {
        const phase = b._phase?.text;
        const action = this.cleanStr(b._action?.text);
        this.mermaidLines.push(`    ${name} : ${phase} / ${action}`);
      }
    }
  };

  public override visitCompositeStateDecl = (ctx: CompositeStateDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['state'], 'composite state', line)) return;

    const name = ctx._name!.text!;
    this.declareSymbol(name, 'CompositeState', line, (ctx._name?.column ?? 0) + 1);

    const prevScope = this.currentScope;
    this.currentScope = name;
    this.mermaidLines.push(`    state ${name} {`);
    this.visitChildren(ctx);
    this.mermaidLines.push(`    }`);
    this.currentScope = prevScope;
  };

  public override visitPseudoStateDecl = (ctx: PseudoStateDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['state'], 'pseudo-state', line)) return;

    const name = ctx._name!.text!;
    const kind = ctx._kind?.text ?? 'choice';
    this.declareSymbol(name, `PseudoState(${kind})`, line, (ctx._name?.column ?? 0) + 1);
    if (kind === 'choice' || kind === 'fork' || kind === 'join') {
      this.mermaidLines.push(`    state ${name} <<${kind}>>`);
    }
  };

  // ==========================================
  // ENGINE 2: FLOWCHART
  // ==========================================
  public override visitNodeDecl = (ctx: NodeDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['flowchart'], 'node', line)) return;

    const name = ctx._name!.text!;
    this.declareSymbol(name, 'FlowNode', line, (ctx._name?.column ?? 0) + 1);

    const shape = ctx.nodeShape()?._shape?.text ?? 'process';
    const label = this.cleanStr(ctx._label?.text) || name;

    const shapeMap: Record<string, string> = {
      process: `${name}["${label}"]`,
      decision: `${name}{"${label}"}`,
      io: `${name}[/"${label}"/]`,
      terminal: `${name}(["${label}"])`,
      database: `${name}[("${label}")]`,
      subroutine: `${name}[["${label}"]]`,
      circle: `${name}(("${label}"))`,
    };
    this.mermaidLines.push(`    ${shapeMap[shape] ?? shapeMap.process}`);
  };

  public override visitSubgraphDecl = (ctx: SubgraphDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['flowchart'], 'subgraph', line)) return;

    const name = ctx._name!.text!;
    const label = this.cleanStr(ctx._label?.text) || name;
    this.declareSymbol(name, 'Subgraph', line, (ctx._name?.column ?? 0) + 1);

    const prevScope = this.currentScope;
    this.currentScope = name;
    this.mermaidLines.push(`    subgraph ${name} ["${label}"]`);
    this.visitChildren(ctx);
    this.mermaidLines.push(`    end`);
    this.currentScope = prevScope;
  };

  public override visitConditionalFlow = (ctx: ConditionalFlowContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['flowchart'], 'branch', line)) return;

    const cond = ctx._conditionNode!.text!;
    const yesTarget = ctx._yesTarget!.text!;
    const noTarget = ctx._noTarget!.text!;
    const yesLabel = this.cleanStr(ctx._yesLabel?.text) || 'Yes';
    const noLabel = this.cleanStr(ctx._noLabel?.text) || 'No';

    for (const ref of [cond, yesTarget, noTarget]) {
      if (!this.symbolTable.has(ref)) {
        this.errors.push({
          line,
          column: 1,
          message: `Undeclared node '${ref}' in branch statement.`,
          type: 'SEMANTIC',
          severity: 'error',
        });
      }
    }

    this.mermaidLines.push(`    ${cond} -->|"${yesLabel}"| ${yesTarget}`);
    this.mermaidLines.push(`    ${cond} -->|"${noLabel}"| ${noTarget}`);
  };

  // ==========================================
  // ENGINE 3: CLASS DIAGRAM
  // ==========================================
  public override visitPackageDecl = (ctx: PackageDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['class'], 'package', line)) return;

    const name = ctx._name!.text!;
    const prevScope = this.currentScope;
    this.currentScope = name;
    this.mermaidLines.push(`    namespace ${name} {`);
    this.visitChildren(ctx);
    this.mermaidLines.push(`    }`);
    this.currentScope = prevScope;
  };

  public override visitClassDecl = (ctx: ClassDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['class'], 'class', line)) return;

    const name = ctx._name!.text!;
    this.declareSymbol(name, ctx._isAbstract ? 'AbstractClass' : 'Class', line, (ctx._name?.column ?? 0) + 1);

    const prevScope = this.currentScope;
    this.currentScope = name;
    this.mermaidLines.push(`    class ${name} {`);
    if (ctx._isAbstract) {
      this.mermaidLines.push(`        <<abstract>>`);
    }
    this.visitChildren(ctx);
    this.mermaidLines.push(`    }`);
    this.currentScope = prevScope;

    if (ctx._parent) {
      const parent = ctx._parent.text!;
      this.inheritanceGraph.set(name, parent);
      this.mermaidLines.push(`    ${parent} <|-- ${name}`);
    }

    const ifaceList = ctx.ifaceList();
    if (ifaceList) {
      for (const idNode of ifaceList.ID()) {
        this.mermaidLines.push(`    ${idNode.getText()} <|.. ${name}`);
      }
    }
  };

  public override visitInterfaceDecl = (ctx: InterfaceDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['class'], 'interface', line)) return;

    const name = ctx._name!.text!;
    this.declareSymbol(name, 'Interface', line, (ctx._name?.column ?? 0) + 1);

    const prevScope = this.currentScope;
    this.currentScope = name;
    this.mermaidLines.push(`    class ${name} {`);
    this.mermaidLines.push(`        <<interface>>`);
    this.visitChildren(ctx);
    this.mermaidLines.push(`    }`);
    this.currentScope = prevScope;
  };

  public override visitEnumDecl = (ctx: EnumDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['class'], 'enum', line)) return;

    const name = ctx._name!.text!;
    this.declareSymbol(name, 'Enum', line, (ctx._name?.column ?? 0) + 1);

    this.mermaidLines.push(`    class ${name} {`);
    this.mermaidLines.push(`        <<enumeration>>`);
    for (const val of ctx.enumValue()) {
      this.mermaidLines.push(`        ${val.getText()}`);
    }
    this.mermaidLines.push(`    }`);
  };

  public override visitFieldDecl = (ctx: FieldDeclContext): void => {
    const vis = ctx.visibility()?.getText() ?? '+';
    const type = ctx._fieldType?.getText() ?? 'any';
    const name = ctx._name!.text!;
    const line = ctx.start?.line ?? 1;
    this.declareSymbol(`${this.currentScope}.${name}`, 'Field', line, 1);
    this.mermaidLines.push(`        ${vis}${type} ${name}`);
  };

  public override visitMethodDecl = (ctx: MethodDeclContext): void => {
    const vis = ctx.visibility()?.getText() ?? '+';
    const name = ctx._name!.text!;
    const ret = ctx._returnType?.getText() ?? 'void';
    const params = ctx.paramList()?.param().map((p) => `${p._paramType?.getText()} ${p._name?.text}`).join(', ') ?? '';
    this.mermaidLines.push(`        ${vis}${name}(${params}) ${ret}`);
  };

  public override visitClassRelation = (ctx: ClassRelationContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['class'], 'class relationship', line)) return;

    const left = ctx._left!.text!;
    const right = ctx._right!.text!;
    const arrow = ctx._relType!.getText();
    const lMult = ctx._leftMult ? ` "${this.cleanStr(ctx._leftMult.text)}" ` : ' ';
    const rMult = ctx._rightMult ? ` "${this.cleanStr(ctx._rightMult.text)}" ` : ' ';
    const label = ctx._label ? ` : ${this.cleanStr(ctx._label.text)}` : '';

    for (const cls of [left, right]) {
      if (!this.symbolTable.has(cls)) {
        this.errors.push({
          line,
          column: 1,
          message: `Undeclared class or interface '${cls}' in relationship.`,
          type: 'SEMANTIC',
          severity: 'error',
        });
      }
    }

    this.mermaidLines.push(`    ${left}${lMult}${arrow}${rMult}${right}${label}`);
  };

  // ==========================================
  // ENGINE 4: ER DIAGRAM
  // ==========================================
  public override visitEntityDecl = (ctx: EntityDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['er'], 'entity', line)) return;

    const name = ctx._name!.text!;
    this.declareSymbol(name, 'Entity', line, (ctx._name?.column ?? 0) + 1);

    this.mermaidLines.push(`    ${name} {`);
    let hasPk = false;

    for (const attr of ctx.erAttribute()) {
      const aType = attr._attrType?.getText().replace(/\(.+\)/, '') ?? 'string';
      const aName = attr._name!.text!;
      const constraints = attr.erConstraints()?.erConstraint().map((c) => c.getText()) ?? [];
      const keyTag = constraints.includes('pk') ? ' PK' : constraints.some((c) => c.startsWith('fk')) ? ' FK' : '';
      if (constraints.includes('pk')) hasPk = true;

      const comment = attr._comment ? ` "${this.cleanStr(attr._comment.text)}"` : '';
      this.mermaidLines.push(`        ${aType} ${aName}${keyTag}${comment}`);
    }

    if (ctx.erAttribute().length > 0 && !hasPk) {
      this.errors.push({
        line,
        column: 1,
        message: `Entity '${name}' is missing a Primary Key attribute ('[pk]').`,
        type: 'SEMANTIC',
        severity: 'error',
      });
    }

    this.mermaidLines.push(`    }`);
  };

  public override visitErRelation = (ctx: ErRelationContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['er'], 'ER relationship', line)) return;

    const left = ctx._left!.text!;
    const right = ctx._right!.text!;
    const card = ctx._cardinality!.getText();
    const label = this.cleanStr(ctx._label?.text) || 'relates';

    for (const ent of [left, right]) {
      if (!this.symbolTable.has(ent)) {
        this.errors.push({
          line,
          column: 1,
          message: `Undeclared entity '${ent}' in ER relationship.`,
          type: 'SEMANTIC',
          severity: 'error',
        });
      }
    }

    this.mermaidLines.push(`    ${left} ${card} ${right} : "${label}"`);
  };

  // ==========================================
  // ENGINE 5: SEQUENCE DIAGRAM
  // ==========================================
  public override visitParticipantDecl = (ctx: ParticipantDeclContext): void => {
    const line = ctx.start?.line ?? 1;
    if (!this.checkDomain(['sequence'], 'participant/actor', line)) return;

    const role = ctx._role?.getText() === 'actor' ? 'actor' : 'participant';
    const name = ctx._name!.text!;
    const alias = this.cleanStr(ctx._alias?.text);
    this.declareSymbol(name, `Sequence(${role})`, line, (ctx._name?.column ?? 0) + 1);

    if (alias) {
      this.mermaidLines.push(`    ${role} ${name} as ${alias}`);
    } else {
      this.mermaidLines.push(`    ${role} ${name}`);
    }
  };

  public override visitActivationStmt = (ctx: ActivationStmtContext): void => {
    const action = ctx._action!.text!;
    const target = ctx._target!.text!;
    this.mermaidLines.push(`    ${action} ${target}`);
  };

  public override visitLoopBlock = (ctx: LoopBlockContext): void => {
    const cond = this.cleanStr(ctx._condition?.text);
    this.mermaidLines.push(`    loop ${cond}`);
    this.visitChildren(ctx);
    this.mermaidLines.push(`    end`);
  };

  public override visitOptBlock = (ctx: OptBlockContext): void => {
    const cond = this.cleanStr(ctx._condition?.text);
    this.mermaidLines.push(`    opt ${cond}`);
    this.visitChildren(ctx);
    this.mermaidLines.push(`    end`);
  };

  public override visitAltBlock = (ctx: AltBlockContext): void => {
    const cond = this.cleanStr(ctx._condition?.text);
    this.mermaidLines.push(`    alt ${cond}`);
    for (const stmt of ctx.sequenceInnerStatement()) {
      this.visit(stmt);
    }
    for (const eb of ctx.elseBranch()) {
      const elseCond = this.cleanStr(eb._condition?.text);
      this.mermaidLines.push(`    else ${elseCond}`);
      for (const stmt of eb.sequenceInnerStatement()) {
        this.visit(stmt);
      }
    }
    this.mermaidLines.push(`    end`);
  };

  // ==========================================
  // SHARED TRANSITIONS & NOTES
  // ==========================================
  public override visitCommonTransition = (ctx: CommonTransitionContext): void => {
    const line = ctx.start?.line ?? 1;
    const from = ctx._from_!.getText();
    const to = ctx._to!.getText();
    const arrow = ctx._arrow!.getText();
    const guard = ctx._guard ? `[${ctx._guard.getText()}]` : '';
    const label = this.cleanStr(ctx._label?.text);
    const effect = this.cleanStr(ctx._effect?.text);

    for (const endpoint of [from, to]) {
      if (endpoint !== '[*]' && !this.symbolTable.has(endpoint)) {
        this.errors.push({
          line,
          column: 1,
          message: `Undeclared identifier '${endpoint}' in transition.`,
          type: 'SEMANTIC',
          severity: 'error',
        });
      }
    }

    const fullLabel = [guard, label, effect ? `/ ${effect}` : ''].filter(Boolean).join(' ');

    if (this.diagramType === 'state') {
      this.mermaidLines.push(`    ${from} --> ${to}${fullLabel ? ` : ${fullLabel}` : ''}`);
    } else if (this.diagramType === 'flowchart') {
      const fArrow = arrow === '-->' ? '-.->' : '-->';
      this.mermaidLines.push(`    ${from} ${fArrow}${fullLabel ? `|"${fullLabel}"|` : ''} ${to}`);
    } else if (this.diagramType === 'sequence') {
      const sArrow = arrow === '-->' ? '-->>' : arrow === '->' ? '->>' : arrow;
      this.mermaidLines.push(`    ${from}${sArrow}${to}: ${fullLabel || 'message'}`);
    }
  };

  public override visitNoteStatement = (ctx: NoteStatementContext): void => {
    const pos = ctx.notePosition().getText().replace('of', ' of ');
    const target = ctx._target!.text!;
    const text = this.cleanStr(ctx._text?.text);
    this.mermaidLines.push(`     note ${pos} ${target} : ${text}`);
  };

  // --- Post-Pass Global Semantic Validations (Circular Inheritance Check) ---
  private validatePostPasses(): void {
    for (const [child, parent] of this.inheritanceGraph.entries()) {
      if (!this.symbolTable.has(parent)) {
        this.errors.push({
          line: 1,
          column: 1,
          message: `Class '${child}' extends undeclared class '${parent}'.`,
          type: 'SEMANTIC',
          severity: 'error',
        });
      }
      // Detect cycle (A -> B -> A)
      const visited = new Set<string>([child]);
      let curr: string | undefined = parent;
      while (curr) {
        if (visited.has(curr)) {
          this.errors.push({
            line: 1,
            column: 1,
            message: `Circular inheritance detected involving class '${child}'.`,
            type: 'SEMANTIC',
          severity: 'error',
          });
          break;
        }
        visited.add(curr);
        curr = this.inheritanceGraph.get(curr);
      }
    }
  }
}

// =========================================================
// 3. MAIN COMPILER PIPELINE ENTRYPOINT
// =========================================================
export function compileDSL(sourceCode: string): CompilationResult {
  const errorListener = new SyntaxErrorListener();

  const inputStream = CharStream.fromString(sourceCode);
  const lexer = new DiagramDSLLexer(inputStream);
  lexer.removeErrorListeners();
  lexer.addErrorListener(errorListener);

  const tokenStream = new CommonTokenStream(lexer);
  const parser = new DiagramDSLParser(tokenStream);
  parser.removeErrorListeners();
  parser.addErrorListener(errorListener);

  const tree = parser.program();
  const parseTreeString = tree.toStringTree(parser.ruleNames, parser);

  const visitor = new SemanticCompilerVisitor();
  if (errorListener.errors.length === 0) {
    visitor.visit(tree);
  }

  const allDiagnostics = [...errorListener.errors, ...visitor.errors];

  return {
    success: allDiagnostics.every((d) => d.severity !== 'error'),
    diagramType: visitor.diagramType,
    diagramIR: {
      diagramType: visitor.diagramType,
      title: visitor.title,
      direction: visitor.direction,
      theme: 'default',
      nodes: [],
      edges: [],
      groups: [],
    },
    parseTreeRoot: {
      name: 'program',
      kind: 'rule',
      text: parseTreeString,
      children: [],
    },
    diagnostics: allDiagnostics,
    symbolTable: Array.from(visitor.symbolTable.values()),
    logicFacts: [],
  };
}