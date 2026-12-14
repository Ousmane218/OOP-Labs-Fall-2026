# Lab 3 - Inheritance in Practice

Reference answers and expected results for the lab experiments.

## Part 1 - Feel the Duplication

**Q1.** Two places, one in each class. With exchange students and doctoral students, the same rule would need to be changed in four places.

## Part 2 - Refactor With extends

**Prediction 1:**

```text
true true true
Awa (S-001): 18 credits
Fatou (G-001): 15 credits
```

**Q2.** TS17009: 'super' must be called before accessing 'this' in the constructor of a derived class.

**Prediction 2:** The program stops with a ReferenceError because `this` is used before calling `super()`.

**Q3.** The parent constructor initializes the base part of the object. Until `super()` runs, the derived constructor cannot access `this`.

**Q4.** TS2341: Property 'name' is private and only accessible within class 'Student'. The field belongs to the object, but only code inside Student can access it directly.

## Part 3 - Override Only What Differs

**Q5.** TS4117: This member cannot have an 'override' modifier because it is not declared in the base class 'Student'. Did you mean 'describe'?

**Prediction 3:** `Fatou (G-001): 15 credits` because the inherited describe method is still used.

**Q6.** The override keyword prevents accidentally creating a new method instead of overriding an existing parent method.

**Prediction 4:** The first line is `true true false` and the last line is `false false`.

**Q7.** The GraduateStudent version is called because `this` refers to a GraduateStudent object, so its overridden method returns 12.

**Q8.** Only one place, in Student.addCredits(), instead of two separate copies of the rule.

**Prediction 5:** Yes. Fatou's overridden describe method is called even when the array is typed as Student[].

## Part 4 - When Inheritance Goes Wrong

**Prediction 6:** No red underlines. The two counts are 5 and 0.

**Q9.** Adding Awa directly creates a duplicate and adding students directly exceeds the capacity of 3. Clearing the list also bypasses the course's enrollment interface. The compiler accepts the calls because add and clear are inherited public methods.

**Q10.** TS2339: Property 'add' does not exist on type 'Course'.

**Prediction 7:** The program stops with `TypeError: oop.add is not a function`.

**Q11.** Course no longer inherits the public list methods. The list is held internally, and callers using the Course interface can only enroll through the method that checks the rules. The direct call to add fails at runtime because Course has no add method.

## Part 5 - Keeping the Parent's Promises

**Prediction 8:**

```text
false
true
```

**Q12.** AlwaysOpenCourse is at fault: a subclass must not silently break the behavioral promises of its parent.

**Q13.** First, the enrollment list is private to Course. Second, super.enroll() reuses the existing capacity, duplicate and registration status checks instead of duplicating or bypassing them.

**Q14.** Course.enroll() already allows refusal by returning false, so the training requirement fits that contract. AlwaysOpenCourse silently ignores closeRegistration(), which promises to close registration.

## Part 6 - Decide

| Design | Is-a? | Substitutable? | Stable? | Verdict |
|---|---|---|---|---|
| GraduateStudent extends Student | Yes | Yes | Yes, in this model | Use inheritance |
| Course extends StudentList | No | Not as a safe course abstraction (the inherited API breaks course rules) | Yes, the list is a lasting component | Use composition |
| AlwaysOpenCourse extends Course | Yes | No | Yes, assuming a permanent course type | Redesign the contract |
| LabCourse extends Course | Yes | Yes | Yes | Use inheritance |

**Q15.** The stability test fails because a student can become a teaching assistant and later stop. Use composition, for example a Student with a list of TeachingAssignment objects that can start and end.
