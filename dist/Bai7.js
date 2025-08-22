"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(name) {
        this.name = name;
    }
    get Name() {
        return this.name;
    }
    set Name(newName) {
        if (newName.trim().length === 0) {
            console.log("Tên không được để trống");
            return;
        }
        this.name = newName;
    }
    displayInfo() {
        console.log(`Tên người dùng: ${this.name}`);
    }
}
exports.User = User;
