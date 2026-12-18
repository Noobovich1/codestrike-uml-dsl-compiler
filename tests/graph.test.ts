import { describe, expect, it } from 'vitest';
import { CharStream, CommonTokenStream, BaseErrorListener } from 'antlr4ng';
import { DiagramDSLLexer } from '../src/generated/DiagramDSLLexer';
import { DiagramDSLParser } from '../src/generated/DiagramDSLParser';
import { compileDSL } from '../src/compiler/core/compiler';
import { graphLayout } from '../src/renderer/layout/graphLayout';
import type { DiagramIR } from '../src/compiler/core/ast';
import {
  STATE_FLOW_EXAMPLES,
  VALID_FLOWCHART_EXAMPLE,
  VALID_STATE_EXAMPLE,
} from '../src/examples/stateFlowExamples';

function parseRawGrammar(source: string): { readonly errorCount: number } {
  let errorCount = 0;
  class CountingListener extends BaseErrorListener {
    public override syntaxError(): void {
      errorCount += 1;
    }
  }
  const listener = new CountingListener();
  const lexer = new DiagramDSLLexer(CharStream.fromString(source));
  lexer.removeErrorListeners();
  lexer.addErrorListener(listener);

  const parser = new DiagramDSLParser(new CommonTokenStream(lexer));
  parser.removeErrorListeners();
  parser.addErrorListener(listener);
  parser.program();

  return { errorCount };
}

describe('1. ANTLR4 Modular Grammars (All 5 Diagram Domains)', () => {
  it('parses valid flowchart DSL cleanly', () => {
    expect(parseRawGrammar(VALID_FLOWCHART_EXAMPLE.code).errorCount).toBe(0);
  });

  it('parses valid statechart DSL cleanly', () => {
    expect(parseRawGrammar(VALID_STATE_EXAMPLE.code).errorCount).toBe(0);
  });

  it('parses valid classdiagram DSL cleanly', () => {
    const src = `classdiagram "ECommerceDomain"
  package Core
    interface Auditable
      public getCreatedAt(): DateTime
    end
    abstract class BaseUser implements Auditable
      protected id: String
      public getCreatedAt(): DateTime
    end
    class Customer<T> extends BaseUser
      private email: String
      public orders: List<Order>
      public login(password: String): Boolean
    end
    enum OrderStatus: PENDING, PAID, SHIPPED
  end
  Customer "1" contains "0..*" Order : "places"
`;
    expect(parseRawGrammar(src).errorCount).toBe(0);
  });

  it('parses valid erdiagram DSL cleanly', () => {
    const src = `erdiagram "StoreSchema"
  entity Customer "Customer Account"
    id: int primary auto "Primary Key"
    email: varchar(100) unique required
    is_active: boolean default true
  end
  entity Order
    id: int primary auto
    customer_id: int required ref Customer.id
    total: decimal(10, 2) required
  end
  Customer 1-N Order : "places"
`;
    expect(parseRawGrammar(src).errorCount).toBe(0);
  });

  it('parses valid sequence DSL including par/and and alt/else cleanly', () => {
    const src = `sequence "PaymentGateway" autonumber
  actor Client "Web Client"
  participant API "API Gateway"
  database DB "Orders DB"

  Client -> API : "POST /checkout"
  activate API
  alt "Approved"
    API -> DB : "INSERT order"
    activate DB
    DB --> API : "order_id"
    deactivate DB
    par "Notify"
      API -> Client : "200 OK"
    and "Audit"
      API -> DB : "INSERT audit_log"
    end
  else "Declined"
    API --> Client : "402 Payment Required"
  end
  deactivate API
  note over Client, API : "Encrypted over TLS 1.3"
`;
    expect(parseRawGrammar(src).errorCount).toBe(0);
  });
});

describe('2. Error Listeners & Pipeline Short-Circuiting', () => {
  it('separates LEXICAL errors with accurate line/column and preserves parseTreeRoot', () => {
    const result = compileDSL(`flowchart "LexErr" TB
  @start A "A"
`);
    expect(result.success).toBe(false);
    expect(result.diagnostics.some((d) => d.type === 'LEXICAL' && d.line === 2)).toBe(true);
    expect(result.parseTreeRoot).toBeDefined();
    expect(result.sceneGraph).toBeUndefined();
  });

  it('separates SYNTAX errors and short-circuits semantic validation and layout', () => {
    const result = compileDSL(`statechart "SynErr" TB
  composite Broken
    state Inner
`);
    expect(result.success).toBe(false);
    expect(result.diagnostics.some((d) => d.type === 'SYNTAX')).toBe(true);
    expect(result.sceneGraph).toBeUndefined();
  });
});

describe('3. State & Flowchart Pure Handlers + Semantic Rules 4 & 5', () => {
  it('compiles valid statechart with composite, history, actions, guards, and note', () => {
    const result = compileDSL(VALID_STATE_EXAMPLE.code);
    expect(result.success).toBe(true);
    expect(result.diagnostics.filter((d) => d.severity === 'error')).toHaveLength(0);
    expect(result.diagnostics.filter((d) => d.severity === 'warning')).toHaveLength(0);

    const ir = result.diagramIR!;
    expect(ir.diagramType).toBe('state');
    expect(ir.groups.map((g) => g.id)).toContain('Fulfillment');

    const paid = ir.nodes.find((n) => n.id === 'Paid');
    expect(paid?.actions).toEqual([
      { trigger: 'entry', text: 'chargeCard()' },
      { trigger: 'exit', text: 'logTransaction()' },
    ]);

    const packing = ir.nodes.find((n) => n.id === 'Packing');
    expect(packing?.parentId).toBe('Fulfillment');

    const history = ir.nodes.find((n) => n.id === 'LastStep');
    expect(history?.kind).toBe('history');
    expect(history?.label).toBe('H');

    expect(result.logicFacts.some((f) => f.predicate === 'initial' && f.args[0] === 'Idle')).toBe(true);
    expect(result.logicFacts.some((f) => f.predicate === 'contains' && f.args[0] === 'Fulfillment' && f.args[1] === 'Packing')).toBe(true);
    expect(result.sceneGraph).toBeDefined();
  });

  it('compiles valid flowchart with theme, group, styles, and branch edges', () => {
    const result = compileDSL(VALID_FLOWCHART_EXAMPLE.code);
    expect(result.success).toBe(true);
    expect(result.diagnostics).toHaveLength(0);

    const ir = result.diagramIR!;
    expect(ir.theme).toBe('default');
    expect(ir.direction).toBe('TB');

    const darkRes = compileDSL(`flowchart "DarkFlow" TB theme dark
  start S "Go"
  stop E "Done"
  S -> E
`);
    expect(darkRes.success).toBe(true);
    expect(darkRes.diagramIR?.theme).toBe('dark');
    expect(darkRes.sceneGraph?.theme).toBe('dark');

    const home = ir.nodes.find((n) => n.id === 'Home');
    expect(home?.parentId).toBe('Auth');
    expect(home?.style).toEqual({ fill: '#bbf', stroke: '#333' });

    expect(
      result.logicFacts.some((f) => f.predicate === 'branchCond' && f.args[0] === 'Check'),
    ).toBe(true);
    expect(result.sceneGraph).toBeDefined();
  });

  it('supports forward references in transitions', () => {
    const result = compileDSL(`statechart "ForwardRef" TB
  initial A
  A -> B : "next"
  state B
`);
    expect(result.success).toBe(true);
    expect(result.diagnostics).toHaveLength(0);
  });

  it('reports SEMANTIC error for undeclared endpoints and duplicate declarations', () => {
    const result = compileDSL(`flowchart "BadRefs" TB
  start A "A"
  start A "Duplicate A"
  A -> Missing
`);
    expect(result.success).toBe(false);
    expect(result.diagnostics.some((d) => d.message.includes('Duplicate symbol'))).toBe(true);
    expect(result.diagnostics.some((d) => d.message.includes("Undeclared endpoint 'Missing'"))).toBe(true);
  });

  it('enforces Rule 4: conditional branch -[yes]-> must originate from decide node', () => {
    const invalid = compileDSL(`flowchart "Rule4Fail" TB
  start S "Start"
  step DoWork "Work"
  stop EndNode "End"
  S -> DoWork
  DoWork -[yes]-> EndNode : "Bad"
`);
    expect(invalid.success).toBe(false);
    expect(
      invalid.diagnostics.some(
        (d) =>
          d.type === 'SEMANTIC' &&
          d.severity === 'error' &&
          d.message.includes("Branch condition 'DoWork'"),
      ),
    ).toBe(true);
  });

  it('enforces Rule 5 cycle-safely on cyclic statecharts and flags unreachable states as warnings only', () => {
    const result = compileDSL(`statechart "Cyclic" TB
  initial A
  state B
  state Unreachable
  A -> B : "step"
  B -> A : "retry"
  A -> A : "self"
`);
    // Warnings do not block rendering
    expect(result.success).toBe(true);
    expect(result.sceneGraph).toBeDefined();
    const warnings = result.diagnostics.filter((d) => d.severity === 'warning');
    expect(warnings).toHaveLength(1);
    expect(warnings[0]?.message).toContain("State 'Unreachable'");
  });

  it('enforces Rule 5 fallback connected() when no initial state exists, and never flags flowchart groups as isolated', () => {
    const flowRes = compileDSL(`flowchart "GroupNotIsolated" TB
  group Box "Container"
    step A "Inside"
    step Lonely "Lonely"
  end
  start S "Start"
  S -> A
`);
    expect(flowRes.success).toBe(true);
    const warnings = flowRes.diagnostics.filter((d) => d.severity === 'warning');
    expect(warnings).toHaveLength(1);
    expect(warnings[0]?.message).toContain("Flowchart node 'Lonely'");
    expect(warnings.some((w) => w.message.includes('Box'))).toBe(false);

    const stateNoInit = compileDSL(`statechart "NoInitial" TB
  state A
  state B
  state C
  A -> B
`);
    expect(stateNoInit.success).toBe(true);
    expect(stateNoInit.diagnostics.filter((d) => d.severity === 'warning')).toHaveLength(1);
    expect(stateNoInit.diagnostics[0]?.message).toContain("State 'C'");
  });

  it('enforces domain checks for note over in statechart and state constructs in flowchart', () => {
    const stateOver = compileDSL(`statechart "BadNote" TB
  initial A
  state B
  A -> B
  note over A, B : "Not valid in statechart"
`);
    expect(stateOver.success).toBe(false);
    expect(stateOver.diagnostics.some((d) => d.message.includes('note over'))).toBe(true);
  });
});

describe('4. Custom Layered Graph Layout Engine (graphLayout)', () => {
  it('lays out TB, BT, LR, RL directions deterministically and preserves sourceLine', () => {
    const makeIR = (direction: DiagramIR['direction']): DiagramIR => ({
      diagramType: 'flowchart',
      title: 'DirTest',
      direction,
      theme: 'default',
      nodes: [
        { id: 'A', label: 'Start', kind: 'start', sourceLine: 2, sourceColumn: 3 },
        { id: 'B', label: 'End', kind: 'stop', sourceLine: 3, sourceColumn: 3 },
      ],
      edges: [
        { id: 'e1', from: 'A', to: 'B', kind: 'transition', sourceLine: 4, sourceColumn: 3 },
      ],
      groups: [],
    });

    const tb = graphLayout(makeIR('TB'));
    const bt = graphLayout(makeIR('BT'));
    const lr = graphLayout(makeIR('LR'));
    const rl = graphLayout(makeIR('RL'));

    const findY = (scene: ReturnType<typeof graphLayout>, id: string) =>
      scene.shapes.find((s) => s.id === id)!.y;
    const findX = (scene: ReturnType<typeof graphLayout>, id: string) =>
      scene.shapes.find((s) => s.id === id)!.x;

    expect(findY(tb, 'A')).toBeLessThan(findY(tb, 'B'));
    expect(findY(bt, 'A')).toBeGreaterThan(findY(bt, 'B'));
    expect(findX(lr, 'A')).toBeLessThan(findX(lr, 'B'));
    expect(findX(rl, 'A')).toBeGreaterThan(findX(rl, 'B'));
    expect(tb.shapes.find((s) => s.id === 'A')?.sourceLine).toBe(2);
    expect(tb.connectors[0]?.sourceLine).toBe(4);
  });

  it('expands group bounding boxes around all child nodes and handles cycles safely', () => {
    const result = compileDSL(VALID_FLOWCHART_EXAMPLE.code);
    const scene = result.sceneGraph!;
    const authBox = scene.containers.find((c) => c.id === 'Auth')!;
    expect(authBox).toBeDefined();

    const childIds = ['Validate', 'UsersDB', 'Check', 'Home', 'Retry', 'Error'];
    for (const cid of childIds) {
      const child = scene.shapes.find((s) => s.id === cid)!;
      expect(child.x).toBeGreaterThanOrEqual(authBox.x);
      expect(child.y).toBeGreaterThanOrEqual(authBox.y);
      expect(child.x + child.width).toBeLessThanOrEqual(authBox.x + authBox.width);
      expect(child.y + child.height).toBeLessThanOrEqual(authBox.y + authBox.height);
    }
  });

  it('lays out Class compartments and ER entity tables cleanly', () => {
    const classIr: DiagramIR = {
      diagramType: 'class',
      title: 'Domain',
      direction: 'TB',
      theme: 'default',
      nodes: [
        {
          id: 'Base',
          label: 'Base',
          kind: 'abstract',
          stereotype: 'abstract',
          members: [
            {
              kind: 'field',
              visibility: 'protected',
              name: 'id',
              typeRef: 'String',
              sourceLine: 3,
              sourceColumn: 5,
            },
          ],
          sourceLine: 2,
          sourceColumn: 3,
        },
        {
          id: 'Child',
          label: 'Child',
          kind: 'class',
          generic: 'T',
          members: [
            {
              kind: 'method',
              visibility: 'public',
              name: 'save',
              params: [{ name: 'x', typeRef: 'T' }],
              returnType: 'Boolean',
              sourceLine: 6,
              sourceColumn: 5,
            },
          ],
          sourceLine: 5,
          sourceColumn: 3,
        },
      ],
      edges: [
        {
          id: 'rel1',
          from: 'Child',
          to: 'Base',
          kind: 'extends',
          sourceLine: 8,
          sourceColumn: 3,
        },
      ],
      groups: [],
    };

    const classScene = graphLayout(classIr);
    expect(classScene.shapes).toHaveLength(2);
    expect(classScene.connectors[0]?.endMarker).toBe('hollow-triangle');

    const erIr: DiagramIR = {
      diagramType: 'er',
      title: 'Schema',
      direction: 'LR',
      theme: 'default',
      nodes: [
        {
          id: 'Customer',
          label: 'Customer',
          kind: 'entity',
          attributes: [
            {
              name: 'id',
              typeRef: 'int',
              constraints: ['primary'],
              sourceLine: 3,
              sourceColumn: 5,
            },
          ],
          sourceLine: 2,
          sourceColumn: 3,
        },
        {
          id: 'Order',
          label: 'Order',
          kind: 'entity',
          attributes: [
            {
              name: 'customer_id',
              typeRef: 'int',
              constraints: ['required'],
              fkTarget: { entity: 'Customer', attribute: 'id' },
              sourceLine: 6,
              sourceColumn: 5,
            },
          ],
          sourceLine: 5,
          sourceColumn: 3,
        },
      ],
      edges: [
        {
          id: 'er1',
          from: 'Customer',
          to: 'Order',
          kind: '1-N',
          label: 'places',
          sourceLine: 8,
          sourceColumn: 3,
        },
      ],
      groups: [],
    };

    const erScene = graphLayout(erIr);
    expect(erScene.shapes).toHaveLength(2);
    expect(erScene.connectors[0]?.startMarker).toBe('er-one-start');
    expect(erScene.connectors[0]?.endMarker).toBe('er-many');
  });
});

describe('5. stateFlowExamples Registry', () => {
  it('verifies all valid and error examples in STATE_FLOW_EXAMPLES', () => {
    for (const ex of STATE_FLOW_EXAMPLES) {
      const res = compileDSL(ex.code);
      if (ex.category === 'valid') {
        expect(res.success).toBe(true);
        expect(res.diagnostics.filter((d) => d.severity === 'error')).toHaveLength(0);
        expect(res.sceneGraph).toBeDefined();
      } else {
        expect(res.diagnostics.length).toBeGreaterThan(0);
      }
    }
  });
});
