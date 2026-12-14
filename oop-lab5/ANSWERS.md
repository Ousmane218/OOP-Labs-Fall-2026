# Lab 5 — UML Class Diagrams

## Step 1

```mermaid
classDiagram
    class Restaurant {
        -name: string
        -address: string
        +getName() string
    }
```

## Step 4

Prediction 1 and compiler messages:

| Line | Will it be underlined in red? Which symbol tells you? | The error message |
|---|---|---|
| (a) | Yes. `<<abstract>>` marks MenuItem as abstract. | Cannot create an instance of an abstract class. |
| (b) | Yes. `#` makes category protected. | Property 'category' is protected and only accessible within class 'Dish' and its subclasses. |
| (c) | Yes. `-` makes name private. | Property 'name' is private and only accessible within class 'Customer'. |

## Step 5

**Q1.**

- (a) Yes. `0..*` at the `Order` end allows a customer to have no orders.
- (b) No. `1` at the `Customer` end means an order belongs to exactly one customer.
- (c) Yes. `0..*` at the `OrderLine` end allows the same menu item to appear in many lines.
- (d) No. `1` at the `MenuItem` end means each order line refers to one item.

## Step 6

**Q2.** A list of menu items alone does not record the quantity ordered for each item. An order line keeps the item and its quantity together.

## Step 7

**Q3.** An order owns and creates its order lines, but each line only refers to a menu item that exists independently and can be shared.

## Step 8

**Q4.**

(a) No. An order stores its customer, so the association exists even if it can only be navigated from Order to Customer in the code.

(b) Neither is necessarily wrong if the diagram describes completed orders and the code allows orders to be built gradually. If the diagram describes every possible state of this code, the multiplicity at the OrderLine end should be `0..*`.

## Part B diagram

```mermaid
classDiagram
    class Trackable {
        <<interface>>
        +location() string
    }
    class Courier {
        -name: string
        -position: string
        +getName() string
        +moveTo(place: string) void
        +location() string
    }
    class DeliveryBike {
        -plate: string
        -gpsFix: string
        +location() string
    }
    class DeliveryZone {
        -name: string
        -couriers: Courier[]
        +getName() string
        +addCourier(courier: Courier) void
        +removeCourier(courier: Courier) boolean
        +firstAvailable() Courier | undefined
    }
    class Dispatcher {
        +assign(orderRef: string, zone: DeliveryZone) string | undefined
    }
    Trackable <|.. Courier
    Trackable <|.. DeliveryBike
    DeliveryZone "0..*" o-- "0..*" Courier : groups
    Dispatcher ..> DeliveryZone : uses
    Dispatcher ..> Courier : uses
```

**Q7 — Step 12.**

| Relationship | Line number in `dispatch.ts` | That line of code |
|---|---:|---|
| Courier realizes Trackable | 5 | `class Courier implements Trackable {` |
| DeliveryBike realizes Trackable | 27 | `class DeliveryBike implements Trackable {` |
| DeliveryZone aggregates Courier | 54 | `this.couriers.push(courier);` |
| Dispatcher depends on DeliveryZone | 70 | `assign(orderRef: string, zone: DeliveryZone): string \| undefined {` |
| Dispatcher depends on Courier | 71 | `const courier = zone.firstAvailable();` |

## Step 10

**Prediction 2:**

```text
Moussa
undefined Moussa Médina
```

**Q5.** `plateau.removeCourier(moussa);` and `medina.addCourier(moussa);` show that Moussa survives removal from a zone and can join another one. The zone does not own his lifetime, so aggregation is appropriate.

## Step 11

**Q6.** Dispatcher would need to retain a reference to a DeliveryZone, for example in a private field initialized by its constructor, rather than just receive it as a method parameter.

## Step 13

**Prediction 3:**

```text
6500 5000
26500 25000
```

Both orders refer to the same OrderLine object. Changing its quantity through Awa's order therefore also changes the subtotal used by Fatou's order.

## Step 14

**Q8.** An order line no longer belongs to exactly one order. `getLines()` exposes the internal array and its line objects, handing parts out. `addExistingLine()` takes an existing line in without creating a new one, allowing two orders to share it.

## Step 16

**Q9.** The is-a test fails first because a courier is not necessarily a customer. Substitution also fails because a courier cannot automatically perform the role of a customer placing an order. The relationship is not stable: someone may change roles independently. I would keep the classes separate; if shared contact details are needed, both could refer to a Contact object instead.

## Step 17

```mermaid
classDiagram
    PromoCalculator ..> Order : uses
    Menu "1" *-- "1..*" MenuSection : contains
    MenuSection "0..*" o-- "0..*" MenuItem : lists
    Restaurant "0..*" -- "0..*" Courier : works with
```

**Q10.**

| # | Relationship | Reason, in one sentence |
|---|---|---|
| 1 | Dependency | The calculator uses the order temporarily and does not keep it. |
| 2 | Composition | A menu creates and owns sections that have no meaning outside it. |
| 3 | Aggregation | Menu items exist independently and can appear in several sections. |
| 4 | Association | Restaurants and couriers work together without either owning the other. |

## Part E — first draft

```mermaid
classDiagram
    direction TB
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus
    class Taxi {
        -farePerKilometre: number
    }
    class Route {
        -name: string
    }
    class Stop
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +calculate(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : records
    Trip "0..*" --> "1" Vehicle : records
    Trip "0..*" --> "1" Route : records
    Trip "1" *-- "0..*" Ticket : contains
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

## Part E — final

```mermaid
classDiagram
    direction TB
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus
    class Taxi {
        -farePerKilometre: number
    }
    class Route {
        -name: string
    }
    class Stop
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +calculate(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : records
    Trip "0..*" --> "1" Vehicle : records
    Trip "0..*" --> "1" Route : records
    Trip "1" *-- "0..*" Ticket : contains
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

**Q11.**

| Classes | Relationship | Requirement sentence that justifies it |
|---|---|---|
| Minibus, Vehicle | Generalization | Each vehicle is either a minibus or a taxi. |
| Taxi, Vehicle | Generalization | Each vehicle is either a minibus or a taxi. |
| Vehicle, Insurable | Realization | Vehicles and drivers must both be able to report `insuranceExpiry(): Date`. |
| Driver, Insurable | Realization | Vehicles and drivers must both be able to report `insuranceExpiry(): Date`. |
| Minibus, Route | Association | A minibus serves one fixed route. |
| Trip, Driver | Association | A trip records the driver, and a driver makes many trips. |
| Trip, Vehicle | Association | A trip records the vehicle, and a vehicle makes many trips. |
| Trip, Route | Association | A trip records the route. |
| Trip, Ticket | Composition | A ticket belongs to exactly one trip and means nothing without it. |
| Route, Stop | Aggregation | A route has an ordered list of stops; the same stop is used by several routes. |
| FareCalculator, Route | Dependency | A fare calculator computes a price from a route and a number of stops travelled and keeps nothing. |

(a) The Route–Stop relationship was the hardest to choose. A stop can belong to several routes and exists independently, so I chose aggregation rather than composition.

(b) The reference draft and final model are identical. I checked the multiplicities, the shared stops, the exclusive ownership of tickets, both insurance realizations, and the temporary use of Route by FareCalculator. I assumed that a route has at least one stop, and a trip can have zero tickets before any are sold.
