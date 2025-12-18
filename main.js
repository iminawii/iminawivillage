const button = document.getElementById("dark"); //recup le bouton dark
    button.addEventListener('click',() => {  //ajoute un event au click 
        document.body.classList.toggle("dark") // ajoute ou retire la classe dark au body
        if (document.body.classList.contains("dark")) { //si le body est dark 
                    button.textContent = "☀️" //mettre le soleil (mode light)
                } else { //sinon
                    button.textContent = "🌙"; // mettre la lune(dark mode)
                }
    });

const burger = document.getElementById("burger"); //recup le bouton burger
const menu = document.querySelector(".menu"); //recup le menu 

burger.addEventListener("click", () =>{ //ajoute l'event au click le => est une fonction ^^  
    menu.classList.toggle("open"); //ajoute ou retire la class open pour ouvrir ou fermer le menu 
});