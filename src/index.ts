import { Tamagochi } from "./Tamagochi";
import { Comida } from "./Comida";

const pet=new Tamagochi("Pou");
const opcion=new Comida();

pet.comer(opcion.getPizza);
pet.dormir();
pet.jugar();
pet.mostrarEstado();

