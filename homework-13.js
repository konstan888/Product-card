class Drink {
  #temperature;
  constructor(name, volume, price, temperature) {
    if (new.target === Drink) throw new Error;
    this.name = name;
    this.volume = volume;
    this.price = price;
    this.#temperature = 95;
  }
  getDrinkInfo() {
    return `Type of drink: ${this.name}, volume: ${this.volume}, price: ${this.price}, temperature: ${this.#temperature}`;
  }
  getDrinkTemp() {
    return this.#temperature;
  }
  setDrinkTemp(newTemp) {
    if (typeof newTemp === 'number' && newTemp >= 5 && newTemp <= 95) {
      this.#temperature = newTemp;
      return (`Температура выбрана успешно: ${newTemp} градусов, напиток остужается`);
    }

    else {
      console.log('Ошибка: Укажите значение температуры в виде числа в диапазоне от 5 до 95')
    }

  }
  #cookDrink() {
    console.log(`Приготавливается напиток: ${this.name}, объем: ${this.volume} мл., стоимость: ${this.price} р., температура: ${this.getDrinkTemp()} градусов`)
  }
  serveDrink(newTemp) {
    this.#cookDrink();
    if (newTemp !== undefined) {
      return this.setDrinkTemp(newTemp);
    }
    return (`Напиток: ${this.name} подан заказчику`);
  }
}
class Espresso extends Drink {
  constructor(name, volume, price, beanType, roastLevel) {
    super(name, volume, price);
    this.beanType = beanType;
    this.roastLevel = roastLevel;
  }
  getDrinkInfo() {
    return `${super.getDrinkInfo()}, тип зерен: ${this.beanType}, степень обжарки: ${this.roastLevel}`;
  }
}

class Cappuccino extends Drink {
  constructor(name, volume, price, milkType, foamThickness) {
    super(name, volume, price);
    this.milkType = milkType;
    this.foamThickness = foamThickness;
  }
  getDrinkInfo() {
    return `${super.getDrinkInfo()}, тип молока: ${this.milkType}, толщина пенки: ${this.foamThickness} см.`;
  }
}

class Latte extends Drink {
  constructor(name, volume, price, milkType, syrop) {
    super(name, volume, price);
    this.milkType = milkType;
    this.syrop = syrop;
  }
  getDrinkInfo() {
    return `${super.getDrinkInfo()}, тип молока: ${this.milkType}, тип сиропа: ${this.syrop}`;
  }
}

const espresso = new Espresso('Двойной Эспрессо', 200, 250, 'Арабика', 'Темная');
const cappuccino = new Cappuccino('Капучино Классик', 200, 300, 'Кокосовое', 2.5);
const latte = new Latte('Карамельный Латте', 250, 320, 'Овсяное', 'Карамель');

class Cafe {
  constructor(name, location) {
    this.name = name;
    this.location = location;
  }
  getCafeInfo() {
    return (`Кафе: ${this.name},  Адрес: ${this.location}`)
  }
  orderDrink(drink) {
    return drink.serveDrink();
  }
  changeDrinkTemp(drink, newTemp) {
    return drink.setDrinkTemp(newTemp);
  }
}

const barakat = new Cafe('Barakat', 'Medina, Central Street, 5');

console.log(barakat.getCafeInfo());

console.log(barakat.orderDrink(latte));
console.log(barakat.changeDrinkTemp(latte, 20));
console.log(barakat.orderDrink(latte));

console.log(espresso.getDrinkInfo());
console.log(cappuccino.getDrinkInfo());
console.log(latte.getDrinkInfo());

console.log(espresso.getDrinkTemp());
console.log(cappuccino.getDrinkTemp());
console.log(latte.getDrinkTemp());