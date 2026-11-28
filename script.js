const animaux = ["Orque", "Dauphin","Baleine","Lamantin", "Physeteroidea", "Phoques" ]
const imageAnimal = document.getElementById("animal")
async function chargerAnimaux(){
    try{
        const choixAnimal = Math.floor(Math.random() * animaux.length)
        const animal = animaux[choixAnimal]
        const url = `https://fr.wikipedia.org/w/api.php?action=query&titles=${animal}&prop=pageimages&piprop=thumbnail&pithumbsize=400&format=json&origin=*`;
        const response = await fetch (url);
        const data  = await response.json();
        const pages = Object.values(data.query.pages);
        console.log("Animal choisi :", animal, "Page reçue :", pages[0]);
        const sourceImage = pages[0].thumbnail.source

        imageAnimal.src = sourceImage;
        imageAnimal.alt = `Image qui reprente l'animal : ${pages[0].title}`

    }catch(error){
        console.error("Impossible de charger l'animal :", error);
    }
}
chargerAnimaux()

