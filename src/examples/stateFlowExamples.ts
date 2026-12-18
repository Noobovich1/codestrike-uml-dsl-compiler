import type { ExampleCase } from './types';

export const VALID_STATE_EXAMPLE: ExampleCase = {
  id: 'valid-statechart-order',
  title: 'Statechart: Order Lifecycle',
  diagramType: 'state',
  category: 'valid',
  description:
    'Valid state machine with initial/final states, entry/exit actions, composite state with history, choice/fork/join pseudo-states, guards, and note.',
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
  fork Split
  join Merge
  final Cancelled

  Idle -> Paid if total > 0 and verified == true : "checkout" do "sendReceipt()"
  Paid -> CheckStock : "verify"
  CheckStock -> Fulfillment if inStock == true : "available"
  CheckStock -> Cancelled if inStock == false : "out of stock"
  Fulfillment -> Split
  Split -> Merge
  Merge -> Cancelled : "complete"
  note right of Paid : "Payment verified via gateway"
`,
};

export const VALID_FLOWCHART_EXAMPLE: ExampleCase = {
  id: 'valid-flowchart-login',
  title: 'Flowchart: Login Check',
  diagramType: 'flowchart',
  category: 'valid',
  description:
    'Valid flowchart with dark theme, group container, database/input/subroutine/circle shapes, custom styles, and conditional branch edges.',
  code: `flowchart "LoginCheck" TB theme dark
  start Start "Open App"
  input Creds "Enter Email & Password"

  group Auth "Auth Service"
    subroutine Validate "Sanitize Input"
    database UsersDB "Users Table"
    decide Check "Valid Password?"
    step Home "Open Dashboard" style fill "#bbf", stroke "#333"
    circle Retry "Loop"
    stop Error "Show Error"
  end

  Start -> Creds
  Creds -> Validate
  Validate -> UsersDB
  UsersDB -> Check
  Check -[yes]-> Home : "Success"
  Check -[no]-> Retry : "Try Again"
  Retry -> Creds
  Check -[locked]-> Error : "Locked"
`,
};

export const STATE_FLOW_ERROR_EXAMPLES: readonly ExampleCase[] = [
  {
    id: 'error-lexical-char',
    title: 'Error: Lexical Unexpected Character',
    diagramType: 'flowchart',
    category: 'error',
    description: 'Contains an unrecognized `@` symbol outside strings/comments.',
    code: `flowchart "BadLex" TB
  @start Start "Begin"
`,
  },
  {
    id: 'error-syntax-missing-end',
    title: 'Error: Syntax Missing end',
    diagramType: 'state',
    category: 'error',
    description: 'Composite state block is missing its closing `end` keyword.',
    code: `statechart "MissingEnd" TB
  composite SubFlow "Sub"
    state StepA
`,
  },
  {
    id: 'error-domain-mismatch',
    title: 'Error: Domain Mismatch',
    diagramType: 'flowchart',
    category: 'error',
    description: 'Uses `state` and `note over` constructs inside a flowchart diagram.',
    code: `flowchart "WrongDomain" TB
  start S "Start"
  state BadState "State in Flowchart"
  note over S : "Not allowed"
  S -> BadState
`,
  },
  {
    id: 'error-rule4-non-decide-branch',
    title: 'Error: Rule 4 Non-Decide Branch',
    diagramType: 'flowchart',
    category: 'error',
    description: 'Conditional branch `-[yes]->` originates from a `step` node instead of `decide`.',
    code: `flowchart "InvalidBranch" TB
  start S "Start"
  step Process "Run Check"
  stop E "Done"
  S -> Process
  Process -[yes]-> E : "Invalid"
`,
  },
  {
    id: 'error-undeclared-endpoint',
    title: 'Error: Undeclared Endpoint',
    diagramType: 'state',
    category: 'error',
    description: 'Transition references an undeclared target state `GhostState`.',
    code: `statechart "UndeclaredRef" TB
  initial Idle
  Idle -> GhostState : "go"
`,
  },
  {
    id: 'warning-rule5-unreachable-isolated',
    title: 'Warning: Unreachable State (Rule 5)',
    diagramType: 'state',
    category: 'error',
    description: 'State `Orphan` cannot be reached from `initial Idle`, producing a non-blocking warning.',
    code: `statechart "UnreachableWarn" TB
  initial Idle
  state Active
  state Orphan
  Idle -> Active : "start"
`,
  },
];

export const STATE_FLOW_EXAMPLES: readonly ExampleCase[] = [
  VALID_STATE_EXAMPLE,
  VALID_FLOWCHART_EXAMPLE,
  ...STATE_FLOW_ERROR_EXAMPLES,
];
