function CalcularMedia(){
    let value1 = Number(document.getElementById("valor1").value);
    let value2 = Number(document.getElementById("valor2").value);
    let value3 = Number(document.getElementById("valor3").value);
    let value4 = Number(document.getElementById("valor4").value);
    let Resultado = document.getElementById("MediaTotal")
    let aprovadoimg = document.getElementById("Aprovado")
    let reprovadoimg = document.getElementById("Reprovado")

    if (
        document.getElementById("valor1").value.trim() === "" ||
        document.getElementById("valor2").value.trim() === "" ||
        document.getElementById("valor3").value.trim() === "" ||
        document.getElementById("valor4").value.trim() === ""
    ) {
        Resultado.innerHTML = `⚠ Por favor, revise e insira todos os valores antes de calcular.`;
        return;
    }

    let media = (value1 + value2 + value3 + value4) / 4

    if (media >= 6){
      Resultado.innerHTML = `A Sua média final é de ${media.toFixed(2)} você foi aprovado!`;
      aprovadoimg.style.display = "block";
      reprovadoimg.style.display = "none";
    }else{
      Resultado.innerHTML = `A Sua média final é de ${media.toFixed(2)} você foi reprovado!`;
      aprovadoimg.style.display = "none";
      reprovadoimg.style.display = "block";
    }
}