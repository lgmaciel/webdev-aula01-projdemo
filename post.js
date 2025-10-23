function pedirNome() {
    txNome = document.querySelector("input");
    txNome.value="Digite seu nome";

    parTexto = document.createElement("p");
    parTexto.innerText = "Lê a mensagem aí em cima!";
    document.body.appendChild(parTexto);
}

btOk = document.querySelector("button");
btOk.addEventListener("click", pedirNome);
