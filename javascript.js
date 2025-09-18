document.getElementById("botao").onclick = function () {
    let senha = document.querySelector('.digite_2').value;

    if (senha === "0603200908112008") {
        window.location.href="index2.html";
    } else {
        alert("Você nao é a Esther")
  }
};
