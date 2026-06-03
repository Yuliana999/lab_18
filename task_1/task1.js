// Завдання 1 - Функція-конструктор Car

function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year = year;
}

Car.prototype.displayInfo = function () {
  console.log(`Марка: ${this.brand}, Модель: ${this.model}, Рік: ${this.year}`);
};

Car.prototype.drive = function () {
  console.log(`${this.brand} ${this.model} - рух розпочато`);
};

const car1 = new Car("Toyota", "Corolla", 2019);
const car2 = new Car("BMW", "X5", 2021);
const car3 = new Car("Ford", "Mustang", 2020);

car1.displayInfo();
car1.drive();

car2.displayInfo();
car2.drive();

car3.displayInfo();
car3.drive();
