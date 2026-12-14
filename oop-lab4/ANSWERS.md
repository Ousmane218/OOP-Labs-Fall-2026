# Lab 4 - Polymorphism

## Exercise 1
The implementation of `getCreditLimit()` in the object's actual subclass runs, even though the call is written inside `Student`.

## Exercise 2 (2.8)
- The doctoral student's version of `calculateTuition()` runs and returns 200000.
- The declared type is `Student`, which does not declare `getThesis()`.
- The `instanceof DoctoralStudent` check narrows the type so the method can be called. The declared type determines which methods are available; the actual type determines which implementation runs.

## Exercise 3
Before the changes, 3 out of 9 checks pass. The four checks calling the unfinished methods report TODO. The two checks involving a visiting student fail because the chains do not recognize that type.

The final `return 0` in `scholarshipFor()` represents the exchange student's scholarship. With the chain, a new student type could silently receive zero. With an abstract method, a concrete subclass must provide its own implementation.

## Exercise 4
TypeScript uses structural typing: the object literal `guestLecture` has both methods required by `Billable`, so it can be used as a billable item. `listAdvisors()` legitimately checks the type because only graduate students have `getAdvisor()`. `totalRevenue()` needs only the shared interface and does not need to check the actual class.

## Exercise 5
Copying `bookingCost()` would duplicate the duration validation. If the duration rule changed, both copies would need updating. Calling `super.bookingCost()` keeps the common rule in `Room` and adds only the setup fee in `Amphitheatre`.
