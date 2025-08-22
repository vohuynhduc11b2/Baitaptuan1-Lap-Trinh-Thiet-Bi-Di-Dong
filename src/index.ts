import { Person } from "./Bai1";
import { Student } from "./Bai2";
import {Car} from "./Bai3"
import { Rectangle } from "./Bai4";
import { BankAccount } from "./Bai5";
import { Book } from "./Bai6";
import { User } from "./Bai7";
import { Product } from "./Bai8";
import { Animal } from "./Bai9";
const b1 = new Person("Huynh Duc", 22);
console.log(b1)

const b2=new Student("Huynh Duc", 22,"DHKTPM18CTT")
console.log(b2)

const car1 = new Car("Honda", "CRV", 2020);
car1.showInfo(); 

const car2 = new Car("Mercedes", "GLC300", 2020);
car2.showInfo(); 

const Rec = new Rectangle(5,5)
Rec.displayInfo();

const account = new BankAccount(2000);
account.getBalance();    
account.deposit(600);    
account.withdraw(200);   
account.withdraw(3000);  

const book = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941);
book.displayInfo();

const u1 = new User("Đức");
u1.displayInfo();  
console.log(u1.Name); 

u1.Name = "Đức 1 Đức";      
u1.displayInfo();     
u1.Name = "";         

const products: Product[] = [
  new Product("Sách1", 120),
  new Product("Sách2", 1220),
  new Product("Tai nghe", 50),
  
];
const filtered = products.filter(p => p.price > 100);

console.log("Danh sách sản phẩm giá > 100:");
filtered.forEach(p => p.displayInfo());

//Bai9

class Dog implements Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  sound(): void {
    console.log(`${this.name} sủa: Go Go`);
  }
}

class Cat implements Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  sound(): void {
    console.log(`${this.name} kêu: Mew Meww`);
  }
}

// Sử dụng
const animals: Animal[] = [
  new Dog("Cún con"),
  new Cat("Mèo mun"),
];

animals.forEach(a => a.sound());
