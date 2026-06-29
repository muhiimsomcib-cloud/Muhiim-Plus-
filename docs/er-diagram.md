# Muhiim Plus — Entity Relationship Diagram

```mermaid
erDiagram

  %% ─── AUTH ────────────────────────────────────────────────────
  User {
    String  id            PK
    String  email         UK
    String  passwordHash
    String  name
    String  phone
    Role    role
    Boolean isActive
    DateTime lastLoginAt
    DateTime createdAt
    DateTime updatedAt
  }

  RefreshToken {
    String  id        PK
    String  userId    FK
    String  token     UK
    DateTime expiresAt
    DateTime revokedAt
    DateTime createdAt
  }

  User ||--o{ RefreshToken : "has"

  %% ─── AGENT ────────────────────────────────────────────────────
  Customer {
    String   id        PK
    String   name
    String   phone     UK
    String   note
    DateTime createdAt
    DateTime updatedAt
    DateTime deletedAt
  }

  Platform {
    String   id        PK
    String   name      UK
    String   agentId
    Boolean  isActive
    String   note
    DateTime createdAt
    DateTime updatedAt
    DateTime deletedAt
  }

  CustomerPlatformAccount {
    String   id         PK
    String   customerId FK
    String   platformId FK
    String   accountRef
    DateTime createdAt
  }

  Deposit {
    String   id               PK
    Decimal  amount
    Decimal  commissionRate
    Decimal  commissionAmount
    Decimal  totalCharged
    PayMethod method
    String   reference
    TxStatus status
    String   note
    DateTime occurredAt
    String   customerId       FK
    String   platformId       FK
    String   processedById    FK
    DateTime createdAt
    DateTime updatedAt
    DateTime deletedAt
  }

  Withdrawal {
    String   id               PK
    Decimal  amount
    Decimal  commissionRate
    Decimal  commissionAmount
    Decimal  netPaid
    PayMethod method
    String   reference
    TxStatus status
    String   note
    DateTime occurredAt
    String   customerId       FK
    String   platformId       FK
    String   processedById    FK
    DateTime createdAt
    DateTime updatedAt
    DateTime deletedAt
  }

  AgentFloat {
    String   id        PK
    Decimal  amount
    String   note
    DateTime updatedAt
    DateTime createdAt
  }

  Customer ||--o{ CustomerPlatformAccount : "has accounts on"
  Platform ||--o{ CustomerPlatformAccount : "hosts"
  Customer ||--o{ Deposit          : "makes"
  Platform ||--o{ Deposit          : "receives"
  User     ||--o{ Deposit          : "processes"
  Customer ||--o{ Withdrawal       : "makes"
  Platform ||--o{ Withdrawal       : "sources"
  User     ||--o{ Withdrawal       : "processes"

  %% ─── CONSTRUCTION ─────────────────────────────────────────────
  Supplier {
    String   id        PK
    String   name
    String   phone
    String   email
    String   address
    String   note
    DateTime createdAt
    DateTime updatedAt
    DateTime deletedAt
  }

  ConstructionProject {
    String        id            PK
    String        title
    String        description
    String        clientName
    String        clientPhone
    String        clientAddress
    Decimal       budget
    Decimal       amountPaid
    DateTime      startDate
    DateTime      endDate
    ProjectStatus status
    String        note
    String        createdById   FK
    String        managedById   FK
    DateTime      createdAt
    DateTime      updatedAt
    DateTime      deletedAt
  }

  ProjectMilestone {
    String          id          PK
    String          projectId   FK
    String          title
    String          description
    DateTime        dueDate
    DateTime        completedAt
    MilestoneStatus status
    DateTime        createdAt
    DateTime        updatedAt
  }

  MaterialOrder {
    String              id          PK
    String              projectId   FK
    String              supplierId  FK
    String              item
    Decimal             quantity
    String              unit
    Decimal             unitPrice
    Decimal             totalPrice
    DateTime            orderedAt
    DateTime            receivedAt
    MaterialOrderStatus status
    String              note
    String              createdById FK
    DateTime            createdAt
    DateTime            updatedAt
  }

  ProjectExpense {
    String          id          PK
    String          projectId   FK
    ExpenseCategory category
    String          description
    Decimal         amount
    DateTime        paidAt
    PayMethod       payMethod
    String          reference
    String          note
    String          createdById FK
    DateTime        createdAt
    DateTime        updatedAt
  }

  ProjectInvoice {
    String        id            PK
    String        projectId     FK
    String        invoiceNumber UK
    Decimal       amount
    Decimal       paidAmount
    DateTime      issuedAt
    DateTime      dueDate
    DateTime      paidAt
    InvoiceStatus status
    String        note
    String        createdById   FK
    DateTime      createdAt
    DateTime      updatedAt
  }

  Worker {
    String      id        PK
    String      name
    String      phone     UK
    WorkerTrade trade
    Decimal     dailyRate
    String      note
    Boolean     isActive
    DateTime    createdAt
    DateTime    updatedAt
    DateTime    deletedAt
  }

  WorkLog {
    String   id          PK
    String   projectId   FK
    String   workerId    FK
    DateTime date
    Decimal  hoursWorked
    Decimal  dailyRate
    Decimal  totalPay
    String   note
    DateTime createdAt
    DateTime updatedAt
  }

  User                ||--o{ ConstructionProject : "creates"
  User                |o--o{ ConstructionProject : "manages"
  ConstructionProject ||--o{ ProjectMilestone   : "has"
  ConstructionProject ||--o{ MaterialOrder      : "orders"
  ConstructionProject ||--o{ ProjectExpense     : "tracks"
  ConstructionProject ||--o{ ProjectInvoice     : "issues"
  ConstructionProject ||--o{ WorkLog            : "logs"
  Supplier            |o--o{ MaterialOrder      : "supplies"
  Worker              ||--o{ WorkLog            : "records"
  User                ||--o{ MaterialOrder      : "creates"
  User                ||--o{ ProjectExpense     : "records"
  User                ||--o{ ProjectInvoice     : "creates"

  %% ─── SYSTEM ───────────────────────────────────────────────────
  CommissionSetting {
    String   id            PK
    String   type
    Decimal  rate
    DateTime effectiveFrom
    String   note
    String   createdById   FK
    DateTime createdAt
  }

  SystemSetting {
    String   key          PK
    String   value
    DateTime updatedAt
    String   updatedById  FK
  }

  AuditLog {
    String   id        PK
    String   action
    String   entity
    String   entityId
    Json     metadata
    String   ipAddress
    String   userId    FK
    DateTime createdAt
  }

  Notification {
    String           id        PK
    NotificationType type
    String           title
    String           message
    Boolean          isRead
    String           userId    FK
    DateTime         createdAt
  }

  User ||--o{ CommissionSetting : "sets"
  User |o--o{ SystemSetting     : "updates"
  User ||--o{ AuditLog          : "generates"
  User |o--o{ Notification      : "receives"
```

---

## Table Summary

### Agent Domain

| Table | Purpose | Key Relations |
|---|---|---|
| `Customer` | Betting customers (soft-delete) | → Deposit, Withdrawal, CustomerPlatformAccount |
| `Platform` | Betting platforms (e.g. Qasaaye) | → Deposit, Withdrawal, CustomerPlatformAccount |
| `CustomerPlatformAccount` | Customer's account ID on a platform | Customer ↔ Platform |
| `Deposit` | Customer → Agent cash, 5% commission | Customer, Platform, User |
| `Withdrawal` | Agent → Customer cash, 2% commission | Customer, Platform, User |
| `AgentFloat` | Current cash float (for low-float alerts) | — |

### Construction Domain

| Table | Purpose | Key Relations |
|---|---|---|
| `ConstructionProject` | Master project record with budget | → all construction sub-tables |
| `ProjectMilestone` | Time-boxed checkpoints per project | ConstructionProject |
| `MaterialOrder` | Material procurement per project | ConstructionProject, Supplier |
| `ProjectExpense` | Categorised spending per project | ConstructionProject, User |
| `ProjectInvoice` | Client billing per project | ConstructionProject, User |
| `Worker` | Worker registry with trade & rate | → WorkLog |
| `WorkLog` | Daily attendance & pay per worker per project | ConstructionProject, Worker |
| `Supplier` | Supplier directory | → MaterialOrder |

### System

| Table | Purpose |
|---|---|
| `User` | All users (roles: SUPER_ADMIN, ADMIN, AGENT, VIEWER) |
| `RefreshToken` | JWT refresh token store (cascade-delete on user) |
| `CommissionSetting` | Rate history table (latest active row wins) |
| `SystemSetting` | Key-value config (thresholds, float limits) |
| `AuditLog` | Immutable append-only action log |
| `Notification` | In-app alerts (user-scoped or broadcast) |
