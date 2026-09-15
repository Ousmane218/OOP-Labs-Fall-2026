# Lab 1 — From Shared State to a First Class

## Part 1

**Q1.** No, the program is small and has only one list and two simple functions, so a class would add unnecessary complexity.

## Part 2

**Prediction 1 (expected result):** A runtime error occurs because the third course has no corresponding enrollment array.

**Q2.** The program throws `TypeError: Cannot read properties of undefined (reading 'length')` on line 12 of the Part 2 version, inside `enroll`. The normal TypeScript check does not detect the missing array entry.

**Prediction 2 (expected result):** `enroll(0, "Ibrahima")` returns without adding the student because the enrollment count is always greater than or equal to -100. There is no exception.

**Q3.** I would reproduce the problem and inspect the course capacity and enrollment count with a debugger. Then I would search for writes to the capacities array and use a breakpoint to locate the invalid assignment.

## Part 3

**Q4.** They violate the invariant that the number of enrolled students must not exceed the capacity of a course.

| Function | Edited? | Certain? |
|---|---|---|
| `addCourse` | Yes | Yes initialize registration as open. |
| `enroll` | Yes | Yes reject enrollment when closed. |
| `importEnrollment` | Yes | Yes call `enroll` to enforce its checks. |
| `transferStudent` | Yes | Yes check the destination before removing the student. |
| `withdraw` | No | Yes closing registration does not prevent withdrawal. |
| `printCourse` | No | Yes printing does not add students. |

**Q5.** Four existing functions were edited, and one new function (`closeRegistration`) was added.

**Q6.** No, transfers into closed courses are not allowed. This policy is recorded in the destination check and its comment in `transferStudent`.

## Part 4

**Prediction 3 (expected result):** No, each instance of `Course` has its own `enrolledStudents` array. Enrolling in `oop` does not modify `databases`.

**Q7.** One existing method (`enroll`) was edited, and one new method (`closeRegistration`) was added. The class keeps its rules together with its state, so the change is localized instead of scattered across functions.

## Part 5

**Q8.** Encapsulation is missing. The fields are still public, so outside code can bypass the methods and assign invalid values directly.
