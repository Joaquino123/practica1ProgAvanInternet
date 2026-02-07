
class Tamagochi {
    private nombre: string;
    private hambre: number;
    private energia: number;
    private estadoAnimo: "feliz" | "normal" | "triste" | "cansado" | "muerto" = "normal";
    private vivo: boolean;

    constructor(nombre: string) {
        this.nombre = nombre;
        this.hambre = 40;
        this.energia = 40;
        this.vivo = true;
    }

    public comer(comida: number) {
        if (this.vivo) {
            if (this.hambre + comida <=100 && this.energia + comida <=100) {
                this.hambre += comida;
                this.energia += comida;
                console.log("estoy comiendo")
                this.estaVivo();
                this.actualizarEstado();
            }else{
                console.log("no puedo comer, estoy muy lleno")
            }
        } else {
            console.log("no puedo comer, estoy muerto :D")
        }
    }

    public dormir() {
        if (this.vivo) {
            if (this.energia + 5 <= 100) {
                this.hambre -= 5;
                this.energia += 5;
                console.log("estoy durmiendo zzzzz")
                this.estaVivo();
                this.actualizarEstado();
            } else {
                console.log("no puedo dormir, tengo mucha energia")
            }
        } else {
            console.log("mi sueño es para siempre 😢")
        }
    }

    public jugar() {
        if (this.vivo) {
            this.energia -= 5;
            this.hambre -= 3;
            console.log("estoy jugando");
            this.estaVivo();
            this.actualizarEstado();
        } else {
            console.log("no puedo jugar, estoy muerto 😢")
        }
    }

    private estaVivo() {
        if (this.hambre <= 0 || this.energia <= 0) {
            this.vivo = false;

            console.log("me morí :D")
        }
    }

    private actualizarEstado() {
        if (this.vivo) {
            if (this.hambre > 85 && this.energia < 85) {
                this.estadoAnimo = "feliz";
            } else if (this.hambre > 65 && this.energia > 60) {
                this.estadoAnimo = "normal";
            } else if (this.hambre > 30 || this.energia > 30) {
                this.estadoAnimo = "cansado";
            } else if (this.hambre > 10 || this.energia > 20) {
                this.estadoAnimo = "cansado";
            }
        } else {
            this.estadoAnimo = "muerto";
        }
    }

    public mostrarEstado(){
        console.log("estoy ",this.estadoAnimo)
    }
}
export { Tamagochi };