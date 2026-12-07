//partie de lexport

import { bringDataForCards, bringLogLatCity, bringwheatherData } from './api.js';
import { afficherCartes, addCtegoriesToSelect, addWhetherInfosAndConseilles } from './ui.js';

let data = [];

//partie de la declaration des variables

export const cartContainer = document.getElementById("cartContainer");
export const SelectionProduct = document.getElementById("SelectionProduct");
const SearchInput = document.getElementById("SearchInput");
const sorts = document.getElementById("sorts");
const header = document.getElementById("header");
const closeAside = document.getElementById("closeAside");
const openAside = document.getElementById("openAside");
const aside = document.querySelector('aside');
const bodi = document.querySelector('body');
const ajoutPlante = document.getElementById("ajoutPlante");
const formAjoutPlante = document.getElementById("formAjoutPlante");
const main = document.querySelector('main');

const formAjoutPlanteContainer = document.getElementById("formAjoutPlanteContainer");
export const formmodifierContanair = document.getElementById("formmodifierContanair");
export const formModifier = document.getElementById("formModifier")


//les variable entre la form
let namePlant = document.getElementById("namePlant")
let scientificName = document.getElementById("scientificName")
let category = document.getElementById("categoryPlant")
let exposition = document.getElementById("exposition")
let watering = document.getElementById("watering")
let quantity = document.getElementById("quantity")
let price = document.getElementById("price")
let image = document.getElementById("image")
let imageDisplay = document.getElementById("imageDisplay")


//les variable de meteo
let meteoContainer = document.getElementById("meteoContainer");
let meteoInput = meteoContainer.querySelector('select');
let villeSearch = meteoContainer.querySelector('#villeSearch');
export const weatherIcone = document.getElementById("weatherIcone")
export const villeNome = document.getElementById("villeNome")
export const weatherStatus = document.getElementById("weatherStatus")
export const Humidité = document.getElementById("Humidité")
export const Vent = document.getElementById("Vent")
export const temperature = document.getElementById("temperature")
export const conseilleMssg = document.getElementById("conseille")




//local storage
function setLocalStorage(array){
    localStorage.setItem('data',JSON.stringify(array))
}
function getLocalStorage(){
    return JSON.parse(localStorage.getItem('data'));
}


//remplir les select de villes 


const cities = [
    "Casablanca",
    "Tangier",
    "Fès",
    "Marrakesh",
    "Sale",
    "Meknès",
    "Rabat",
    "Agadir",
    "Kenitra",
    "Tétouan",
    "Safi",
    "Taourirt",
    "Temara",
    "Laâyoune",
    "El Jadid",
    "Ait Melloul",
    "Béni Mellal",
    "Bouskoura",
    "Tiznit",
    "Mohammedia",
    "Khouribga",
    "Settat",
    "Berrechid",
    "Al Dakhla",
    "Nador",
    "Taza",
    "Inezgane",
    "Larache",
    "Al Khmissat",
    "Guelmim",
    "Ksar El Kebir",
    "Khénifra",
    "Skhirate",
    "Beni Yakhlef",
    "Sidi Yahya Zaer",
    "Ben Guerir",
    "Ait Ali",
    "My Drarga",
    "Lqoliaa",
    "El Kelaa des Srarhna",
    "Moulay Abdallah",
    "Tiflet",
    "Oulad Teïma",
    "Berkane",
    "Ain El Aouda",
    "Errachidia",
    "Al Fqih Ben Çalah",
    "Ad Darwa",
    "Martil",
    "Sidi Slimane",
    "Oued Zem",
    "Sefrou",
    "Taroudant",
    "Essaouira",
    "Azrou",
    "Guercif",
    "Warzat",
    "Fnidq",
    "Tan-Tan",
    "Sidi Qacem",
    "M’diq",
    "Youssoufia",
    "Midalt",
    "Aïn Harrouda",
    "Souq Sebt Oulad Nemma",
    "Mehdya",
    "Ouezzane",
    "Semara",
    "Ait Ourir",
    "Oulad Tayeb",
    "Tit Mellil",
    "Sidi Bennour",
    "Temsia",
    "Biougra",
    "Al Hoceïma",
    "Qasbat Tadla",
    "Aziylal",
    "Boujad",
    "Al Aaroui",
    "Mrirt",
    "Tineghir",
    "Bouknadel",
    "Cabo Bojador",
    "Zagora",
    "Azemmour",
    "El Hajeb",
    "Jerada",
    "El Aïoun",
    "Tameslouht",
    "Sidi Yahia El Gharb",
    "Chichaoua",
    "Al ’Attawia",
    "Tabount",
    "Zaïo",
    "Aguelmous",
    "Asilah",
    "Imzouren",
    "Mediouna",
    "Demnat",
    "Aïn Taoujdat",
    "Sidi Smai’il",
    "Moulay Bousselham",
    "Mechraa Bel Ksiri",
    "Souk et Tnine Jorf el Mellah",
    "Zeghanghane",
    "Oulad Barhil",
    "Bir Jdid",
    "Bou Arfa",
    "Tahannawt",
    "Arfoud",
    "Tahla",
    "Missour",
    "Sidi Lmokhtar",
    "Douar Toulal",
    "Oulad Yaïch",
    "Zawyat ech Cheïkh",
    "Imi-n-Tanout",
    "Sebt Gzoula",
    "Tifariti"
];


//add cities to page
cities.forEach((item) => {
    let option = document.createElement('option');
    option.value = item;
    option.textContent = item;
    meteoInput.appendChild(option);
})


villeSearch.addEventListener('click', async () => {
    spanError.textContent = "";
    if (meteoInput.value.length > 0) {
        let ville = await bringLogLatCity(meteoInput.value.trim());

        const params = {
            latitude: ville.latitude,
            longitude: ville.longitude,
            current: ["weather_code", "wind_speed_10m", "temperature_2m", "relative_humidity_2m", "rain"],
        };
        let weather = await bringwheatherData(params);

        addWhetherInfosAndConseilles(weather, meteoInput.value)

    } else {
        spanError.textContent = "entrer le ville first";
        spanError.style = "color:red;";


    }
})








//partie des functions de close open aside and close open header 

closeAside.addEventListener('click', (e) => {


    if (e.target.tagName == "BUTTON" || e.target.tagName == "I") {
        aside.className = "hidden ";
        header.className = "header2"
        // bodi.className = "bodyAfterCloseAside";
    }


})

openAside.addEventListener('click', (e) => {

    if (e.target.tagName == "BUTTON" || e.target.tagName == "I") {
        aside.className = "aside";
        header.className = "hidden"
        // bodi.className = "body";
    }

})



//open form
ajoutPlante.addEventListener('click', () => {
    formAjoutPlanteContainer.className = "ajoutFormContainer";
    // aside.className = "hidden ";
    // header.className = "header2"
    // bodi.className = "bodyAfterCloseAside";
    // main.classList.add("opcity")
})
//close form
anullerForm.addEventListener('click', (e) => {
    e.preventDefault();
    formAjoutPlanteContainer.className = "ajoutFormContainerNon";
})
closeForm.addEventListener('click', (e) => {
    e.preventDefault();
    formAjoutPlanteContainer.className = "ajoutFormContainerNon";
})



//modify Kpis in page

function modifierLsInfosonpage(tab) {
    info1.textContent = tab.length;
    info4.textContent = "Notre inventaire (" + tab.length + ")";
    let stock = 0;
    let totalprix = 0;
    tab.forEach(item => {
        stock += Number(item.quantity);
    })
    tab.forEach(item => {
        totalprix += Number(item.quantity * item.price);
    })
    info2.textContent = stock;
    info3.textContent = totalprix + " DH";
}



//remplir les select dans le formulire ajouter

function addExpositionToSelect(tab) {

    let tableau = [];

    tab.forEach(item => {
        if (!tableau.includes(item.exposition)) {
            tableau.push(item.exposition)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        exposition.append(option);
    })
}


function addCategoryToSelect(tab) {

    let tableau = [];
    
    tab.forEach(item => {
        if (!tableau.includes(item.category)) {
            tableau.push(item.category)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        category.append(option);
    })
}


function addWateringToSelect(tab) {

    let tableau = [];
    tab.forEach(item => {
        if (!tableau.includes(item.watering)) {
            tableau.push(item.watering)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        watering.appendChild(option);
    })
}




//remplir les select dans le formulire modifier

function addExpositionToSelectModifier(tab) {

    let tableau = [];
    tab.forEach(item => {
        if (!tableau.includes(item.exposition)) {
            tableau.push(item.exposition)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        expositionModify.append(option);
    })
}

function addCategoryToSelectModifier(tab) {

    let tableau = [];
    tab.forEach(item => {
        if (!tableau.includes(item.category)) {
            tableau.push(item.category)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        categoryPlantModify.append(option);
    })
}

function addWateringToSelectModifier(tab) {

    let tableau = [];
    tab.forEach(item => {
        if (!tableau.includes(item.watering)) {
            tableau.push(item.watering)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        wateringModify.appendChild(option);
    })
}

//verifier les champs dans le formilaire ajouter
let nameisvalid = false;

let spanname = document.createElement('span');
spanname.style = "color:red"
namePlant.addEventListener('input', () => {
    let regexName = /^[A-Za-z]{4,}$/;
    if (!regexName.test(namePlant.value)) {
        spanname.textContent = "entrer le nom plus de 3 characters"
        namePlant.parentElement.append(spanname)
        nameisvalid = false;
    } else {
        spanname.textContent = "";
        nameisvalid = true;
    }
})

let SCnameisvalid = false;

let spannameSc = document.createElement('span');
spannameSc.style = "color:red"
scientificName.addEventListener('input', () => {
    let regexScName = /^[A-Za-z]{4,}$/;
    if (!regexScName.test(scientificName.value)) {
        spannameSc.textContent = "entrer le sientific nom plus de 3 characters"
        scientificName.parentElement.append(spannameSc)
        SCnameisvalid = false;
    } else {
        spannameSc.textContent = "";
        SCnameisvalid = true;
    }
})

let priceisvalid = false;

let spanPrice = document.createElement('span');
spanPrice.style = "color:red"
price.addEventListener('input', () => {
    let regexPrice = /^(0\.[1-9][0-9]*|[1-9][0-9]*(\.[0-9]+)?)$/
    if (!regexPrice.test(price.value)) {
        spanPrice.textContent = "entrer un price nombre et plus de 0"
        price.parentElement.append(spanPrice);
        priceisvalid = false;
    } else {
        spanPrice.textContent = "";
        priceisvalid = true;
    }
})

let Quantityisvalid = false;

let spanQuant = document.createElement('span');
spanQuant.style = "color:red"
quantity.addEventListener('input', () => {
    let RegexQuantity = /^[1-9][0-9]*$/;
    if (!RegexQuantity.test(quantity.value)) {
        spanQuant.textContent = "entrer un quantity nombre et plus de 0"
        quantity.parentElement.append(spanQuant)
        Quantityisvalid = false;
    } else {
        spanQuant.textContent = ""
        Quantityisvalid = true;
    }
})

let Categorieisvalid = false;

let spanCategory = document.createElement('span');
spanCategory.style = "color:red"
category.addEventListener('change', () => {
    let regexCategorie = /^[1-9][0-9]*$/
    if (!regexCategorie.test(category.value.length)) {
        spanCategory.textContent = "choisir un chois first"
        category.parentElement.append(spanCategory)
        Categorieisvalid = false;
    } else {
        spanCategory.textContent = ""
        Categorieisvalid = true;
    }
})

let Expoisvalid = false;

let spanExposition = document.createElement('span');
spanExposition.style = "color:red"
exposition.addEventListener('change', () => {
    let regexExpo = /^[1-9][0-9]*$/
    if (!regexExpo.test(exposition.value.length)) {
        spanExposition.textContent = "choisir un chois first"
        exposition.parentElement.append(spanExposition);
        Expoisvalid = false;
    } else {
        spanExposition.textContent = ""
        Expoisvalid = true;
    }
})

let Whaterisvalid = false;

let spanWhatering = document.createElement('span');
spanWhatering.style = "color:red"
watering.addEventListener('change', () => {
    let regexWhater = /^[1-9][0-9]*$/
    if (!regexWhater.test(watering.value.length)) {
        spanWhatering.textContent = "choisir un chois first"
        watering.parentElement.append(spanWhatering);
        Whaterisvalid = false;
    } else {
        spanWhatering.textContent = ""
        Whaterisvalid = true;
    }
})

let Imageisvalid = false;

let spanImage = document.createElement('span');
spanImage.style = "color:red"
image.addEventListener('input', () => {
    const regex = /^https?:\/\//i;
    imageDisplay.innerHTML = ""
    if (!regex.test(image.value)) {
        spanImage.textContent = "the URL is ancorect"
        image.parentElement.append(spanImage);
        Imageisvalid = false;

    } else {
        spanImage.textContent = "";
        imageDisplay.innerHTML = `<img src="${image.value}" alt="" style="height: 70%;width: 50%;border-radius: 30px;">`;
        Imageisvalid = true;
    }
})


//verifier les champs dans le formilaire modifier


let nameModisvalid = false;



namePlantModify.addEventListener('input', () => {
    let regexName = /^[A-Za-z]{4,}$/;
    if (!regexName.test(namePlantModify.value)) {
        spanname.textContent = "entrer le nom plus de 3 characters"
        namePlantModify.parentElement.append(spanname)
        nameModisvalid = false;
    } else {
        spanname.textContent = "";
        nameModisvalid = true;
    }
})


let SCnameModisvalid = false;
let scientificNameModify = document.getElementById("scientificNameModify");

scientificNameModify.addEventListener('input', () => {
    let regexScName = /^[A-Za-z]{4,}$/;
    if (!regexScName.test(scientificNameModify.value)) {
        spannameSc.textContent = "entrer le sientific nom plus de 3 characters"
        scientificNameModify.parentElement.append(spannameSc)
        SCnameModisvalid = false;
    } else {
        spannameSc.textContent = "";
        SCnameModisvalid = true;
    }
})

let priceModisvalid = false;


priceModify.addEventListener('input', () => {
    let regexPrice = /^(0\.[1-9][0-9]*|[1-9][0-9]*(\.[0-9]+)?)$/
    if (!regexPrice.test(priceModify.value)) {
        spanPrice.textContent = "entrer un price nombre et plus de 0"
        priceModify.parentElement.append(spanPrice);
        priceModisvalid = false;
    } else {
        spanPrice.textContent = "";
        priceModisvalid = true;
    }
})

let QuantityModisvalid = false;


quantityModify.addEventListener('input', () => {
    let RegexQuantity = /^[1-9][0-9]*$/;
    if (!RegexQuantity.test(quantityModify.value)) {
        spanQuant.textContent = "entrer un quantity nombre et plus de 0"
        quantityModify.parentElement.append(spanQuant)
        QuantityModisvalid = false;
    } else {
        spanQuant.textContent = ""
        QuantityModisvalid = true;
    }
})

let CategorieModisvalid = false;


categoryPlantModify.addEventListener('change', () => {
    let regexCategorie = /^[1-9][0-9]*$/
    if (!regexCategorie.test(categoryPlantModify.value.length)) {
        spanCategory.textContent = "choisir un chois first"
        categoryPlantModify.parentElement.append(spanCategory)
        CategorieModisvalid = false;
    } else {
        spanCategory.textContent = ""
        CategorieModisvalid = true;
    }
})

let ExpoisModvalid = false;


expositionModify.addEventListener('change', () => {
    let regexExpo = /^[1-9][0-9]*$/
    if (!regexExpo.test(expositionModify.value.length)) {
        spanExposition.textContent = "choisir un chois first"
        expositionModify.parentElement.append(spanExposition);
        ExpoisModvalid = false;
    } else {
        spanExposition.textContent = ""
        ExpoisModvalid = true;
    }
})

let WhaterModisvalid = false;


wateringModify.addEventListener('change', () => {
    let regexWhater = /^[1-9][0-9]*$/
    if (!regexWhater.test(wateringModify.value.length)) {
        spanWhatering.textContent = "choisir un chois first"
        wateringModify.parentElement.append(spanWhatering);
        WhaterModisvalid = false;
    } else {
        spanWhatering.textContent = ""
        WhaterModisvalid = true;
    }
})

let ImageModisvalid = false;


imageModify.addEventListener('input', () => {
    const regex = /^https?:\/\//i;
    imageDisplay.innerHTML = ""
    if (!regex.test(imageModify.value)) {
        spanImage.textContent = "the URL is ancorect"
        imageModify.parentElement.append(spanImage);
        ImageModisvalid = false;

    } else {
        spanImage.textContent = "";
        imageDisplay.innerHTML = `<img src="${image.value}" alt="" style="height: 70%;width: 50%;border-radius: 30px;">`;
        ImageModisvalid = true;
    }
})


// search && filter && sort

// function SearchParNmaeOrCategory(tab) {


//     SearchInput.addEventListener('input', () => {
//         let filterTable = [];
//         let value = SearchInput.value.toLowerCase();

//         if (!(value.trim() == 0)) {
//             tab.forEach(() => {


//                 filterTable = tab.filter(item => item.name.toLowerCase().includes(value.trim()) || item.category.toLowerCase().includes(value.trim()) || item.scientificName.toLowerCase().includes(value.trim()))
//             });
//             console.log(filterTable)
//             afficherCartes(filterTable);
//         } else {
//             afficherCartes(tab);
//         }
//     })

// }

// function selectParCategories(tab) {
//     SelectionProduct.addEventListener('change', () => {
//         let filterTable = [];
//         let value = SelectionProduct.value.toLowerCase();
//         if (value != "all categories") {
//             tab.forEach(() => {
//                 filterTable = tab.filter(item => item.category.toLowerCase().includes(value.trim()))
//             })
//             afficherCartes(filterTable);
//         } else {
//             afficherCartes(tab);
//         }

//     })
// }

function Sort(tab) {
    sorts.addEventListener('change', () => {
        let sortTab = [];

        if (sorts.value == "Name: A-Z") {

            sortTab = tab.sort((a, b) => a.name.localeCompare(b.name))
            afficherCartes(sortTab);
        }
        else if (sorts.value == "Prix :Croissant") {
            sortTab = tab.sort((a, b) => a.price - b.price)
            afficherCartes(sortTab);
        }
        else if (sorts.value == "Prix :Decroissant") {
            sortTab = tab.sort((a, b) => b.price - a.price)
            afficherCartes(sortTab);
        }
        else if (sorts.value == "Stock") {
            sortTab = tab.sort((a, b) => a.quantity - b.quantity)
            afficherCartes(sortTab);
        }
    })
}



//filter par vcategorie et recherche par nom orScNom
function filters(tab) {

    function appliqueFilter() {
        let valueInput = SearchInput.value.toLowerCase();
        let valueFilter = SelectionProduct.value.toLowerCase();

        let tabFiltrer = tab.filter((item) => {
            let searchedName =
                item.name.toLowerCase().includes(valueInput.trim()) ||
                item.category.toLowerCase().includes(valueInput.trim()) ||
                item.scientificName.toLowerCase().includes(valueInput.trim());
            let categorieSearched =
                valueFilter == "all categories" ||
                item.category.toLowerCase() === valueFilter;

            return searchedName && categorieSearched;


        })
        afficherCartes(tabFiltrer);
        modifierLsInfosonpage(tabFiltrer);
    }

    SearchInput.addEventListener('input', () => {
        appliqueFilter();
    })
    SelectionProduct.addEventListener('change', () => {
        appliqueFilter();
    })

}


//modifer
let currentId = null;

function RemplirModifyformChamps(array, id) {
    let index = array.findIndex(item => item.id == id);
    console.log(index);
    let name = formmodifierContanair.querySelector('input[name="name"]').value = array[index].name;
    let scientificName = formmodifierContanair.querySelector('input[name="scientificName"]').value = array[index].scientificName;
    let category = formmodifierContanair.querySelector('select[name="category"]').value = array[index].category;
    let exposition = formmodifierContanair.querySelector('select[name="exposition"]').value = array[index].exposition;
    let watering = formmodifierContanair.querySelector('select[name="watering"]').value = array[index].watering;
    let quantity = formmodifierContanair.querySelector('input[name="quantity"]').value = array[index].quantity;
    let price = formmodifierContanair.querySelector('input[name="price"]').value = array[index].price;
    let image = formmodifierContanair.querySelector('input[name="image"]').value = array[index].image;
 
}

function modifier(array) {
    cartContainer.addEventListener('click', (e) => {
        
        const btn = e.target.closest('button');
        if (!btn) return; 
        const id = btn.closest('.buttonContainer').dataset.id;

        if ((btn.tagName == "BUTTON" || btn.tagName == "I") && btn.className.includes("modifier")) {
            currentId = id;
            formmodifierContanair.className = "formmodifierContanair";
            RemplirModifyformChamps(array, id);

        }
    })

}

formmodifierContanair.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return; 
        e.preventDefault()
        
        if (btn.textContent.trim() == "modifier") {
            const plante = data.find(p => p.id == currentId);
            let fd = new FormData(formModifier);
            let objet = Object.fromEntries(fd);
            plante.id = currentId;
            plante.name = objet.name;
            plante.scientificName = objet.scientificName;
            plante.category = objet.category;
            plante.exposition = objet.exposition;
            plante.watering = objet.watering;
            plante.quantity = Number(objet.quantity);
            plante.price = Number(objet.price);
            plante.image = objet.image;
            setLocalStorage(data);
            afficherCartes(data)
            
            formmodifierContanair.className = "formmodifierContanairNon";
            modifierLsInfosonpage(data)
        }
        if ((btn.tagName== "BUTTON" || btn.tagName == "I") && btn.textContent != "modifier") {
           
            formmodifierContanair.className = "formmodifierContanairNon";
        }



})




//supprimer
function supprimer(array) {
    cartContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return; 
        const id = btn.closest('.buttonContainer').dataset.id;
        
        if ((btn.tagName == "BUTTON" || btn.tagName == "I") && btn.className.includes("supprimer")) {
            let index = array.findIndex(item => item.id == id);
            if (index !== -1) {
                array.splice(index, 1);
                setLocalStorage(array);
            }

            afficherCartes(array);
            modifierLsInfosonpage(array)


        }
    })

}


//add plante to the array
let errorSpan = document.createElement('span');
let a = 121;
errorSpan.style = "color:red";

function submitform(array) {

    buttonAjoutPlante.addEventListener('click', (e) => {

        e.preventDefault()
        if (nameisvalid && SCnameisvalid && priceisvalid && Quantityisvalid && Categorieisvalid && Expoisvalid && Whaterisvalid && Imageisvalid) {
            const fd = new FormData(formAjoutPlante);
            const obj = Object.fromEntries(fd);
            let objet = {
                id: "plt-" + a,
                name: obj.name,
                scientificName: obj.scientificName,
                category: obj.category,
                exposition: obj.exposition,
                watering: obj.watering,
                quantity: obj.quantity,
                price: obj.price,
                image: obj.image

            }
            array.push(objet);
            setLocalStorage(array);
            afficherCartes(array);
            errorSpan.textContent = ""
            Swal.fire({
                title: "Plante ajouter avec succes",
                icon: "success",
                draggable: true
            });
            a++;
            modifierLsInfosonpage(array)

        } else {
            errorSpan.textContent = "vous n'east pas remplir toutes les champs"
            formAjoutPlante.append(errorSpan)
        }
    })

}




async function init() {
    let dataStored = getLocalStorage();

    if (dataStored !== null) {
        data = dataStored;

    } else {
        let response = await bringDataForCards();

        data = response.plants;

        setLocalStorage(data);
    }


    afficherCartes(dataStored);
    addCtegoriesToSelect(dataStored);
    modifierLsInfosonpage(dataStored)

    addCategoryToSelect(dataStored)
    addExpositionToSelect(dataStored);
    addWateringToSelect(dataStored)

    addCategoryToSelectModifier(dataStored);
    addExpositionToSelectModifier(dataStored);
    addWateringToSelectModifier(dataStored);

    Sort(dataStored);
    filters(dataStored);

    modifier(dataStored);
    supprimer(dataStored);
    submitform(dataStored);


}
init();







//afficher la date 

const dateAffichage = document.getElementById("date");
let now = new Date();
dateAffichage.textContent = now.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});





resetFilters.addEventListener('click',()=>{
    SelectionProduct.value="All Categories";
    SearchInput.value="";
    afficherCartes(data);
    modifierLsInfosonpage(data);
})