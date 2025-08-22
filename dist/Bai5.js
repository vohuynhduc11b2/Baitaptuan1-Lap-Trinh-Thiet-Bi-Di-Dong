"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
class BankAccount {
    constructor(initialBalance = 0) {
        this.balance = initialBalance;
    }
    // Nạp tiền
    deposit(amount) {
        if (amount <= 0) {
            console.log("So tien phai lon hon 0.");
            return;
        }
        this.balance += amount;
        console.log(`da nap: ${amount}. So du moi: ${this.balance}`);
    }
    // Rút tiền
    withdraw(amount) {
        if (amount <= 0) {
            console.log("So tien phai lon hon 0.");
            return;
        }
        if (amount > this.balance) {
            console.log("So du khong du.");
            return;
        }
        this.balance -= amount;
        console.log(`Da rut: ${amount}. So du hien tai: ${this.balance}`);
    }
    // Xem số dư
    getBalance() {
        return this.balance;
    }
}
exports.BankAccount = BankAccount;
