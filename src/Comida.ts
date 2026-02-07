class Comida{
    private veneno:number;
    private pizza:number;
    private hamburguesa:number;
    private tresTacos:number;
    private frijoles:number;
    private papa:number;

    constructor(){
        this.veneno=-100;
        this.pizza=40;
        this.hamburguesa=23;
        this.tresTacos=25;
        this.frijoles=30;
        this.papa=20;
    }

    get  getVeneno(): number {
        return this.veneno;
    }
    get getPizza(): number{
        return this.pizza;
    }

    get getHamburguesa(): number{
        return this.hamburguesa;
    }

    get getTresTacos(): number{
        return this.tresTacos;
    }
    get getFrijoles(): number{
        return this.frijoles;
    }
    get getPapa():number{
        return this.papa;
    }

}
export {Comida};