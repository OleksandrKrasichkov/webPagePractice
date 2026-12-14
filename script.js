let elementToEverything = {
    "fire" : {
        "color": "rgb(128, 0, 0)",
        "icon": "🔥",
        "images": ["images/fire1.jpg", "images/fire2.jpg", "images/fire3.jpg"],
        "footer" : "footers/fireFooter.png",

    },
    "water" : {
        "color": "rgb(65, 105, 225)",
        "icon": "💧",
        "images": ["images/water1.jpg", "images/water2.jpg", "images/water3.jpg"],
        "footer" : "footers/waterFooter.png",

    },    
    "wind" : {
        "color": "rgb(185, 203, 255)",
        "icon": "💨",
        "images": ["images/wind1.jpg", "images/wind2.jpg", "images/wind3.jpg"],
        "footer" : "footers/windFooter.png",
    },
    "earth" : {
        "color": "rgb(46, 139, 87)",
        "icon": "🌱",
        "images": ["images/earth1.jpg", "images/earth2.jpg", "images/earth3.jpg"],
        "footer" : "footers/earthFooter.png",
    },

    


};
let allStuff = location.search.slice(1).split("&");
let phrase = allStuff[0];
let element = allStuff[1];
phrase = phrase.slice(10);
element = element.slice(8);
let realPhrase = "";
for(let letter of phrase){
    if(letter == "+") letter = " ";
    realPhrase += letter;
}
phrase = realPhrase;
phrase = decodeURIComponent(phrase);
console.log(element + " " + phrase);
document.body.style.backgroundColor = elementToEverything[element]["color"];
document.getElementById("phrase").innerText += (" " + phrase);
document.getElementById("element").innerText += (" " + element + elementToEverything[element]["icon"]);

let image = document.getElementById("image");
let currentIndex = Math.trunc(Math.random() * elementToEverything[element]["images"].length);
image.src = elementToEverything[element]["images"][currentIndex];
image.title = image.src.split("/").pop();

let footer = document.getElementById("footer");
footer.src = elementToEverything[element]["footer"];
footer.title = footer.src.split("/").pop();

let arrow = document.getElementById("arrow");
let counter = 0;
for (let letter of phrase){
    if(letter == " ") continue;
    counter++;
}
arrow.style.transform = `rotate(${-counter * 10}deg)`;
arrow.title = arrow.src.split("/").pop() + " " + counter*10 + " deg";

let nextButton = document.getElementById("nextButton");
let previousButton = document.getElementById("previousButton");
nextButton.style.borderColor = elementToEverything[element]["color"];
previousButton.style.borderColor = elementToEverything[element]["color"];
nextButton.addEventListener("click", function(){
    currentIndex++;
    currentIndex = currentIndex % elementToEverything[element]["images"].length;
    image.src = elementToEverything[element]["images"][currentIndex];
    image.title = image.src.split("/").pop();
})
previousButton.addEventListener("click", function(){
    currentIndex--;
    if(currentIndex <= -1) currentIndex = elementToEverything[element]["images"].length - 1;
    image.src = elementToEverything[element]["images"][currentIndex];
    image.title = image.src.split("/").pop();
})

let previousArrow = document.getElementById("previousButtonArrow");
let nextArrow = document.getElementById("nextButtonArrow");
previousArrow.title = previousArrow.src.split("/").pop();
previousArrow.title = "previous" + previousArrow.title.split("next")[1];
nextArrow.title = nextArrow.src.split("/").pop();




