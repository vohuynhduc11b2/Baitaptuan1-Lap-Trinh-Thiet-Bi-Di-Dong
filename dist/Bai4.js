"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangle = void 0;
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    // Tính diện tích
    getDT() {
        return this.width * this.height;
    }
    // Tính chu vi
    getCV() {
        return 2 * (this.width + this.height);
    }
    // Hiển thị thông tin
    displayInfo() {
        console.log(`Width: ${this.width}, Height: ${this.height}, Area: ${this.getDT()}, Perimeter: ${this.getCV()}`);
    }
}
exports.Rectangle = Rectangle;
