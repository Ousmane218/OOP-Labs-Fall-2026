# Lab 7 — From Sequence Diagrams to Code

## Step 1

**Q1.**

(a) `User` is an actor, representing the person or external caller initiating the transfer.

(b) Messages 3, 5 and 7 are returns.

(c) `Wallet` needs `withdraw(amount)` (message 2) and `deposit(amount)` (message 4).

(d) The transfer object does not exist until message 6 creates it.

(e) A transfer involves two wallets. The service coordinates them without giving either wallet responsibility for the entire transaction.

## Step 2

```text
Awa → Moussa: 5000 FCFA
15000 8000
```

## Step 3

**Prediction 1 (expected):**

```text
Moussa → Awa: 50000 FCFA
65000 8000
```

**Actual output:**

```text
Moussa → Awa: 50000 FCFA
65000 8000
```

**Q2.**

(a) The service deposited 50000 into Awa's wallet even though Moussa's withdrawal failed. No corresponding amount was removed from Moussa's wallet.

(b) The diagram is missing the refused withdrawal path. The return of message 2 (message 3) decides which path to follow.

## Step 4

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: TransferService
    participant From as from: Wallet
    participant To as to: Wallet
    User->>S: transfer(from, to, 5000)
    S->>From: withdraw(5000)
    From-->>S: accepted?
    alt withdrawal accepted
        S->>To: deposit(5000)
        To-->>S: true
        create participant T as transfer: Transfer
        S->>T: new Transfer(from, to, 5000)
        S-->>User: transfer
    else withdrawal refused
        S-->>User: undefined
    end
```

**Q3.** `TS18048: 't1' is possibly 'undefined'.` The same error occurs for `t2`. The new return type allows the service to return `undefined`, so calling `describe()` directly is no longer safe. Optional chaining fixes both calls.

## Step 5

**Prediction 2 (expected):**

```text
Awa → Moussa: 5000 FCFA
15000 8000
undefined
65000 8000
```

The experiment produces these four lines. The original method is restored in the final file.

**Q4.**

1. `User` calls `service.transfer(from, to, amount)`.
2. The service calls `to.deposit(amount)`.
3. The receiving wallet returns `received`.
4. The service calls `from.withdraw(amount)`.
5. The sending wallet returns `sent`.
6. If both succeeded, the service creates a `Transfer` and returns it; otherwise, it returns `undefined`.

The deposit moved before the withdrawal. A refused withdrawal can still leave the receiving wallet with extra money, just as in Step 3.

## Step 6

**Prediction 3 (expected):**

```text
2 1000
Water true
Electricity false
Internet true
```

The actual output matches these lines.

```mermaid
sequenceDiagram
    actor User
    participant P as payer: BillPayer
    participant W as wallet: Wallet
    participant B as bill: Bill
    User->>P: payAll(fatou, bills)
    loop for each bill in bills
        P->>B: getAmount()
        B-->>P: amount
        P->>W: withdraw(amount)
        W-->>P: accepted?
        opt withdrawal accepted
            P->>B: markPaid()
            Note over P: count++
        end
    end
    P-->>User: count
```

**Q5.**

(a) I used `opt` because there is only an action when the withdrawal succeeds. There is no `else` branch in the code.

(b) No. `markPaid()` returns `void`, and a return arrow with no value can be omitted.

## Step 7

**Q6.**

| Diagram | Message | Receiver's class | Method in transfer.ts |
|---|---|---|---|
| Step 4 | `withdraw(5000)` | Wallet | `withdraw(amount: number): boolean` |
| Step 4 | `deposit(5000)` | Wallet | `deposit(amount: number): boolean` |
| Step 4 | `new Transfer(from, to, 5000)` | Transfer | `constructor(from: Wallet, to: Wallet, amount: number)` (creates a Transfer) |
| Step 6 | `getAmount()` | Bill | `getAmount(): number` |
| Step 6 | `withdraw(amount)` | Wallet | `withdraw(amount: number): boolean` |
| Step 6 | `markPaid()` | Bill | `markPaid(): void` |

```mermaid
classDiagram
    class Wallet {
        +withdraw(amount: number) boolean
        +deposit(amount: number) boolean
    }
    class Transfer {
        +Transfer(from: Wallet, to: Wallet, amount: number)
    }
    class TransferService
    class Bill {
        +getAmount() number
        +markPaid() void
    }
    class BillPayer
    TransferService ..> Wallet
    TransferService ..> Transfer
    BillPayer ..> Wallet
    BillPayer ..> Bill
    Transfer --> "1" Wallet : from
    Transfer --> "1" Wallet : to
```

## Part C — first draft

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent open
        S->>F: calculate(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: accepted?
        alt withdrawal accepted
            S->>A: receive(amount)
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            opt amount >= 100000
                S-)N: sendSMS(customer, amount)
            end
            S-->>User: receipt
        else withdrawal refused
            S-->>User: undefined
        end
    else agent closed
        S-->>User: undefined
    end
```

## Step 9

Expected output (verified with the reference implementation):

```text
Awa cashed out 20000 FCFA at Kiosk Médina, fee 200 FCFA
undefined
SMS to Awa: cash-out of 150000 FCFA
Awa cashed out 150000 FCFA at Kiosk Médina, fee 1500 FCFA
undefined
28300 170000
```

## Part C — final

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent open
        S->>F: calculate(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: accepted?
        alt withdrawal accepted
            S->>A: receive(amount)
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            opt amount >= 100000
                S-)N: sendSMS(customer, amount)
            end
            S-->>User: receipt
        else withdrawal refused
            S-->>User: undefined
        end
    else agent closed
        S-->>User: undefined
    end
```

## Step 10

**Q7.**

(a) The two reference diagrams match. The checks are in the same order as the code: agent opening, fee calculation, withdrawal, float update, receipt creation, optional SMS, then the return. The refused paths skip the float update, receipt and SMS. The notifier simulates sending an alert without waiting for delivery.

(b)

```mermaid
classDiagram
    class Wallet {
        +withdraw(amount: number) boolean
    }
    class Agent {
        +isOpen() boolean
        +receive(amount: number) void
    }
    class FeePolicy {
        +calculate(amount: number) number
    }
    class Notifier {
        +sendSMS(customer: Wallet, amount: number) void
    }
    class Receipt {
        +Receipt(customer: Wallet, agent: Agent, amount: number, fee: number)
    }
    class CashOutService {
        +cashOut(customer: Wallet, agent: Agent, amount: number) Receipt or undefined
    }
    CashOutService --> "1" FeePolicy : fees
    CashOutService --> "1" Notifier : notifier
    CashOutService ..> Wallet
    CashOutService ..> Agent
    CashOutService ..> Receipt
    Receipt --> "1" Wallet : customer
    Receipt --> "1" Agent : agent
    Notifier ..> Wallet
```

(c) The last call before refusal is `customer.withdraw(50500)`. It returns `false` because Awa has only 28300 FCFA left.
