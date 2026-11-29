const animaux = ["Orque", "Dauphin","Baleine","Lamantin", "Physeteroidea", "Phocidae", "Fourmi" ]
const conteneurCartes = document.getElementById("cartes")
const animauxDisponible = [...animaux]
const cartes = [];
const boutonRejouer = document.getElementById("rejouer")
const message = document.getElementById("message")
let premiereCarte = null;
let deuxiemeCarte = null;
let pairesTrouvees = 0;
let coup = 0;
async function chargerAnimaux(){
    try{
        const choixAnimal = Math.floor(Math.random() * animauxDisponible.length)
        const animal = animauxDisponible[choixAnimal]
        animauxDisponible.splice(choixAnimal, 1)
        const url = `https://fr.wikipedia.org/w/api.php?action=query&titles=${animal}&prop=pageimages&piprop=thumbnail&pithumbsize=400&format=json&origin=*`;
        const response = await fetch (url);
        const data  = await response.json();
        const pages = Object.values(data.query.pages);
        console.log("Animal choisi :", animal, "Page reçue :", pages[0]);
        if(pages[0].thumbnail=== undefined){
            return;
        }
        const sourceImage = pages[0].thumbnail.source
        for (let i =0 ; i < 2; i++){        
            const carte = document.createElement("button");
            carte.dataset.animal = animal;
            carte.classList.add("carte")
            const image = document.createElement("img");
            image.src = sourceImage;
            image.alt = `Image qui reprente l'animal : ${pages[0].title}`
            carte.appendChild(image)
            cartes.push(carte)

            carte.addEventListener("click", function(){
                if(deuxiemeCarte !== null){
                    return;
                }
                if (carte === premiereCarte){
                    return
                }
                carte.classList.add("retournee");
                if (premiereCarte === null){
                    premiereCarte = carte
                }else {
                    deuxiemeCarte = carte
                    coup ++;
                    if (premiereCarte.dataset.animal === deuxiemeCarte.dataset.animal){
                        console.log("Paire trouvé")
                        pairesTrouvees ++;
                        if (pairesTrouvees === cartes.length / 2){
                            message.textContent = `Bravo, toutes les paires sont trouvées  en ${coup} coup(s)! `
                            boutonRejouer.removeAttribute("hidden")

                        }
                        premiereCarte.disabled = true ;
                        deuxiemeCarte.disabled = true ;
                        premiereCarte = null;
                        deuxiemeCarte = null;
                    }else{
                        setTimeout(function(){
                            premiereCarte.classList.remove("retournee");
                            deuxiemeCarte.classList.remove("retournee");
                            premiereCarte = null;
                            deuxiemeCarte = null;
                        }, 1000)  
                    }
                }
            })
        }

    }catch(error){
        console.error("Impossible de charger l'animal :", error);
    }
}

async function preparerPartie(){
    message.textContent = "Chargement des cartes..."
            while(cartes.length < 8 && animauxDisponible.length > 0){
                await chargerAnimaux()
            }
            if (cartes.length < 8){
                message.textContent = "Pas assez d'images disponibles pour démmarrer la partie."
                boutonRejouer.hidden= false;
                return;
            }
            message.textContent="";
            melangerCartes()
}

function melangerCartes(){
    for (let i = cartes.length - 1; i > 0; i-- ){
        const j = Math.floor(Math.random() * (i + 1))
        const carteTemp = cartes[i];
        cartes[i] = cartes[j]
        cartes[j] = carteTemp
    }
    for (let i = 0; i < cartes.length; i++ ){
        conteneurCartes.appendChild(cartes[i])
    }
}

boutonRejouer.addEventListener("click", function(){
    console.log("Nouvelle partie");
    coup = 0;
    pairesTrouvees = 0;
    message.textContent = "";
    boutonRejouer.hidden = true;
    conteneurCartes.textContent = "";
    cartes.length = 0;
    animauxDisponible.length = 0;
    animauxDisponible.push(...animaux);
    preparerPartie();
})

preparerPartie()
