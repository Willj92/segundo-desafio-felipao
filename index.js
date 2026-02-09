let vitorias = 180
let derrotas = 105

function calculaSaldo(vitorias, derrotas){
    saldoVitorias = vitorias - derrotas
    return saldoVitorias
}

function calculaRank(saldoVitorias){

    let rank

    if(saldoVitorias <= 10){
        rank = `Ferro`
    } else if(saldoVitorias >= 11 && saldoVitorias <= 20){
        rank = `Bronze`
    } else if(saldoVitorias >= 21 && saldoVitorias <= 50){
        rank = `Prata`
    } else if(saldoVitorias >= 51 && saldoVitorias <= 80){
        rank = `Ouro`
    } else if(saldoVitorias >= 81 && saldoVitorias <= 90){
        rank = `Diamante`
    } else if(saldoVitorias >= 91 && saldoVitorias <= 100){
        rank = `Lendario`
    } else{
        rank = `Imortal`
    }

    return rank
}

let saldo = calculaSaldo(vitorias, derrotas)

console.log(`O Herói tem saldo de ${saldo} e está no rank ${calculaRank(saldo)}!`)