function resolver() {
    const input = document.getElementById('equacao');
    const display = document.getElementById('resultado');

    try {
        // eval faz a mágica de calcular a string
        display.innerText = "Resultado: " + eval(input.value);
    } catch (e) {
        display.innerText = "Erro na conta!";
    }
}