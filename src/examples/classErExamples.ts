import type { ExampleCase } from './types';

export const CLASS_ER_VALID_EXAMPLES: readonly ExampleCase[] = [
  {
    id: 'class-ecommerce-domain',
    title: 'Class — E-Commerce Domain Model',
    diagramType: 'class',
    category: 'valid',
    description:
      'Full OOP showcase with package, interface inheritance, abstract class, generics, enum, visibility modifiers, typed fields/methods, and class relationships.',
    code: `classdiagram "ECommerceDomain" TB
  package Core
    interface Identifiable
      + getId(): string
    end

    interface Auditable extends Identifiable
      + getCreatedAt(): DateTime
    end

    abstract class BaseEntity implements Auditable
      # id: string
      # createdAt: DateTime
      + getId(): string
    end

    class Customer<T> extends BaseEntity
      - email: string
      - loyaltyPoints: int = 0
      + metadata: T
      + getCreatedAt(): DateTime
      + placeOrder(orderId: string): boolean
    end

    class OrderItem
      - sku: string
      - quantity: int = 1
      - unitPrice: decimal(10, 2)
      + lineTotal(): decimal(10, 2)
    end

    class Order extends BaseEntity
      - orderStatus: OrderStatus
      - items: List<OrderItem>
      - tags: string[]
      + getCreatedAt(): DateTime
      + calculateTotal(): decimal(10, 2)
    end

    enum OrderStatus: PENDING, PAID, SHIPPED, CANCELLED

    Customer "1" contains "0..*" Order : "places"
    Order "1" aggregates "1..*" OrderItem : "contains"
    Order depends OrderStatus : "tracks"
  end`,
  },
  {
    id: 'er-store-schema',
    title: 'ER — Online Store Relational Schema',
    diagramType: 'er',
    category: 'valid',
    description:
      'Relational schema with entity aliases, primary/unique/required/auto/default constraints, attribute comments, forward-reference and self-reference FKs, and ER cardinalities.',
    code: `erdiagram "StoreSchema" LR
  entity Customer "Customer Account"
    id: int primary auto
    email: varchar(120) unique required "Unique login email"
    tier: varchar(20) default "standard"
    sponsor_id: int ref Customer.id "Self-referencing sponsor"
    primary_address_id: int ref Address.id "Forward reference to Address"
  end

  entity Address "Shipping Address"
    id: int primary auto
    customer_id: int required ref Customer.id
    postal_code: varchar(20) required
  end

  entity Order "Customer Order"
    id: int primary auto
    order_code: varchar(40) unique required
    customer_id: int required ref Customer.id
    total_amount: decimal(10, 2) required default 0.00
  end

  entity Product "Catalog Product"
    id: int primary auto
    sku: varchar(32) unique required
    title: varchar(120) required
  end

  entity OrderLine "Order Line Item"
    id: int primary auto
    order_id: int required ref Order.id
    product_sku: varchar(32) required ref Product.sku
    quantity: int required default 1
  end

  Customer 1-0..N Address : "ships to"
  Customer 1-N Order : "places"
  Order 1-N OrderLine : "contains"
  Product 1-0..N OrderLine : "referenced in"`,
  },
];

export const CLASS_ER_ERROR_EXAMPLES: readonly ExampleCase[] = [
  {
    id: 'class-error-missing-interface-method',
    title: 'Error Demo — Missing Interface Method (Rule 1)',
    diagramType: 'class',
    category: 'error',
    description:
      'Triggers a SEMANTIC error when a concrete subclass inherits an interface contract transitively through an abstract parent and super-interface without implementing a required method.',
    code: `classdiagram "MissingInterfaceMethodDemo"
  interface Printable
    + print(): void
  end

  interface Exportable extends Printable
    + exportPdf(): string
  end

  abstract class BaseDocument implements Exportable
    + exportPdf(): string
  end

  class Invoice extends BaseDocument
    - amount: decimal(10, 2)
  end`,
  },
  {
    id: 'er-error-broken-fk-target',
    title: 'Error Demo — Broken FK Target (Rule 2)',
    diagramType: 'er',
    category: 'error',
    description:
      'Triggers SEMANTIC errors when foreign key constraints reference an undeclared entity or a missing attribute on a declared entity.',
    code: `erdiagram "BrokenFkTargetDemo"
  entity Customer
    id: int primary auto
  end

  entity Order
    id: int primary auto
    customer_id: int required ref MissingCustomer.id
    legacy_id: int ref Customer.nonExistentKey
  end`,
  },
  {
    id: 'er-error-fk-non-key-target',
    title: 'Error Demo — FK Target Missing Primary/Unique (Rule 2)',
    diagramType: 'er',
    category: 'error',
    description:
      'Triggers a SEMANTIC error when a foreign key targets an attribute that lacks a primary or unique constraint.',
    code: `erdiagram "FkNonKeyTargetDemo"
  entity Customer
    id: int primary auto
    email: varchar(120) required
  end

  entity Order
    id: int primary auto
    customer_email: varchar(120) required ref Customer.email
  end

  Customer 1-N Order : "places"`,
  },
  {
    id: 'class-error-inheritance-cycle',
    title: 'Error Demo — Inheritance Cycle (Rule 3)',
    diagramType: 'class',
    category: 'error',
    description:
      'Triggers SEMANTIC inheritance cycle errors for a multi-step A -> B -> C -> A class hierarchy.',
    code: `classdiagram "InheritanceCycleDemo"
  class NodeA extends NodeB
    + stepA(): void
  end

  class NodeB extends NodeC
    + stepB(): void
  end

  class NodeC extends NodeA
    + stepC(): void
  end`,
  },
  {
    id: 'class-error-invalid-extends-kind',
    title: 'Error Demo — Invalid Extends Kind (Rule 3)',
    diagramType: 'class',
    category: 'error',
    description:
      'Triggers SEMANTIC errors when concrete classes attempt to extend an interface or an enum.',
    code: `classdiagram "InvalidExtendsKindDemo"
  interface Serializable
    + serialize(): string
  end

  enum UserRole: ADMIN, MEMBER

  class UserService extends Serializable
    + serialize(): string
  end

  class RoleManager extends UserRole
    - activeCount: int
  end`,
  },
  {
    id: 'class-error-duplicate-symbol',
    title: 'Error Demo — Duplicate Symbol in Same Scope',
    diagramType: 'class',
    category: 'error',
    description:
      'Triggers SEMANTIC duplicate symbol errors when a member or type is declared twice in the same scope.',
    code: `classdiagram "DuplicateSymbolDemo"
  class Account
    - balance: decimal(10, 2)
    - balance: decimal(10, 2)
  end

  class Account
    - ownerName: string
  end`,
  },
];

export const CLASS_ER_EXAMPLES: readonly ExampleCase[] = [
  ...CLASS_ER_VALID_EXAMPLES,
  ...CLASS_ER_ERROR_EXAMPLES,
];
