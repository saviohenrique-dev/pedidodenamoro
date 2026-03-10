const btn1 = document.getElementById("btn1")
const btn2 = document.getElementById("btn2")

btn1.addEventListener("click", aceitar);
btn2.addEventListener("mouseover", desviar);
btn2.addEventListener("click", desviar);

function aceitar() {
    alert("Você aceitou namorar comigo! :)")
    location.href = "https://youtu.be/SETK2maosQY?si=noJnd4D-5EguQq7z"
}
function geraPosicao(min, max){
    return (Math.random() * (max-min) + min) + "%"
}