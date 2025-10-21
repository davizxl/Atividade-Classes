// Atividade 4


class Cachorro {
    constructor(nome, raca) {
        this.nome = nome;
        this.raca = raca;
    }

    latir() {
        console.log(`Au au!! Eu sou o ${this.nome}, da raça ${this.raca}.`);
    }
}

let dog1 = new Cachorro('Rex', 'Pastor Alemão');
dog1.latir();

let dog2 = new Cachorro('Luna', 'Labrador');
dog2.latir();

let dog3 = new Cachorro('Bolt', 'Husky Siberiano');
dog3.latir();

