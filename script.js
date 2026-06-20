const display = document.getElementById("dis");

document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", () => {

        if (display.value === "0" || display.value === "Error") {
            display.value = "";
        }

        display.value += button.value;
    });
});

document.querySelector(".eq").addEventListener("click", () => {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
});

document.querySelector(".ac").addEventListener("click", () => {
    display.value = "0";
});

document.querySelector(".dl").addEventListener("click", () => {
    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }
});