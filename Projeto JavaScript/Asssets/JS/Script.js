class Person {
    age = 0;

    constructor(name) {
        this.name = name;
    }

    sayHi() {
        console.log(`${this.name} diz OI`);
    }
}

class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    sayHello() {
        super.sayHi();
    }
}

let p1 = new Student("Thiago", 1);
p1.age = 26;

p1.sayHello();