"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Comida = void 0;
class Comida {
    constructor() {
        this.veneno = -100;
        this.pizza = 40;
        this.hamburguesa = 23;
        this.tresTacos = 25;
        this.frijoles = 30;
        this.papa = 20;
    }
    get getVeneno() {
        return this.veneno;
    }
    get getPizza() {
        return this.pizza;
    }
    get getHamburguesa() {
        return this.hamburguesa;
    }
    get getTresTacos() {
        return this.tresTacos;
    }
    get getFrijoles() {
        return this.frijoles;
    }
    get getPapa() {
        return this.papa;
    }
}
exports.Comida = Comida;
