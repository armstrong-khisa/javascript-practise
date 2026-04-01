// Define the Student class
class Student {
    // Constructor to initialize name and grade
    constructor(name, grade) {
        this.name = name;
        this.grade = grade;
    }

    // Method to check if the student passed or failed
    checkResult() {
        if (this.grade >= 50) {
            console.log(`${this.name} has passed.`);
        } else {
            console.log(`${this.name} has failed.`);
        }
    }
}

// Create instances of Student
const student1 = new Student("Alice", 75);
const student2 = new Student("Bob", 40);

// Call the method to check results
student1.checkResult(); 
student2.checkResult(); 