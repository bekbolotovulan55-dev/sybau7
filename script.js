
class Transport {
  #speed;     
  #brand;

  constructor(brand, speed) {
    this.#brand = brand;
    this.#speed = speed;
  }

  get brand() {
    return this.#brand;
  }

  get speed() {
    return this.#speed;
  }

  changeSpeed(amount) {
    this.#speed += amount;
    if (this.#speed < 0) this.#speed = 0;
  }

  move() {
    console.log(`${this.#brand} начинает движение.`);
  }
}

class Car extends Transport {
  move() {
    console.log(`${this.brand} едет по дороге на колёсах!`);
  }
}

class Bicycle extends Transport {
  move() {
    console.log(`${this.brand} движется, крутя педали!`);
  }
}

class Scooter extends Transport {
  move() {
    console.log(`${this.brand} катится на электротяге!`);
  }
}

const car1 = new Car("Toyota", 80);
const bike1 = new Bicycle("Stels", 20);
const scooter1 = new Scooter("Xiaomi", 25);

car1.move();
bike1.move();
scooter1.move();

car1.changeSpeed(20);
console.log("Скорость машины:", car1.speed);

bike1.changeSpeed(-5);
console.log("Скорость велосипеда:", bike1.speed);





