<?php
// base de nomes e sobrenomes
$primeirosNomes = [
    "Ana", "João", "Maria", "Carlos", "Lucas", "Sofia", "Pedro", "Fernanda", "Eduardo", 
    "Isabela", "Gustavo", "Beatriz", "Ricardo", "Patrícia", "Roberto", "Juliana", 
    "Felipe", "Larissa", "Thiago", "Julio", "Cláudia", "Vitor", "Bruna", "Renato", "Vanessa"
];
$sobrenomes = [
    "Silva", "Santos", "Oliveira", "Costa", "Pereira", "Almeida", "Martins", "Rodrigues", 
    "Melo", "Dias", "Souza", "Nascimento", "Barbosa", "Araujo", "Cavalcanti", "Campos", 
    "Pinto", "Lima", "Carvalho", "Gomes", "Ferreira", "Ribeiro", "Castro", "Mendes", 
    "Azevedo", "Fernandes", "Morais", "Vieira", "Faria", "Pimentel"
];
$terceirosNomes = [
    "Lima", "Gomes", "Ribeiro", "Ferreira", "Mendes", "Azevedo", "Carvalho", "Fernandes", 
    "Figueiredo", "Moura", "Rocha", "Teixeira", "Silveira", "Lopes", "Santana", "Pereira", 
    "Alves", "Sá", "Castro", "Machado", "Fontes", "Mello", "Pimentel", "Tavares", "Barreto", 
    "Assis", "Leal", "Cunha", "Rezende", "Borges"
];

// gerar nome aleatório
$primeiroNome = $primeirosNomes[array_rand($primeirosNomes)];
$sobrenome = $sobrenomes[array_rand($sobrenomes)];

do {
    $terceiroNome = $terceirosNomes[array_rand($terceirosNomes)];
} while ($terceiroNome == $sobrenome);

$nomeCompleto = $primeiroNome . " " . $sobrenome . " " . $terceiroNome;

// gerar email com base no nome + data de nasc aleatoria
$nomeFormatado = strtolower(preg_replace('/\s+/', '', iconv('UTF-8', 'ASCII//TRANSLIT', $nomeCompleto)));
$dataNascimento = str_pad(rand(1, 31), 2, '0', STR_PAD_LEFT) . str_pad(rand(1, 12), 2, '0', STR_PAD_LEFT);
$emailDomains = ["@gmail.com", "@hotmail.com", "@outlook.com", "@yahoo.com", "@icloud.com"];
$dominio = $emailDomains[array_rand($emailDomains)];

$email = $nomeFormatado . $dataNascimento . $dominio;

// gerar cpf válido
$cpf = "";

for ($i = 0; $i < 9; $i++) {
    $cpf .= rand(0, 9);
};

$cpf .= calcularDigitoVerificador($cpf, 1);
$cpf .= calcularDigitoVerificador($cpf, 2);

function calcularDigitoVerificador($cpf, $digito) {
    $soma = 0;
    $multiplicador = ($digito === 1) ? 10 : 11;
    for ($i = 0; $i < strlen($cpf); $i++) {
        $soma += (int)$cpf[$i] * ($multiplicador - $i);
    }

    $resto = $soma % 11;
    $digitoVerificador = ($resto < 2) ? 0 : 11 - $resto;

    return $digitoVerificador;
};

// gerar telefone (com ou sem 9 - 50% de chance pra cada)
$ddd = rand(11, 99);

$comDigito9 = rand(0, 1) === 1;

if ($comDigito9) {
    $telefone = $ddd . "9" . rand(10000000, 99999999); // 8 dígitos + 9
} else {
    $telefone = $ddd . rand(10000000, 99999999); // 8 dígitos sem 9
};
?>