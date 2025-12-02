let secondContainer = document.querySelector("#secondHolder");

createBoxes(16);

function createBoxes(num) {
    secondContainer.innerHTML = "";
    let colorButtonOn = false;
    let colorButton = document.querySelector("#colorButton");
    colorButton.addEventListener("click",()=>{ colorButtonOn = true});

    for (let i = 0; i < num * num; i++) {
        let Box = document.createElement("div");
        Box.style.height = `${596 / num}px`;
        Box.style.width = `${596 / num}px`;
        Box.addEventListener("mouseenter", (e) => {
            if (colorButtonOn == true) 
            {
                let red = Math.random() * 256;
                let green = Math.random() * 256;
                let blue = Math.random() * 256;
                e.target.style.backgroundColor = `rgba(${red}, ${green}, ${blue})`;
            }
            else
            {
                e.target.style.backgroundColor = 'black';
            }
        });
        secondContainer.append(Box);
    }

}

let inputButton = document.querySelector("#inputButton");
inputButton.addEventListener("click", () => {
    let num = parseInt(prompt("Enter value from 1–100"));
    if (num > 0 && num <= 100) {
        createBoxes(num);
    }
    else {
        createBoxes(100);
    }
});



