export class Book {
  title: string;
  author: string;
  year: number;

  constructor(title: string, author: string, year: number) {
    this.title = title;
    this.author = author;
    this.year = year;
  }

  displayInfo(): void {
    console.log(`Tác phẩm: ${this.title}, Tác giả: ${this.author}, Năm xuất bản: ${this.year}`);
  }
}
