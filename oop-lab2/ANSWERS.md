# Lab 2 Encapsulation in Practice

## Part 1 Three Bypass Attempts

**Prediction 1.** All three statements should run and succeed because the fields are public. The capacity becomes -100, Intruder is added directly to the array, and registration is reopened even though the course was closed.

## Part 2 Closing the Door

**Q1.** `Property 'capacity' is private and only accessible within class 'Course'.` (TS2341)

## Part 3 Running Versus Checking

**Prediction 2.** The program should still run and all three attempts should succeed when executed directly by Node.

**Q2.** Node strips TypeScript type syntax and executes the resulting JavaScript without type-checking it. TypeScript's `private` is checked at compile time and does not provide runtime privacy. The editor rejects the accesses, but Node can still execute them.

## Part 4 A Window Into the Object

**Q3.** `getEnrollmentCount()` returns a number, so the caller cannot use it to modify the course's state. Returning the actual students array would expose a mutable reference. A caller could call `push()` on it and bypass the capacity, duplicate and registration rules.

## Part 5 Refactor an Ask Caller

**Q4.** The caller can bypass the closed-registration rule, exceed capacity or add the same student twice by modifying the exposed array. Even though the shown condition checks these rules, nothing forces every caller to perform those checks. New rules would have to be repeated in every caller, and some callers could miss them. Calling `course.enroll(student)` keeps the decisions inside the class that owns the state.

```typescript
course.enroll(student);
```

## Part 6 A New Domain: The Library

1. **Invariant:** A borrowed book cannot be borrowed again, and an available book cannot be returned.
2. **Responsibility:** The Book object decides whether borrowing or returning is allowed.
3. **State:** A title and a borrowed status. Both fields are private, and the status starts as false.
4. **Behaviour:** `borrow()` returns true when an available book becomes borrowed and false otherwise. `giveBack()` returns true when a borrowed book becomes available and false when it was already available.
5. **Window:** `isBorrowed()` returns a boolean without exposing mutable state. `getTitle()` returns the title for display.

**Prediction 3.**

```text
true
false
true
false
```

**Q5.** The bypass `book.borrowed = true;` is rejected with `Property 'borrowed' is private and only accessible within class 'Book'.` (TS2341). The final program does not include this invalid line.
