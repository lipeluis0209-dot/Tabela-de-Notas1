export function calcularMedia(n1,n2,n3){
    return (n1 + n2 + n3) / 3
}

export function definirStatus(media){
    if(media < 4){
        return "Reprovado"
    }
    else if(media >= 4 && media <=6){
        return "Recuperação"
    }
    else{
        return "Aprovado"
    }
}

function calcularTabela(){

    let linhas = document.querySelectorAll("tbody tr")

    linhas.forEach(function(linha){

        let colunas = linha.querySelectorAll("td")

        let nota1 = Number(colunas[1].textContent)
        let nota2 = Number(colunas[2].textContent)
        let nota3 = Number(colunas[3].textContent)

        let media = calcularMedia(nota1, nota2, nota3)

        colunas[4].textContent = media.toFixed(1)

        let status = definirStatus(media)

        colunas[5].textContent = status

    })
}

calcularTabela()