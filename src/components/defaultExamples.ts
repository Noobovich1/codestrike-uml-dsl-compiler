import type { ExampleCase } from '../examples/types';
import {
  SEQUENCE_ERROR_EXAMPLES,
  SEQUENCE_VALID_EXAMPLES,
} from '../examples/sequenceExamples';

export const DEFAULT_EXAMPLES: readonly ExampleCase[] = [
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
  {
    id: 'valid-class',
    title: 'Class Diagram — E-Commerce Domain',
    diagramType: 'class',
    category: 'valid',
    description: 'UML class diagram with packages, interfaces, generics, and composition.',
    code: `classdiagram "ECommerceDomain"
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

    class Order
      public total: Float
      public status: OrderStatus
    end

    enum OrderStatus: PENDING, PAID, SHIPPED
  end

  Customer "1" contains "0..*" Order : "places"`,
  },
  {
    id: 'valid-er',
    title: 'ER Diagram — Store Schema',
    diagramType: 'er',
    category: 'valid',
    description: 'Entity-Relationship schema with PK, FK, UK, and crow-foot cardinalities.',
    code: `erdiagram "StoreSchema"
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

  Customer 1-N Order : "places"`,
  },
  SEQUENCE_VALID_EXAMPLES[0],
  ...SEQUENCE_ERROR_EXAMPLES,
];
