# CodeStrike UML-DSL — Quy định Ánh xạ Từ khóa sang Hình vẽ (Keyword-to-Shape Mapping)

> Tài liệu này quy định **gặp từ khóa nào trong DSL thì Custom SVG Renderer phải vẽ hình gì** (hình khối, đường nối, đầu mũi tên, container, màu sắc) cho cả 5 loại biểu đồ UML, kèm ví dụ render minh họa.

---

## 1. Flowchart (`flowchart`)

### 1.1. Bảng ánh xạ hình khối (Nodes) & Container
| Từ khóa DSL | Loại IR (`kind`) | Hình dạng SVG cần vẽ | Mô tả chi tiết |
| :--- | :--- | :--- | :--- |
| `start <ID> "<Label>"` | `start` | **Hình viên thuốc (Pill / Stadium)** | Hình chữ nhật bo tròn 2 đầu (`rx = height / 2`), viền đậm, nền xanh nhạt mặc định |
| `stop <ID> "<Label>"` | `stop` | **Hình viên thuốc (Pill / Stadium)** | Hình chữ nhật bo tròn 2 đầu (`rx = height / 2`), viền đậm, nền đỏ/hồng nhạt mặc định |
| `step <ID> "<Label>"` | `process` | **Hình chữ nhật bo góc nhẹ** | `rect` với `rx = 6`, chứa text căn giữa |
| `decide <ID> "<Label>"` | `decision` | **Hình thoi (Diamond)** | `polygon` 4 đỉnh (trên, phải, dưới, trái), tự động giãn theo độ dài label |
| `input <ID> "<Label>"` | `io` | **Hình bình hành (Parallelogram)** | `polygon` nghiêng cạnh trái/phải ~15° |
| `database <ID> "<Label>"` | `database` | **Hình trụ (Cylinder)** | Thân chữ nhật + 2 đường cong `ellipse`/`path` ở nắp trên và đáy |
| `subroutine <ID> "<Label>"` | `subroutine` | **Hình chữ nhật viền đôi 2 bên** | `rect` chính + 2 đường thẳng dọc bên trong cách mép trái/phải `8px` |
| `circle <ID> "<Label>"` | `connector` | **Hình tròn (Circle)** | `circle` dùng làm điểm nối luồng |
| `group <ID> "<Label>" ... end` | `container` | **Khung bao nét đứt (Group Box)** | `rect` bo góc với `stroke-dasharray="6 4"`, nhãn tiêu đề ở góc trên trái |

### 1.2. Bảng ánh xạ đường nối (Edges) & Style
| Cú pháp DSL | Kiểu đường nối SVG | Mô tả |
| :--- | :--- | :--- |
| `A -> B [: "<Label>"]` | Đường liền nét + đầu mũi tên đặc | Có hộp nhãn nền trắng nằm tại trung điểm đường nối |
| `<DecideID> -[yes]-> B` / `-[no]-> B` | Đường liền nét từ đỉnh hình thoi | Nhãn nhánh `yes` / `no` (kèm `: "<Label>"` nếu có) |
| `style fill "...", stroke "...", color "..."` | Ghi đè thuộc tính SVG | Áp dụng trực tiếp lên `fill`, `stroke`, và màu chữ `text` của node |

### 1.3. Ví dụ render tổng hợp (`flowchart`)
```text
flowchart "ShapeDemo" LR
  start S "Start"
  input I "Input Data"
  group Core "Processing"
    subroutine Sub "Validate"
    decide D "OK?"
    step P "Save" style fill "#bbf", stroke "#333"
    database DB "Users DB"
    circle C "End"
  end
  stop E "Stop"

  S -> I
  I -> Sub
  Sub -> D
  D -[yes]-> P : "valid"
  D -[no]-> E : "invalid"
  P -> DB
  DB -> C
  C -> E
```

```mermaid
flowchart LR
  S(["Start"])
  I[/"Input Data"/]
  subgraph Core["Processing"]
    Sub[["Validate"]]
    D{"OK?"}
    P["Save"]
    DB[("Users DB")]
    C(("End"))
  end
  E(["Stop"])

  S --> I
  I --> Sub
  Sub --> D
  D -->|valid| P
  D -->|invalid| E
  P --> DB
  DB --> C
  C --> E
  style P fill:#bbf,stroke:#333
```

---

## 2. State Machine (`statechart`)

### 2.1. Bảng ánh xạ trạng thái & Pseudo-states
| Từ khóa DSL | Hình dạng SVG cần vẽ | Mô tả chi tiết |
| :--- | :--- | :--- |
| `initial <ID>` | **Chấm tròn đen đặc (`[*]`) + mũi tên tới State** | Vẽ thêm hình tròn đặc bán kính `8px` nối mũi tên vào node state đầu tiên |
| `final <ID>` | **Vòng tròn đồng tâm (Bullseye)** | Vòng tròn ngoài rỗng + chấm tròn đặc bên trong, nối từ state kết thúc |
| `state <ID> ["<Alias>"]` | **Hình chữ nhật bo tròn góc lớn** | `rect` với `rx = 12`. Nếu có `entry` / `exit` / `do` thì vẽ đường kẻ ngang ngăn cách phần tên và phần hành vi |
| `composite <ID> ... end` | **Khung bo tròn lồng nhau** | Khung ngoài lớn có thanh tiêu đề phía trên + đường kẻ ngang, chứa các state con bên trong |
| `history <ID>` | **Hình tròn chứa chữ `H`** | `circle` bán kính `14px` với text `H` căn giữa |
| `choice <ID>` | **Hình thoi nhỏ rỗng** | `polygon` 4 đỉnh không có text bên trong |
| `fork <ID>` / `join <ID>` | **Thanh ngang/dọc màu đen đặc** | `rect` dày `6px`, dài `60px`, `fill="#222"` |
| `A -> B [if guard] [: "event"] [do "act"]` | **Đường cong/gấp khúc + mũi tên** | Nhãn format chuẩn UML: `event [guard] / act` |
| `note left of / right of <ID> : "..."` | **Hình tờ giấy gập góc (Dog-ear Note)** | Chữ nhật có góc trên phải gập chéo, nối đường đứt nét tới state |

### 2.2. Ví dụ render tổng hợp (`statechart`)
```mermaid
stateDiagram-v2
  [*] --> Idle
  state "Idle" as Idle
  state "Active [entry init / exit cleanup]" as Active
  state "SubFlow" as SubFlow {
    state "H" as Hist
    SubA --> SubB: next
  }
  state Check <<choice>>
  state ForkBar <<fork>>
  state JoinBar <<join>>

  Idle --> Active: start [ready == true] / log()
  Active --> Check
  Check --> SubFlow: yes
  Check --> Done: no
  Done --> [*]
  note right of Active: State with entry/exit
```

---

## 3. Class Diagram (`classdiagram`)

### 3.1. Bảng ánh xạ khối lớp & thành viên
| Từ khóa DSL | Hình dạng SVG cần vẽ | Mô tả chi tiết |
| :--- | :--- | :--- |
| `package <Name> ... end` | **Hình thư mục (Folder / Tabbed Box)** | Nhãn tên package nằm trong tab nhỏ phía trên bên trái, nối liền khung lớn bên dưới |
| `class <Name>[<T>]` | **Hộp 3 ngăn (Compartment Box)** | Ngăn 1: Tên class (in đậm, kèm `<T>` nếu là generic)<br>Ngăn 2: Danh sách field (`name: Type`)<br>Ngăn 3: Danh sách method (`name(...): Type`) |
| `abstract class <Name>` | **Hộp 3 ngăn + Stereotype `«abstract»`** | Tên class in nghiêng (*italic*), có dòng `«abstract»` phía trên |
| `interface <Name>` | **Hộp 3 ngăn + Stereotype `«interface»`** | Có dòng `«interface»` phía trên tên |
| `enum <Name>: A, B` | **Hộp 2 ngăn + Stereotype `«enumeration»`** | Có dòng `«enumeration»` phía trên tên, ngăn dưới liệt kê các giá trị hằng |
| `public` / `private` / `protected` / `package` (`+`/`-`/`#`/`~`) | **Ký hiệu tiền tố UML** | Ánh xạ lần lượt thành `+` / `-` / `#` / `~` trước tên thuộc tính và phương thức |

### 3.2. Bảng ánh xạ quan hệ (UML Arrows)
| Từ khóa DSL | Kiểu đường & Đầu mũi tên SVG | Ý nghĩa |
| :--- | :--- | :--- |
| `Child extends Parent` | Đường **liền nét** + **tam giác rỗng** ở phía `Parent` | Kế thừa (Inheritance / Generalization) |
| `Class implements Interface` | Đường **đứt nét** + **tam giác rỗng** ở phía `Interface` | Thực thi giao diện (Realization) |
| `A contains B` | Đường **liền nét** + **hình thoi đặc** ở phía `A` | Thành phần gắn chặt (Composition) |
| `A aggregates B` | Đường **liền nét** + **hình thoi rỗng** ở phía `A` | Tụ hợp (Aggregation) |
| `A associates B` | Đường **liền nét** + **mũi tên mở (`>`)** ở phía `B` | Liên kết (Association) |
| `A depends B` | Đường **đứt nét** + **mũi tên mở (`>`)** ở phía `B` | Phụ thuộc (Dependency) |

### 3.3. Ví dụ render tổng hợp (`classdiagram`)
```mermaid
classDiagram
  namespace Domain {
    class Identifiable {
      <<interface>>
      +getId() String
    }
    class Entity {
      <<abstract>>
      #String id
      +getId() String
    }
    class Cart~T~ {
      -List~T~ items
      +add(item: T) void
    }
    class Item {
      +String name
    }
    class Role {
      <<enumeration>>
      ADMIN
      USER
    }
  }
  Identifiable <|.. Entity : implements
  Entity <|-- Cart : extends
  Cart "1" *-- "0..*" Item : contains
  Cart o-- Role : aggregates
```

---

## 4. Entity-Relationship Diagram (`erdiagram`)

### 4.1. Bảng ánh xạ thực thể & thuộc tính
| Từ khóa DSL | Hình dạng SVG cần vẽ | Mô tả chi tiết |
| :--- | :--- | :--- |
| `entity <Name> ["<Alias>"] ... end` | **Bảng 2 ngăn (Entity Table)** | Ngăn đầu nền đậm chứa tên Entity (và Alias); ngăn dưới dạng bảng gồm 3 cột: `[Badge] | [Tên cột] | [Kiểu dữ liệu]` |
| `primary` | **Badge `PK`** | Nhãn nhỏ màu vàng/cam ở đầu dòng thuộc tính |
| `ref E.attr` | **Badge `FK`** | Nhãn nhỏ màu xanh dương ở đầu dòng thuộc tính |
| `unique` | **Badge `UK`** | Nhãn nhỏ màu xám/tím ở đầu dòng thuộc tính |

### 4.2. Bảng ánh xạ quan hệ (Crow's-foot Cardinality)
| Từ khóa DSL | Ký hiệu đầu nối SVG (Crow's-foot) | Mô tả |
| :--- | :--- | :--- |
| `A 1-1 B` | `\|\|` ở đầu A — `\|\|` ở đầu B | 2 gạch dọc ở cả 2 đầu (one to one) |
| `A 1-N B` | `\|\|` ở đầu A — `\|{` ở đầu B | 2 gạch dọc ở A, 1 gạch dọc + chân quạ 3 chĩa ở B (one to many) |
| `A 1-0..N B` | `\|\|` ở đầu A — `o{` ở đầu B | 2 gạch dọc ở A, vòng tròn rỗng + chân quạ 3 chĩa ở B (one to zero or many) |
| `A N-M B` | `}o` ở đầu A — `o{` ở đầu B | Vòng tròn rỗng + chân quạ 3 chĩa ở cả 2 đầu (many to many) |

### 4.3. Ví dụ render tổng hợp (`erdiagram`)
```mermaid
erDiagram
  User {
    int id PK
    string email UK
  }
  Profile {
    int id PK
    int user_id FK
  }
  Order {
    int id PK
    int user_id FK
  }
  Product {
    int id PK
  }

  User ||--|| Profile : "one to one"
  User ||--o{ Order : "one to zero or many"
  Order }o--o{ Product : "many to many"
```

---

## 5. Sequence Diagram (`sequence`)

### 5.1. Bảng ánh xạ Participants, Messages & Fragments
| Từ khóa DSL | Hình dạng SVG cần vẽ | Mô tả chi tiết |
| :--- | :--- | :--- |
| `actor <ID>` | **Hình người que (Stick-figure)** + đường lifeline đứt nét | Đầu tròn, thân, tay, chân ở trên cùng + đường dọc nét đứt kéo xuống dưới |
| `participant <ID>` | **Hình chữ nhật** + đường lifeline đứt nét | Hộp tên ở trên + hộp tên lặp lại ở đáy (tùy chọn) |
| `boundary <ID>` | **Hình tròn có gạch đứng bên trái (`\|O`)** | Ký hiệu UML Boundary Icon + tên bên dưới |
| `control <ID>` | **Hình tròn có mũi tên xoay trên đỉnh** | Ký hiệu UML Control Icon + tên bên dưới |
| `database <ID>` | **Hình trụ (Cylinder)** | Ký hiệu UML Entity/Database Icon + tên bên dưới |
| `A -> B : "msg"` | **Mũi tên liền nét + đầu đặc** | Kèm số thứ tự `1.`, `2.` nếu header có `autonumber` |
| `A --> B : "msg"` | **Mũi tên đứt nét + đầu mở** | Thông điệp trả về (Reply / Return) |
| `activate <ID>` ... `deactivate <ID>` | **Thanh chữ nhật dọc (Activation Bar)** | Thanh đứng rộng `10px` phủ đè lên đường lifeline trong khoảng thời gian active |
| `alt ... else ... end` | **Khung Combined Fragment nhãn `alt`** | Khung lớn bao quanh, góc trên trái có tab vát chữ `alt`, các nhánh `else` ngăn cách bằng đường ngang đứt nét |
| `par ... and ... end` | **Khung Combined Fragment nhãn `par`** | Tab góc trên trái chữ `par`, các nhánh `and` ngăn cách bằng đường ngang đứt nét |
| `loop ... end` / `opt ... end` | **Khung Combined Fragment nhãn `loop` / `opt`** | Tab góc trên trái ghi `loop` hoặc `opt` kèm điều kiện trong ngoặc vuông `[cond]` |
| `note over A, B : "..."` | **Tờ giấy gập góc vắt ngang nhiều lifeline** | Chiều rộng phủ từ cột của `A` sang cột của `B` |

### 5.2. Ví dụ render tổng hợp (`sequence`)
```mermaid
sequenceDiagram
  autonumber
  actor U as User
  participant UI as Boundary UI
  participant Ctrl as Control Auth
  participant DB as Database

  U->>+UI: Submit login
  UI->>+Ctrl: verify()
  alt Valid
    Ctrl->>+DB: queryUser()
    DB-->>-Ctrl: userRecord
    Ctrl-->>UI: 200 OK
  else Invalid
    Ctrl-->>UI: 401 Error
  end
  deactivate Ctrl
  deactivate UI
  Note over U,Ctrl: Session encrypted
```
