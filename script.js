const animaux = ["Orque", "Dauphin","Baleine","Lamantin", "Physeteroidea", "Phocidae" ]
const conteneurCartes = document.getElementById("cartes")
const animauxDisponible = [...animaux]
const cartes = [];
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
        const sourceImage = pages[0].thumbnail.source
        for (let i =0 ; i < 2; i++){        
            const carte = document.createElement("button");
            carte.classList.add("carte")
            const image = document.createElement("img");
            image.src = sourceImage;
            image.alt = `Image qui reprente l'animal : ${pages[0].title}`
            carte.appendChild(image)
            cartes.push(carte)
            carte.addEventListener("click", function(){
            carte.classList.add("retournee")
            })
        }

    }catch(error){
        console.error("Impossible de charger l'animal :", error);
    }
}

async function preparerPartie(){
            for(let i = 0; i < 4; i++){
                await chargerAnimaux()
            }
            console.log("Nombre de cartes :", cartes.length);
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

preparerPartie()
