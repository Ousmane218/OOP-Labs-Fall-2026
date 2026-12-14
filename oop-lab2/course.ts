class Course {
  private capacity = 30;
  private enrolledStudents: string[] = [];
  private registrationOpen = true;

  getEnrollmentCount(): number {
    return this.enrolledStudents.length;
  }

  enroll(student: string): boolean {
    if (!this.registrationOpen) return false;
    if (this.enrolledStudents.length >= this.capacity) return false;
    if (this.enrolledStudents.includes(student)) return false;
    this.enrolledStudents.push(student);
    return true;
  }

  closeRegistration(): void {
    this.registrationOpen = false;
  }

  withdraw(student: string): boolean {
    const pos = this.enrolledStudents.indexOf(student);
    if (pos < 0) return false;
    this.enrolledStudents.splice(pos, 1);
    return true;
  }
}

const oop = new Course();
const databases = new Course();

console.log(oop.getEnrollmentCount(), databases.getEnrollmentCount());

oop.enroll("Awa");
oop.enroll("Mamadou");
databases.enroll("Fatou");

console.log(oop.getEnrollmentCount());
console.log(databases.getEnrollmentCount());
console.log(oop.enroll("Awa"));

oop.closeRegistration();
console.log(oop.enroll("Ousmane"));
console.log(oop.withdraw("Mamadou"));
console.log(oop.withdraw("Mamadou"));

console.log(oop.getEnrollmentCount());

const fullCourse = new Course();
for (let i = 1; i <= 30; i++) {
  fullCourse.enroll(`Student ${i}`);
}
console.log(fullCourse.enroll("Extra student"));
console.log(fullCourse.getEnrollmentCount());
