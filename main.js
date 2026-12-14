let num = document.querySelectorAll(".num")
let displayInput = document.querySelector(".displayInput")
let sign = document.querySelectorAll(".sign")
let equal = document.querySelector(".equal")
let removeElement = document.querySelectorAll(".remove-element");
let dot = document.querySelector(".dot");

num.forEach(n => {
    n.addEventListener("click", (e) => {
        displayInput.value += e.target.textContent
    })
})

sign.forEach(btn => {
    btn.addEventListener("click", (e) => {
        let operator = e.target.dataset.sign;
        let value = displayInput.value;
        let lastChar = value.slice(-1);

        if (value === "") return;

        if (["+", "-", "*", "/"].includes(lastChar)) {
            return;
        }

        displayInput.value += operator;
    });
});

equal.addEventListener("click", () => {
    let value = displayInput.value;
    let lastChar = value.slice(-1);

    if (value === "") return;

    if (["+", "-", "*", "/"].includes(lastChar)) return;

    let res = eval(
        value.replaceAll("✕", "*").replaceAll("÷", "/")
    );

    if (Number.isFinite(res)) {
        displayInput.value = res;
    } else {
        displayInput.value = "";
    }
});

removeElement.forEach(btn => {
    btn.addEventListener("click", (e) => {

        if (e.target.classList.contains("c")) {
            displayInput.value = "";
        }

        if (e.target.classList.contains("r")) {
            displayInput.value = displayInput.value.slice(0, -1);
        }

    });
});

dot.addEventListener("click", () => {
    let lastNumber = displayInput.value.split(/[+\-*/]/).pop();

    if (lastNumber === "") {
        displayInput.value += "0.";
    }
    else if (!lastNumber.includes(".")) {
        displayInput.value += ".";
    }
});