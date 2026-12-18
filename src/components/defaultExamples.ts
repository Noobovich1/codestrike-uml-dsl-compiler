import type { ExampleCase } from '../examples/types';

/**
 * Temporary fallback valid presets for Flowchart and Statechart until
 * `src/examples/stateFlowExamples.ts` lands from `feature/grammar-graph-layout` (Phase B2).
 */
export const FALLBACK_FLOW_STATE_EXAMPLES: readonly ExampleCase[] = [
  {
    id: 'valid-flowchart',
    title: 'Flowchart — Login Check',
    diagramType: 'flowchart',
    category: 'valid',
    description: 'Flowchart with group container, decision branches, and inline styles.',
    code: `flowchart "LoginCheck" TB theme default
  start Start "Open App"
  input Creds "Enter Email & Password"

  group Auth "Auth Service"
    decide Check "Valid Password?"
    step Home "Open Dashboard" style fill "#bbf", stroke "#333"
    stop Error "Show Error"
  end

  Start -> Creds
  Creds -> Check
  Check -[yes]-> Home : "Success"
  Check -[no]-> Error : "Denied"`,
  },
  {
    id: 'valid-state',
    title: 'Statechart — Order Lifecycle',
    diagramType: 'state',
    category: 'valid',
    description: 'State machine with composite states, guards, actions, and notes.',
    code: `statechart "OrderLifecycle" TB
  initial Idle "Idle / Cart"
  state Paid
    entry "chargeCard()"
    exit "logTransaction()"
  end

  composite Fulfillment "Fulfillment"
    history LastStep
    state Packing
    state Shipped
    Packing -> Shipped : "dispatched"
  end

  choice CheckStock
  final Cancelled

  Idle -> Paid if total > 0 and verified == true : "checkout" do "sendReceipt()"
  Paid -> CheckStock : "verify"
  CheckStock -> Fulfillment if inStock == true : "available"
  CheckStock -> Cancelled if inStock == false : "out of stock"
  note right of Paid : "Payment verified via gateway"`,
  },
];
