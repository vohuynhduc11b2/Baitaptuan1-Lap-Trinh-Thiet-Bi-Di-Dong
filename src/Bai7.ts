export class User {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  get Name(): string {
    return this.name;
  }

  set Name(newName: string) {
    if (newName.trim().length === 0) {
      console.log("Tên không được để trống");
      return;
    }
    this.name = newName;
  }

  displayInfo(): void {
    console.log(`Tên người dùng: ${this.name}`);
  }
}
