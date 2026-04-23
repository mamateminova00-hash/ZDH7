class Vehicle {
    #speed = 0;

    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }

    accelerate(amount) {
        this.#speed += amount;
             console.log(`${this.brand} разогнался до ${this.#speed} км/ч.`);
    }

    move() {
        console.log("Транспорт движется...");
    }
}

class Car extends Vehicle {
    constructor(brand, model, fuelType) {
        super(brand, model);
        this.fuelType = fuelType;
    }

    move() {
        console.log(`${this.brand} едет по дороге на топливе: ${this.fuelType}.`);
    }
}

class Airplane extends Vehicle {
    constructor(brand, model, airline) {
        super(brand, model);
        this.airline = airline;
    }

    move() {
        console.log(`${this.brand} компании ${this.airline} летит в облаках.`);
    }
}

const myTesla = new Car("Tesla", "Model 3", "Электричество");
const myTruck = new Car("Volvo", "FH16", "Дизель");
const myBoeing = new Airplane("Boeing", "747", "Air Astana");

myTesla.move();
myTesla.accelerate(60);

myBoeing.move();
myBoeing.accelerate(800);

myTruck.move();