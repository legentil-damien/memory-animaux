const animaux = ["Orque", "Dauphin","Baleine","Lamantin", "Physeteroidea", "Phocidae" ]
const conteneurCartes = document.getElementById("cartes")
const animauxDisponible = [...animaux]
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
            const image = document.createElement("img");
            image.src = sourceImage;
            image.alt = `Image qui reprente l'animal : ${pages[0].title}`
            conteneurCartes.appendChild(image)
        }

    }catch(error){
        console.error("Impossible de charger l'animal :", error);
    }
}
for(let i = 0; i < 4; i++){
    chargerAnimaux()
}

