"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Bai1_1 = require("./Bai1");
const Bai2_1 = require("./Bai2");
const Bai3_1 = require("./Bai3");
const Bai4_1 = require("./Bai4");
const Bai5_1 = require("./Bai5");
const Bai6_1 = require("./Bai6");
const Bai7_1 = require("./Bai7");
const Bai8_1 = require("./Bai8");
const b1 = new Bai1_1.Person("Huynh Duc", 22);
console.log(b1);
const b2 = new Bai2_1.Student("Huynh Duc", 22, "DHKTPM18CTT");
console.log(b2);
const car1 = new Bai3_1.Car("Honda", "CRV", 2020);
car1.showInfo();
const car2 = new Bai3_1.Car("Mercedes", "GLC300", 2020);
car2.showInfo();
const Rec = new Bai4_1.Rectangle(5, 5);
Rec.displayInfo();
const account = new Bai5_1.BankAccount(2000);
account.getBalance();
account.deposit(600);
account.withdraw(200);
account.withdraw(3000);
const book = new Bai6_1.Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941);
book.displayInfo();
const u1 = new Bai7_1.User("Đức");
u1.displayInfo();
console.log(u1.Name);
u1.Name = "Đức 1 Đức";
u1.displayInfo();
u1.Name = "";
const products = [
    new Bai8_1.Product("Sách1", 120),
    new Bai8_1.Product("Sách2", 1220),
    new Bai8_1.Product("Tai nghe", 50),
];
const filtered = products.filter(p => p.price > 100);
console.log("Danh sách sản phẩm giá > 100:");
filtered.forEach(p => p.displayInfo());
//Bai9
class Dog {
    constructor(name) {
        this.name = name;
    }
    sound() {
        console.log(`${this.name} sủa: Go Go`);
    }
}
class Cat {
    constructor(name) {
        this.name = name;
    }
    sound() {
        console.log(`${this.name} kêu: Mew Meww`);
    }
}
// Sử dụng
const animals = [
    new Dog("Cún con"),
    new Cat("Mèo mun"),
];
animals.forEach(a => a.sound());
