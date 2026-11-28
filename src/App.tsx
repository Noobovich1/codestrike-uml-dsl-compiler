import { useEffect, useRef, useState } from 'react';
import Editor, { type OnMount } from '@monaco-editor/react';
import mermaid from 'mermaid';
import { compileDSL } from './compiler/compiler';
import type { CompilationResult } from './compiler/ast';

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
});

const EXAMPLES: Record<string, string> = {
  state: `// 1. STATE MACHINE (with Guards, Actions & Composite States)
diagram state "OrderLifecycle" {
    @direction TB

    state Idle as "Idle / Cart" [initial]
    state Paid {
        entry / "chargeCard()"
        exit / "logTransaction()"
    }
    composite state Fulfillment {
        state Packing
        state Shipped
        Packing -> Shipped : "dispatch"
    }
    state Cancelled [final]

    Idle -> Paid [total > 0 && verified == true] : "checkout" / "sendReceipt()"
    Idle -> Cancelled : "cancelOrder"
    Paid -> Fulfillment : "startFulfillment"
}`,

  flowchart: `// 2. FLOWCHART (with Subgraphs, Shapes & Structured Branching)
diagram flowchart "AuthenticationFlow" {
    @direction TB

    node Start [terminal] "User Opens App"
    subgraph AuthService "Authentication Service" {
        node Input [io] "Enter Credentials"
        node CheckDB [database] "Query User DB"
        node IsValid [decision] "Valid Password?"
    }
    node Dashboard [process] "Load Dashboard"
    node Lockout [terminal] "Account Warning"

    Start -> Input
    Input -> CheckDB : "POST /login"
    CheckDB -> IsValid

    branch IsValid {
        yes -> Dashboard : "200 OK"
        no  -> Lockout   : "401 Unauthorized"
    }
}`,

  class: `// 3. UML CLASS DIAGRAM (with Inheritance, Interfaces, Generics & Multiplicities)
diagram class "ECommerceDomain" {
    interface Auditable {
        + getCreatedAt() : String
    }

    abstract class BaseUser implements Auditable {
        # String id
        + String email
        + login(String password) : Boolean
    }

    class Customer extends BaseUser {
        + List<Order> orders
        + placeOrder() : Void
    }

    class Order {
        + int orderId
        + float totalAmount
    }

    enum OrderStatus {
        PENDING, PAID, SHIPPED
    }

    Customer "1" *-- "0..*" Order : "places"
    Order --> OrderStatus : "has"
}`,

  er: `// 4. ENTITY-RELATIONSHIP (ER) DIAGRAM (with PK, FK & Cardinalities)
diagram er "StoreDatabaseSchema" {
    entity Customer {
        int id [pk, auto] "Primary Key"
        varchar(100) email [unique, notnull]
        string full_name
    }

    entity Order {
        int id [pk]
        int customer_id [fk -> Customer.id]
        float total_price
    }

    entity Product {
        int id [pk]
        string title
        float price
    }

    Customer ||--o{ Order : "places"
    Order }o--o{ Product : "contains"
}`,

  sequence: `// 5. SEQUENCE DIAGRAM (with Alt/Else, Loop, Activations & Autonumber)
diagram sequence "PaymentGateway" {
    @autonumber

    actor Client as "Web Client"
    participant API as "API Gateway"
    database DB as "Orders DB"

    Client -> API : "POST /checkout"
    activate API
    API -> DB : "INSERT Order"
    DB --> API : "order_id"

    alt "Payment Approved" {
        API --> Client : "200 OK (Receipt)"
    } else "Payment Declined" {
        API --> Client : "402 Payment Required"
    }

    deactivate API
}`,
};

export default function App() {
  const [activePreset, setActivePreset] = useState<string>('state');
  const [code, setCode] = useState<string>(EXAMPLES.state);
  const [result, setResult] = useState<CompilationResult>(() => compileDSL(EXAMPLES.state));
  const [svgContent, setSvgContent] = useState<string>('');
  const [rightTab, setRightTab] = useState<'diagram' | 'parsetree' | 'ir'>('diagram');

  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const monacoRef = useRef<Parameters<OnMount>[1] | null>(null);

  useEffect(() => {
    const compiled = compileDSL(code);
    setResult(compiled);

    if (editorRef.current && monacoRef.current) {
      const model = editorRef.current.getModel();
      if (model) {
        const markers = compiled.errors.map((err) => ({
          startLineNumber: err.line,
          startColumn: err.column,
          endLineNumber: err.line,
          endColumn: err.column + 10,
          message: `[${err.type}] ${err.message}`,
          severity: monacoRef.current!.MarkerSeverity.Error,
        }));
        monacoRef.current.editor.setModelMarkers(model, 'dsl-compiler', markers);
      }
    }

    if (compiled.success && compiled.mermaidCode) {
      const renderDiagram = async () => {
        try {
          const id = 'mermaid-svg-' + Date.now();
          const { svg } = await mermaid.render(id, compiled.mermaidCode);
          setSvgContent(svg);
        } catch (e) {
          console.error('Mermaid render error:', e);
        }
      };
      renderDiagram();
    }
  }, [code]);

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
  };

  const loadPreset = (key: string) => {
    setActivePreset(key);
    setCode(EXAMPLES[key]);
  };

  const downloadSVG = () => {
    if (!svgContent) return;
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.diagramType}-diagram.svg`;
    a.click();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', fontFamily: 'Inter, system-ui, sans-serif', background: '#0f172a', color: '#f8fafc' }}>
      {/* Top Navbar with 5 Diagram Presets */}
      <header style={{ padding: '10px 20px', background: '#1e293b', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontWeight: 800, fontSize: '17px', color: '#38bdf8' }}>
            UML-DSL Compiler
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            {(['state', 'flowchart', 'class', 'er', 'sequence'] as const).map((type) => (
              <button
                key={type}
                onClick={() => loadPreset(type)}
                style={{
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  borderRadius: '6px',
                  border: '1px solid #475569',
                  cursor: 'pointer',
                  background: activePreset === type ? '#0284c7' : '#334155',
                  color: '#f8fafc',
                }}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={downloadSVG}
            style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '6px', border: '1px solid #475569', background: '#334155', color: '#f8fafc', cursor: 'pointer' }}
          >
            Export SVG
          </button>
          <div style={{ fontSize: '13px', fontWeight: 600, padding: '5px 12px', borderRadius: '999px', background: result.success ? '#065f46' : '#7f1d1d' }}>
            {result.success ? '✓ Compiled Cleanly' : `✗ ${result.errors.length} Error(s)`}
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left Side: Monaco Editor + Diagnostics + Symbol Table */}
        <div style={{ width: '50%', display: 'flex', flexDirection: 'column', borderRight: '1px solid #334155' }}>
          <div style={{ flex: 1 }}>
            <Editor
              height="100%"
              defaultLanguage="java"
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val || '')}
              onMount={handleEditorDidMount}
              options={{ fontSize: 13.5, minimap: { enabled: false }, scrollBeyondLastLine: false }}
            />
          </div>

          {/* Bottom Compiler Diagnostics & Symbol Table */}
          <div style={{ height: '210px', background: '#1e293b', borderTop: '1px solid #334155', display: 'flex' }}>
            <div style={{ flex: 1, padding: '12px', overflowY: 'auto', borderRight: '1px solid #334155' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#94a3b8', marginBottom: '8px' }}>
                Compiler Diagnostics ({result.errors.length})
              </div>
              {result.errors.length === 0 ? (
                <div style={{ color: '#4ade80', fontSize: '13px' }}>✓ Lexical, Syntax, and Semantic checks passed.</div>
              ) : (
                result.errors.map((err, i) => (
                  <div key={i} style={{ color: '#f87171', fontSize: '12.5px', marginBottom: '6px', fontFamily: 'monospace' }}>
                    [{err.type}] Ln {err.line}, Col {err.column}: {err.message}
                  </div>
                ))
              )}
            </div>

            <div style={{ width: '45%', padding: '12px', overflowY: 'auto' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#94a3b8', marginBottom: '8px' }}>
                Symbol Table ({result.symbolTable.length} Entries)
              </div>
              {result.symbolTable.map((sym, i) => (
                <div key={i} style={{ fontSize: '12px', fontFamily: 'monospace', color: '#38bdf8', marginBottom: '4px' }}>
                  <strong>{sym.name}</strong> <span style={{ color: '#cbd5e1' }}>[{sym.kind}]</span>{' '}
                  <span style={{ color: '#64748b' }}>(scope: {sym.scope}, ln {sym.line})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Live Diagram / Parse Tree / Target IR Tabs */}
        <div style={{ width: '50%', display: 'flex', flexDirection: 'column', background: '#f8fafc', color: '#0f172a' }}>
          {/* Right Panel Tabs */}
          <div style={{ display: 'flex', gap: '4px', padding: '8px 16px', background: '#e2e8f0', borderBottom: '1px solid #cbd5e1' }}>
            {([
              ['diagram', 'Rendered Diagram (SVG)'],
              ['parsetree', 'ANTLR Parse Tree (AST)'],
              ['ir', 'Target Code (Mermaid IR)'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setRightTab(key)}
                style={{
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: 600,
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  background: rightTab === key ? '#0f172a' : 'transparent',
                  color: rightTab === key ? '#f8fafc' : '#475569',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div style={{ flex: 1, overflow: 'auto', padding: '20px', display: 'flex', alignItems: rightTab === 'diagram' ? 'center' : 'flex-start', justifyContent: rightTab === 'diagram' ? 'center' : 'flex-start' }}>
            {rightTab === 'diagram' && (
              svgContent ? (
                <div dangerouslySetInnerHTML={{ __html: svgContent }} />
              ) : (
                <div style={{ color: '#64748b' }}>Fix compiler errors to render diagram</div>
              )
            )}

            {rightTab === 'parsetree' && (
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontFamily: 'monospace', fontSize: '12.5px', color: '#0f172a', background: '#f1f5f9', padding: '16px', borderRadius: '8px', width: '100%' }}>
                {result.parseTree}
              </pre>
            )}

            {rightTab === 'ir' && (
              <pre style={{ margin: 0, fontFamily: 'monospace', fontSize: '13px', color: '#0f172a', background: '#f1f5f9', padding: '16px', borderRadius: '8px', width: '100%' }}>
                {result.mermaidCode}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}