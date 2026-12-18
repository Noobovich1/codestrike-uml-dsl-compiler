import type { ExampleCase } from './types';

export const SEQUENCE_VALID_EXAMPLES: readonly ExampleCase[] = [
  {
    id: 'sequence-payment-gateway',
    title: 'Sequence — Payment Gateway',
    diagramType: 'sequence',
    category: 'valid',
    description:
      'Full sequence showcase with autonumber, actor/participant/boundary/control/database, alt/else, par/and, activate/deactivate, and note over.',
    code: `sequence "PaymentGateway" autonumber
  actor Client "Web Client"
  boundary UI "Checkout UI"
  control Auth "Auth Control"
  participant API "API Gateway"
  database DB "Orders DB"

  Client -> UI : "Submit payment"
  activate UI
  UI -> Auth : "verifyToken()"
  activate Auth
  Auth --> UI : "token valid"
  deactivate Auth

  UI -> API : "POST /checkout"
  activate API

  alt "Approved"
    API -> DB : "INSERT order"
    activate DB
    DB --> API : "order_id"
    deactivate DB

    par "Notify"
      API --> UI : "200 OK"
    and "Audit"
      API -> DB : "INSERT audit_log"
    end
  else "Declined"
    API --> UI : "402 Payment Required"
  end

  deactivate API
  UI --> Client : "Show receipt"
  deactivate UI
  note over Client, API : "Encrypted over TLS 1.3"`,
  },
];

export const SEQUENCE_ERROR_EXAMPLES: readonly ExampleCase[] = [
  {
    id: 'sequence-error-undeclared',
    title: 'Error Demo — Undeclared Participant (Rule 6)',
    diagramType: 'sequence',
    category: 'error',
    description:
      'Triggers a SEMANTIC error when a message targets an undeclared participant.',
    code: `sequence "UndeclaredParticipantDemo"
  actor Client "Web Client"

  Client -> GhostService : "ping"`,
  },
  {
    id: 'sequence-error-deactivate-depth-0',
    title: 'Error Demo — Deactivate at Depth 0 (Rule 6)',
    diagramType: 'sequence',
    category: 'error',
    description:
      'Triggers a SEMANTIC error when deactivating a participant whose activation depth is already 0.',
    code: `sequence "DeactivateDepthZeroDemo"
  actor Client "Web Client"
  participant API "API Gateway"

  Client -> API : "GET /health"
  deactivate API`,
  },
  {
    id: 'sequence-warning-unclosed-activation',
    title: 'Warning Demo — Unclosed Activation (Rule 6)',
    diagramType: 'sequence',
    category: 'error',
    description:
      'Emits a non-blocking SEMANTIC warning when a participant remains active at the end of the sequence.',
    code: `sequence "UnclosedActivationWarningDemo"
  actor Client "Web Client"
  participant API "API Gateway"

  Client -> API : "POST /jobs"
  activate API
  API --> Client : "202 Accepted"`,
  },
];

export const SEQUENCE_EXAMPLES: readonly ExampleCase[] = [
  ...SEQUENCE_VALID_EXAMPLES,
  ...SEQUENCE_ERROR_EXAMPLES,
];
