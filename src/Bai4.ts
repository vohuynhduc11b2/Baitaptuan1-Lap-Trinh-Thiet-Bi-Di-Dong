export class Rectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  // Tính diện tích
  getDT(): number {
    return this.width * this.height;
  }

  // Tính chu vi
  getCV(): number {
    return 2 * (this.width + this.height);
  }

  // Hiển thị thông tin
  displayInfo(): void {
    console.log(
      `Width: ${this.width}, Height: ${this.height}, Area: ${this.getDT()}, Perimeter: ${this.getCV()}`
    );
  }
}
