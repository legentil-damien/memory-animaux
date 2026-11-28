const animaux = ["Orque", "Dauphin","Baleine","Lamantin", "Tigre des mers", "Phoques" ]
const imageAnimal = document.getElementById("animal")
async function chargerAnimaux(){
    try{
        const url = `https://fr.wikipedia.org/w/api.php?action=query&titles=Orque&prop=pageimages&piprop=thumbnail&pithumbsize=400&format=json&origin=*`;
        const response = await fetch (url);
        const data  = await response.json();
        const pages = Object.values(data.query.pages);
        const sourceImage = pages[0].thumbnail.source

        imageAnimal.src = sourceImage;
        imageAnimal.alt = `Image qui reprente l'animal : ${pages[0].title}`

    }catch{

    }
}
chargerAnimaux()

