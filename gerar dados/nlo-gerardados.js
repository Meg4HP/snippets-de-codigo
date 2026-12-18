function gerarNome() {
    const primeirosNomes = [
        "Ana", "João", "Maria", "Carlos", "Lucas", "Sofia", "Pedro", "Fernanda", "Eduardo",
        "Isabela", "Gustavo", "Beatriz", "Ricardo", "Patrícia", "Roberto", "Juliana",
        "Felipe", "Larissa", "Thiago", "Julio", "Cláudia", "Vitor", "Bruna", "Renato", "Vanessa"
    ];

    const sobrenomes = [
        "Silva", "Santos", "Oliveira", "Costa", "Pereira", "Almeida", "Martins", "Rodrigues",
        "Melo", "Dias", "Souza", "Nascimento", "Barbosa", "Araujo", "Cavalcanti", "Campos",
        "Pinto", "Lima", "Carvalho", "Gomes", "Ferreira", "Ribeiro", "Castro", "Mendes",
        "Azevedo", "Fernandes", "Morais", "Vieira", "Faria", "Pimentel"
    ];

    const terceirosNomes = [
        "Lima", "Gomes", "Ribeiro", "Ferreira", "Mendes", "Azevedo", "Carvalho", "Fernandes",
        "Figueiredo", "Moura", "Rocha", "Teixeira", "Silveira", "Lopes", "Santana", "Pereira",
        "Alves", "Sá", "Castro", "Machado", "Fontes", "Mello", "Pimentel", "Tavares", "Barreto",
        "Assis", "Leal", "Cunha", "Rezende", "Borges"
    ];

    const primeiroNome = primeirosNomes[Math.floor(Math.random() * primeirosNomes.length)];
    const sobrenome = sobrenomes[Math.floor(Math.random() * sobrenomes.length)];

    let terceiroNome;
    do {
        terceiroNome = terceirosNomes[Math.floor(Math.random() * terceirosNomes.length)];
    } while (terceiroNome === sobrenome);

    return `${primeiroNome} ${sobrenome} ${terceiroNome}`;
}

function gerarEmail(nome) {
    const nomeFormatado = nome
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "")
        .toLowerCase();

    const dia = String(Math.floor(Math.random() * 31) + 1).padStart(2, "0");
    const mes = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");

    const dominios = ["@gmail.com", "@hotmail.com", "@outlook.com", "@yahoo.com", "@icloud.com"];
    const dominio = dominios[Math.floor(Math.random() * dominios.length)];

    return `${nomeFormatado}${dia}${mes}${dominio}`;
}

function gerarCPF() {
    let cpf = "";

    function cpfInvalido(cpf) {
        return /^(\d)\1+$/.test(cpf);
    }

    function calcularDigito(cpfParcial, fatorInicial) {
        let soma = 0;

        for (let i = 0; i < cpfParcial.length; i++) {
            soma += parseInt(cpfParcial[i]) * (fatorInicial - i);
        }

        let resto = soma % 11;
        return resto < 2 ? 0 : 11 - resto;
    }

    do {
        cpf = "";

        for (let i = 0; i < 9; i++) {
            cpf += Math.floor(Math.random() * 10);
        }

        cpf += calcularDigito(cpf, 10);
        cpf += calcularDigito(cpf, 11);

    } while (cpfInvalido(cpf));

    return cpf;
}

function gerarTelefone() {
    const ddd = Math.floor(Math.random() * (99 - 11 + 1)) + 11;
    const comDigito9 = Math.random() < 0.5;

    let numero;
    if (comDigito9) {
        numero = `9${Math.floor(10000000 + Math.random() * 90000000)}`;
    } else {
        numero = `${Math.floor(10000000 + Math.random() * 90000000)}`;
    }

    return `${ddd}${numero}`;
}

/* use assim:
let nomePreDefinido = gerarNome();
let emailPreDefinido = gerarEmail(nomePreDefinido);
let cpfPreDefinido = gerarCPF();
let telefonePreDefinido = gerarTelefone();
*/