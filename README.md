# NestJS DDD + Hexagonal Architecture Learning Repository

A production-grade **Order Management System** built for learning deep backend architecture with NestJS.

## Why Prisma (instead of TypeORM)?
I chose **Prisma** for this learning repository because:
- It provides strongly-typed DB client generation, which is excellent for interview-level TypeScript rigor.
- It keeps persistence models in the infrastructure layer, reducing accidental domain leakage.
- It gives a cleaner separation between domain model and persistence model than active-record style usage.

> If you want to practice TypeORM later, this repository’s port/adapters design lets you swap only the repository adapter.

---

## Architecture Goals
- Strict **DDD** tactical patterns.
- Strict **Hexagonal Architecture** (Ports & Adapters).
- Cleanly separated layers with no business logic in controllers.
- Domain layer is framework-independent and ORM-independent.

## Folder Structure

```txt
src/
  domain/                    # Pure business model (no Nest/ORM imports)
    order/
      entities/              # Aggregates and entities (Order, OrderItem)
      value-objects/         # Money, OrderStatus and transition rules
      events/                # Domain events
      repositories/          # Repository ports (interfaces)
      services/              # Domain services / business policies

  application/               # Use-cases, commands/queries, app ports
    order/
      commands/              # Command models for write operations
      queries/               # Query models for reads
      dto/                   # Response DTOs (for outward data shape)
      handlers/              # Application-level event handlers
      ports/                 # Outbound ports (event bus, notification)
      use-cases/             # Application orchestration, transaction scripts

  infrastructure/            # Adapters (DB, event bus, external services)
    persistence/prisma/      # Prisma service + repository adapter + mappers
    events/                  # In-memory event bus implementation
    notifications/           # Notification adapter (console simulation)
    config/                  # DI tokens/export convenience

  interfaces/                # Primary adapters (HTTP controllers)
    http/order/              # REST contracts + controller

  shared/                    # Cross-cutting shared building blocks
```

---

## Domain Model (Order Management)

### Aggregate
- **Order** is the aggregate root.
- It owns `OrderItem` children and controls state transitions.

### Entities
- `Order` (root)
- `OrderItem`

### Value Objects
- `Money` with validation and arithmetic.
- `OrderStatus` + transition policy (`CREATED -> PAID -> SHIPPED`).

### Domain Service
- `OrderPricingService` demonstrates business-policy packaging.

### Repository Port
- `OrderRepositoryPort` is declared in domain.
- Infrastructure implements it using Prisma adapter.

### Domain Events
- `OrderCreatedEvent`
- `OrderPaidEvent`

---

## Core Features Implemented

### Core
- Create order.
- Add items to aggregate.
- Enforce business rules inside domain.
- Status transitions: `CREATED -> PAID -> SHIPPED`.

### Advanced
- Domain events emitted from aggregate.
- Event handlers in application layer.
- Event bus adapter in infrastructure (in-memory).
- Repository abstraction via domain port.
- DTO mapping in application layer.
- Clear anti-corruption point via mappers in infrastructure.

### Bonus
- Command/Query separation (CQRS-lite with explicit commands/queries).
- Domain unit tests for aggregate behavior.

---

## Request Flow Diagram (Text)

```txt
HTTP Controller (interfaces)
    -> Use Case (application)
        -> Load Aggregate via Repository Port (domain interface)
        -> Execute Domain Behavior (domain aggregate/entity/value object)
        -> Collect Domain Events
        -> Save Aggregate via Repository Port
        -> Publish Events via EventBus Port
            -> Event Handlers (application)
                -> Notification Port
                    -> Console/External Adapter (infrastructure)
```

---

## How DDD Maps to NestJS
- **Nest controllers** = Interface adapters (no business logic).
- **Nest providers/use-cases** = Application layer orchestration.
- **Nest modules + providers wiring** = Dependency inversion container.
- **Prisma repository** = Infrastructure adapter implementing domain port.
- **Domain folder** = Plain TypeScript model, independent of Nest.

---

## Step-by-Step Learning Path
1. Start with `Order` aggregate and model invariant rules.
2. Add value objects (`Money`) to kill primitive obsession.
3. Add repository port in domain.
4. Build use-cases in application (no SQL, no HTTP details).
5. Build controller as thin adapter.
6. Implement persistence adapter (Prisma).
7. Add domain events and event handlers.
8. Add domain tests and evolve with confidence.

---

## Common Mistakes to Avoid (Interview Insights)
1. **Putting business rules in controllers/services directly**.
   - Interviewers expect rules near aggregate boundaries.
2. **Leaking ORM models into domain**.
   - Domain should survive if DB technology changes.
3. **Anemic domain model**.
   - Rich methods on aggregates reveal strong design.
4. **Skipping invariants**.
   - Enforce state transitions explicitly.
5. **Not defining ports first**.
   - Ports force testable architecture and dependency inversion.

### FAANG-style Discussion Points
- Why aggregate boundaries protect consistency.
- Why eventual consistency can start with domain events.
- How to split read/write models as scale grows.
- How to replace in-memory bus with Kafka/SNS without touching domain.

---

## Run the Project

### 1) Install dependencies
```bash
npm install
```

### 2) Setup environment
```bash
cp .env.example .env
```

### 3) Run Prisma generate + migrate
```bash
npm run db:generate
npm run db:migrate
```

### 4) Start app
```bash
npm run start:dev
```

### 5) Run tests
```bash
npm test
```

---

## Example API Calls

```bash
# Create Order
curl -X POST http://localhost:3000/orders \
  -H 'Content-Type: application/json' \
  -d '{"orderId":"ord-100","customerId":"cust-7"}'

# Add Item
curl -X POST http://localhost:3000/orders/ord-100/items \
  -H 'Content-Type: application/json' \
  -d '{"itemId":"item-1","productId":"p-42","quantity":2,"unitPrice":25.5}'

# Pay
curl -X PATCH http://localhost:3000/orders/ord-100/pay

# Ship
curl -X PATCH http://localhost:3000/orders/ord-100/ship
```

---

## Next Extensions (Suggested)
- Replace in-memory event bus with outbox + Kafka.
- Add idempotency for payment commands.
- Add optimistic concurrency/versioning.
- Add inventory bounded context and anti-corruption layer.
- Add OpenAPI docs and contract tests.
