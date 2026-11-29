# CodeStrike UML-DSL — Đặc tả Cú pháp (Compact Human-Friendly DSL)

> **Nguyên tắc thiết kế:**
> - **Gọn nhẹ, dễ nhớ:** Dùng `->` (chuyển tiếp / gửi thông điệp), `-->` (trả về), `-[nhãn]->` (rẽ nhánh), `:` (nhãn / kiểu dữ liệu / enum), `<T>` (generic), `ref` (khóa ngoại), `1-1`/`1-N`/`1-0..N`/`N-M` (ER cardinality).
> - **Không dấu ngoặc nhọn & chấm phẩy:** Không dùng `{ }`, `;`. Mọi khối lồng nhau đều đóng tường minh bằng từ khóa `end`.
> - **Khai báo tường minh:** Mọi node, state, class, entity, participant đều được khai báo bằng từ khóa rõ ràng (`start`, `step`, `decide`, `state`, `class`, `entity`, `actor`, `participant`, ...).
> - **Thân thiện với ANTLR4:** Không phụ thuộc thụt lề (indentation-insensitive), ngữ pháp LL(*) rõ ràng, không nhập nhằng.

---

## 1. Quy tắc chung (Lexical & Header)

### 1.1. Comment & Whitespace
- Comment một dòng: `// nội dung comment`
- Comment nhiều dòng: `/* nội dung comment */`
- Khoảng trắng, tab, xuống dòng (`WS`) được bỏ qua; không yêu cầu dấu `;` cuối dòng.

### 1.2. Header của mỗi file DSL
Mỗi chương trình bắt đầu bằng 1 dòng header xác định loại biểu đồ, tiêu đề và các tùy chọn toàn cục:

```text
<diagramType> "<Title>" [direction] [theme <themeName>] [autonumber]
  <statements...>
```

- **`diagramType`:** `flowchart` | `statechart` | `classdiagram` | `erdiagram` | `sequence`
- **`direction` (tùy chọn):**
  - Đầy đủ: `top to bottom` (mặc định) | `left to right` | `bottom to top` | `right to left`
  - Viết tắt: `TB` | `LR` | `BT` | `RL` | `vertical` | `horizontal`
- **`theme` (tùy chọn):** `default` | `neutral` | `dark` | `forest` | `base`
- **`autonumber` (tùy chọn, dùng cho `sequence`):** Tự động đánh số thứ tự thông điệp `1, 2, 3...`

### 1.3. Ghi chú (`note`)
Hỗ trợ gắn ghi chú ở các vị trí hợp lệ tùy theo từng loại biểu đồ:
- `note left of <ID> : "<text>"` *(hợp lệ ở `statechart`, `sequence`)*
- `note right of <ID> : "<text>"` *(hợp lệ ở `statechart`, `sequence`)*
- `note over <ID1> [, <ID2>, ...] : "<text>"` *(chỉ hợp lệ ở `sequence`)*

---

## 2. Cú pháp chi tiết 5 loại UML

### 2.1. Flowchart (`flowchart`)
- **Khai báo node:**
  - `start <ID> "<Label>"`
  - `stop <ID> "<Label>"`
  - `step <ID> "<Label>" [style <prop> "<val>", ...]`
  - `decide <ID> "<Label>" [style ...]`
  - `input <ID> "<Label>" [style ...]`
  - `database <ID> "<Label>" [style ...]`
  - `subroutine <ID> "<Label>" [style ...]`
  - `circle <ID> "<Label>" [style ...]`
  - Thuộc tính `style` hỗ trợ: `fill "<hex/color>"`, `stroke "<hex/color>"`, `color "<hex/color>"`.
- **Nhóm (Container):**
  ```text
  group <ID> "<Label>"
    ...
  end
  ```
- **Luồng đi & Rẽ nhánh (dùng thống nhất mũi tên `->`):**
  - Nối thẳng: `<FromID> -> <ToID> [: "<Label>"]`
  - Rẽ nhánh từ `decide`: `<DecideID> -[<branch>]-> <ToID> [: "<Label>"]` *(ví dụ `-[yes]->`, `-[no]->`)*

#### Ví dụ chuẩn (`flowchart`)
```text
flowchart "LoginCheck" TB theme dark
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
  Check -[no]-> Error : "Denied"
```

#### Kết quả UML minh họa
```mermaid
flowchart TD
  Start(["Open App"])
  Creds[/"Enter Email & Password"/]
  subgraph Auth["Auth Service"]
    Check{"Valid Password?"}
    Home["Open Dashboard"]
    Error(["Show Error"])
  end
  Start --> Creds
  Creds --> Check
  Check -->|Success| Home
  Check -->|Denied| Error
  style Home fill:#bbf,stroke:#333
```

---

### 2.2. State Machine (`statechart`)
- **Khai báo trạng thái:**
  - Trạng thái đơn: `state <ID> ["<Alias>"]`, `initial <ID> ["<Alias>"]`, `final <ID> ["<Alias>"]`
  - Trạng thái có hành vi nội bộ (block):
    ```text
    [initial | final] state <ID> ["<Alias>"]
      entry "<action>"
      exit "<action>"
      do "<action>"
    end
    ```
  - Trạng thái lồng nhau (`composite`):
    ```text
    composite <ID> ["<Alias>"]
      ...
    end
    ```
  - Pseudo-states: `history <ID>`, `choice <ID>`, `fork <ID>`, `join <ID>`
- **Chuyển trạng thái (Transition):**
  ```text
  <FromID> -> <ToID> [if <GuardExpr>] [: "<EventLabel>"] [do "<Action>"]
  ```
  - `<GuardExpr>` hỗ trợ biểu thức logic/so sánh tự nhiên: `or`, `and`, `not`, `==`, `!=`, `<`, `<=`, `>`, `>=`, `+`, `-`, `*`, `/`, `( ... )`.

#### Ví dụ chuẩn (`statechart`)
```text
statechart "OrderLifecycle" TB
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
  note right of Paid : "Payment verified via gateway"
```

#### Kết quả UML minh họa
```mermaid
stateDiagram-v2
  [*] --> Idle
  state "Idle / Cart" as Idle
  state "Paid [entry chargeCard / exit logTransaction]" as Paid
  state "Fulfillment" as Fulfillment {
    state "H (LastStep)" as LastStep
    Packing --> Shipped: dispatched
  }
  state CheckStock <<choice>>
  state Split <<fork>>
  state Merge <<join>>
  Idle --> Paid: checkout [total > 0 and verified == true] / sendReceipt()
  Paid --> CheckStock: verify
  CheckStock --> Fulfillment: available [inStock == true]
  CheckStock --> Cancelled: out of stock [inStock == false]
  Cancelled --> [*]
  note right of Paid: Payment verified via gateway
```

---

### 2.3. Class Diagram (`classdiagram`)
- **Package:**
  ```text
  package <Name>
    ...
  end
  ```
- **Định nghĩa kiểu (Type declarations):**
  - `class <Name>[<T>] [extends <Parent>] [implements <I1>, <I2>] ... end`
  - `abstract class <Name>[<T>] [extends <Parent>] [implements <I1>, <I2>] ... end`
  - `interface <Name> [extends <I1>, <I2>] ... end`
  - `enum <Name>: <VAL1>, <VAL2>, ...`
- **Thành viên bên trong `class` / `interface` (không cần từ khóa `field`/`method`):**
  - Visibility: `public` (`+`) | `private` (`-`) | `protected` (`#`) | `package` (`~`)
  - Field: `<vis> <name>: <TypeRef>` *(ví dụ: `public orders: List<Order>`, `- email: String`)*
  - Method: `<vis> <name>([<p1>: <T1>, ...]) [: <ReturnType>]` *(không ghi `: <ReturnType>` mặc định là `void`)*
- **Quan hệ giữa các lớp:**
  - `<From> ["<Card1>"] contains ["<Card2>"] <To> [: "<Label>"]` *(Composition)*
  - `<From> ["<Card1>"] aggregates ["<Card2>"] <To> [: "<Label>"]` *(Aggregation)*
  - `<From> ["<Card1>"] associates ["<Card2>"] <To> [: "<Label>"]` *(Association)*
  - `<From> depends <To> [: "<Label>"]` *(Dependency)*
  - `<Child> extends <Parent>` / `<Class> implements <Interface>`

#### Ví dụ chuẩn (`classdiagram`)
```text
classdiagram "ECommerceDomain"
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

  Customer "1" contains "0..*" Order : "places"
```

#### Kết quả UML minh họa
```mermaid
classDiagram
  namespace Core {
    class Auditable {
      <<interface>>
      +getCreatedAt() DateTime
    }
    class BaseUser {
      <<abstract>>
      #String id
      +getCreatedAt() DateTime
    }
    class Customer~T~ {
      -String email
      +List~Order~ orders
      +login(password: String) Boolean
    }
    class Order {
      +Float total
      +OrderStatus status
    }
    class OrderStatus {
      <<enumeration>>
      PENDING
      PAID
      SHIPPED
    }
  }
  Auditable <|.. BaseUser
  BaseUser <|-- Customer
  Customer "1" *-- "0..*" Order : places
```

---

### 2.4. Entity-Relationship Diagram (`erdiagram`)
- **Khai báo thực thể (`entity`):**
  ```text
  entity <Name> ["<Alias>"]
    <attrName>: <TypeRef> [constraints...] ["<Comment>"]
  end
  ```
- **Ràng buộc thuộc tính (`erConstraint`):**
  - `primary` (PK)
  - `ref <TargetEntity>.<targetAttr>` (FK)
  - `unique` (UK)
  - `required` (NOT NULL)
  - `auto` (AUTO_INCREMENT)
  - `default <literal>`
- **Quan hệ (Cardinality):**
  - `<EntityA> 1-1 <EntityB> [: "<Label>"]` *(one to one)*
  - `<EntityA> 1-N <EntityB> [: "<Label>"]` *(one to many)*
  - `<EntityA> 1-0..N <EntityB> [: "<Label>"]` *(one to zero or many)*
  - `<EntityA> N-M <EntityB> [: "<Label>"]` *(many to many)*

#### Ví dụ chuẩn (`erdiagram`)
```text
erdiagram "StoreSchema"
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
```

#### Kết quả UML minh họa
```mermaid
erDiagram
  Customer {
    int id PK "Primary Key"
    varchar_100 email UK
    boolean is_active
  }
  Order {
    int id PK
    int customer_id FK
    decimal_10_2 total
  }
  Customer ||--o{ Order : "places"
```

---

### 2.5. Sequence Diagram (`sequence`)
- **Khai báo thành phần tham gia (Participants):**
  - `actor <ID> ["<Alias>"]`
  - `participant <ID> ["<Alias>"]`
  - `boundary <ID> ["<Alias>"]`
  - `control <ID> ["<Alias>"]`
  - `database <ID> ["<Alias>"]`
- **Thông điệp & Activation:**
  - Gọi đồng bộ / gửi: `<FromID> -> <ToID> [: "<Message>"]`
  - Trả về (nét đứt): `<FromID> --> <ToID> [: "<Message>"]`
  - Kích hoạt / hủy kích hoạt: `activate <ID>`, `deactivate <ID>`
- **Khối điều khiển (Combined Fragments):**
  - `alt "<Cond>" ... [else "<Cond>" ...] end`
  - `par "<Branch1>" ... [and "<Branch2>" ...] end`
  - `loop "<Cond>" ... end`
  - `opt "<Cond>" ... end`

#### Ví dụ chuẩn (`sequence`)
```text
sequence "PaymentGateway" autonumber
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
```

#### Kết quả UML minh họa
```mermaid
sequenceDiagram
  autonumber
  actor Client as Web Client
  participant API as API Gateway
  participant DB as Orders DB (Database)

  Client->>+API: POST /checkout
  alt Approved
    API->>+DB: INSERT order
    DB-->>-API: order_id
    par Notify
      API->>Client: 200 OK
    and Audit
      API->>DB: INSERT audit_log
    end
  else Declined
    API-->>Client: 402 Payment Required
  end
  deactivate API
  Note over Client,API: Encrypted over TLS 1.3
```

---

## 3. Đặc tả EBNF chuẩn (Unified Grammar)

```ebnf
program        ::= diagramHeader statement* EOF ;

diagramHeader  ::= diagramType STRING headerOption* ;
diagramType    ::= "flowchart" | "statechart" | "classdiagram" | "erdiagram" | "sequence" ;
headerOption   ::= "top" "to" "bottom" | "left" "to" "right"
                 | "bottom" "to" "top" | "right" "to" "left"
                 | "TB" | "LR" | "BT" | "RL" | "vertical" | "horizontal"
                 | "theme" ID | "autonumber" ;

statement      ::= flowStmt | stateStmt | classStmt | erStmt | seqStmt | noteStmt ;

noteStmt       ::= "note" ( ("left" | "right") "of" ID | "over" ID ("," ID)* ) ":" STRING ;

/* --- Flowchart --- */
flowStmt       ::= flowNodeDecl | flowGroupDecl | flowEdge ;
flowNodeDecl   ::= ("start" | "stop" | "step" | "decide" | "input" | "database" | "subroutine" | "circle")
                   ID STRING ("style" styleProp ("," styleProp)*)? ;
styleProp      ::= ("fill" | "stroke" | "color") STRING ;
flowGroupDecl  ::= "group" ID STRING flowStmt* "end" ;
flowEdge       ::= ID ("->"| "-[" ID "]->") ID (":" STRING)? ;

/* --- State Machine --- */
stateStmt      ::= stateDecl | compositeDecl | pseudoDecl | stateTransition ;
stateDecl      ::= ("initial" | "final")? "state"? ID STRING? (stateInner+ "end")? ;
stateInner     ::= ("entry" | "exit" | "do") STRING | noteStmt ;
compositeDecl  ::= "composite" ID STRING? stateStmt* "end" ;
pseudoDecl     ::= ("history" | "choice" | "fork" | "join") ID ;
stateTransition::= ID "->" ID ("if" expr)? (":" STRING)? ("do" STRING)? ;

/* --- Class Diagram --- */
classStmt      ::= packageDecl | classDecl | interfaceDecl | enumDecl | classRel ;
packageDecl    ::= "package" ID classStmt* "end" ;
classDecl      ::= "abstract"? "class" ID ("<" ID ">")? ("extends" ID)? ("implements" idList)? classMember* "end" ;
interfaceDecl  ::= "interface" ID ("extends" idList)? classMember* "end" ;
enumDecl       ::= "enum" ID ":" idList ;
classMember    ::= visibility ID (":" typeRef | "(" paramList? ")" (":" typeRef)?) ;
visibility     ::= "public" | "private" | "protected" | "package" | "+" | "-" | "#" | "~" ;
classRel       ::= ID STRING? ("contains" | "aggregates" | "associates") STRING? ID (":" STRING)?
                 | ID ("depends" | "extends" | "implements") ID (":" STRING)? ;

/* --- ER Diagram --- */
erStmt         ::= entityDecl | erRel ;
entityDecl     ::= "entity" ID STRING? erAttr* "end" ;
erAttr         ::= ID ":" typeRef erConstraint* STRING? ;
erConstraint   ::= "primary" | "unique" | "required" | "auto"
                 | "ref" ID "." ID | "default" literal ;
erRel          ::= ID ("1-1" | "1-N" | "1-0..N" | "N-M") ID (":" STRING)? ;

/* --- Sequence Diagram --- */
seqStmt        ::= participantDecl | activationStmt | seqMessage | altBlock | parBlock | loopBlock | optBlock ;
participantDecl::= ("actor" | "participant" | "boundary" | "control" | "database") ID STRING? ;
activationStmt ::= ("activate" | "deactivate") ID ;
seqMessage     ::= ID ("->" | "-->") ID (":" STRING)? ;
altBlock       ::= "alt" STRING seqStmt* ("else" STRING seqStmt*)* "end" ;
parBlock       ::= "par" STRING seqStmt* ("and" STRING seqStmt*)* "end" ;
loopBlock      ::= "loop" STRING seqStmt* "end" ;
optBlock       ::= "opt" STRING seqStmt* "end" ;
```

---

## 4. Bảng Token & Quy tắc Kiểm tra Ngữ nghĩa (Semantic Rules)

### 4.1. Độ ưu tiên toán tử (`ExpressionRules`)
Từ cao xuống thấp:
1. `( expr )`
2. `not` (unary)
3. `*`, `/`
4. `+`, `-`
5. `==`, `!=`, `<`, `<=`, `>`, `>=`
6. `and`
7. `or`

### 4.2. Các quy tắc ngữ nghĩa bắt buộc (Semantic & Logic Rules)
| Mã luật | Phạm vi | Mô tả kiểm tra | Mức độ |
| :--- | :--- | :--- | :--- |
| **Domain Check** | Toàn cục | Từ khóa không thuộc `diagramType` hiện tại (VD: dùng `entity` trong `flowchart`, hoặc `note over A, B` ngoài `sequence`) | `ERROR` |
| **Duplicate / Undeclared** | Toàn cục | Khai báo trùng ID trong cùng scope hoặc tham chiếu tới ID chưa khai báo (hỗ trợ forward reference ở post-pass) | `ERROR` |
| **Rule 1 (LP)** | `classdiagram` | **Transitive Interface Contract:** Mọi `class` cụ thể (không `abstract`) phải cài đặt đủ các method của mọi `interface` mà nó `implements` (kể cả qua `extends` bắc cầu) | `ERROR` |
| **Rule 2** | `erdiagram` | **Foreign Key Resolution:** `ref Target.attr` phải trỏ đúng `entity` và `attr` có tồn tại, đồng thời `attr` đích phải có `primary` hoặc `unique` | `ERROR` |
| **Rule 3 (LP)** | `classdiagram` | **Inheritance Cycle & Kind Check:** Phát hiện chu trình kế thừa `ancestor(X, X)` (an toàn với đồ thị vòng) và cấm `class` `extends` `interface`/`enum` | `ERROR` |
| **Rule 4** | `flowchart` | **Branch Condition Check:** Mũi tên rẽ nhánh `-[branch]->` phải xuất phát từ node đã khai báo với kiểu `decide` | `ERROR` |
| **Rule 5 (LP)** | `statechart`, `flowchart` | **Reachability & Isolation:** Cảnh báo state không đi tới được từ `initial` hoặc leaf node cô lập (không có cạnh vào/ra) | `WARNING` |
| **Rule 6** | `sequence` | **Branch-Aware Activation Balance:** `deactivate` khi depth = 0 báo lỗi; kết thúc vẫn còn active báo cảnh báo (tách nhánh `alt`/`else`/`opt` độc lập) | `ERROR` / `WARNING` |
