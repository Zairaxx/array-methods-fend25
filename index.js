// DOM - Document Object Model

let name = "Brandon"

// HITTA ELEMENT
let container = document.querySelector("#container")

// SKAPA ELEMENT

let greeting = document.createElement("h2");

// GE ELEMENT VÄRDEN/ATTRIBUT

greeting.innerText = `Välkommen ${name}`

// PLACERA ELEMENT I DOM:EN

container.append(greeting)

// STYLA ELEMENT

greeting.style.background = "black";
greeting.style.color = "white";