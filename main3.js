// Atividade 3

class Carrp {
    constructor(modelo) {
        this.modelo = modelo;
        this.velocidade = 50;
    }

    acelerar() {
        this.velocidade += 10;
        }

        frear() {
            this.velocidade -= 10;
            if (this.velocidade < 0) {
                this.velocidade = 0;
            }
        }

        mostrar_velocidade() {
            console.log(console.log(`A velocidade atual do ${this.modelo} é ${this.velocidade} km/h.`));
        }
        
    }

let carro1 = new Carrp('Corolla');
carro1.acelerar();
carro1.frear();
carro1.mostrar_velocidade();
