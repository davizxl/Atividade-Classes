/*
Objetivo: Trabalhar com métodos que manipulam atributos numéricos.
Crie uma classe Produto com:
Atributos: nome, preco, estoque
Métodos:
comprar(qtd): reduz o estoque
repor(qtd): aumenta o estoque
mostrar_estoque(): imprime o estoque atual
Garanta que o método comprar() não permita que o estoque fique negativo.
*/

class Produto {
    constructor(nome, preco, estoque) {
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    repor(qtd) {
        if (qtd > this.estoque) {
            console.log(`Estoque insuficiente para comprar ${qtd} unidades de ${this.nome}. Estoque atual: ${this.estoque}`);
        } else {
            this.estoque -= qtd;
            console.log(`estoque atualizado apos comprar ${qtd} unidades de ${this.nome}. Estoque atual: ${this.estoque}`);
        }
    }

    comprar(qtd) {
        this.estoque += qtd;
        console.log(`estoque atualizado apos repor ${qtd} unidades de ${this.nome}. Estoque atual: ${this.estoque}`);
    }

    mostrar_estoque() {
        console.log(`O estoque atual de ${this.nome} é: ${this.estoque}`);
    }
}

let produto1 = new Produto('Caneta', 2.5, 100);
produto1.mostrar_estoque();
produto1.repor(20);
produto1.comprar(10);
produto1.repor(200);
produto1.mostrar_estoque();
