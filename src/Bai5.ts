export class BankAccount {
  private balance: number;

  constructor(initialBalance: number = 0) {
    this.balance = initialBalance;
  }

  // Nạp tiền
  deposit(amount: number): void {
    if (amount <= 0) {
      console.log("So tien phai lon hon 0.");
      return;
    }
    this.balance += amount;
    console.log(`da nap: ${amount}. So du moi: ${this.balance}`);
  }

  // Rút tiền
  withdraw(amount: number): void {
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
  getBalance(): number {
    return this.balance;
  }
}
