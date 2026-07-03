var welcomepage = document.getElementById("welcomepage");
console.log("Hey Welcome");

var button = document.getElementById("nbutton");
console.log(button);

function changeText() {
    welcomepage.innerHTML = "Welcome to India";
}

function add() {
    var number1 = document.getElementById("num1");
    var number2 = document.getElementById("num2");
    var result = document.getElementById("result");

    var total = Number(number1.value) + Number(number2.value);

    result.innerHTML = "Result: " + total;
}