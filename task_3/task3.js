// Завдання 3 - Класи Shape, Circle, Rectangle

class Shape {
  constructor(color) {
    this.color = color;
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color);
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius ** 2;
  }

  perimeter() {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(color, width, height) {
    super(color);
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }
}

const circle = new Circle("червоний", 5);
const rectangle = new Rectangle("синій", 4, 7);

console.log(`Коло:`);
console.log(`  Колір: ${circle.color}`);
console.log(`  Площа: ${circle.area().toFixed(2)}`);
console.log(`  Периметр: ${circle.perimeter().toFixed(2)}`);

console.log(`Прямокутник:`);
console.log(`  Колір: ${rectangle.color}`);
console.log(`  Площа: ${rectangle.area()}`);
console.log(`  Периметр: ${rectangle.perimeter()}`);
