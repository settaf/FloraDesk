//partie de lexport

import { bringDataForCards } from './api.js';
import { afficherCartes, addCtegoriesToSelect, modifierCarte } from './ui.js';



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



console.log(exposition)


let data = [];




//partie des functions de close open aside and close open header 

closeAside.addEventListener('click', (e) => {


    if (e.target.tagName == "BUTTON" || e.target.tagName == "I") {
        console.log(e.target)
        aside.className = "hidden ";
        header.className = "header2"
        bodi.className = "bodyAfterCloseAside";
    }


})

openAside.addEventListener('click', (e) => {

    if (e.target.tagName == "BUTTON" || e.target.tagName == "I") {
        console.log(e.target)
        aside.className = "aside";
        header.className = "hidden"
        bodi.className = "body";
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









//remplir les select dans le formulire ajouter

function addExpositionToSelect(tab) {

    let tableau = [];
    console.log(tab)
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
    console.log(tab)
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
    console.log(tab)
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
    console.log(tab)
    tab.forEach(item => {
        if (!tableau.includes(item.exposition)) {
            tableau.push(item.exposition)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        expositionModifier.append(option);
    })
}

function addCategoryToSelectModifier(tab) {

    let tableau = [];
    console.log(tab)
    tab.forEach(item => {
        if (!tableau.includes(item.category)) {
            tableau.push(item.category)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        categoryPlantmodifier.append(option);
    })
}

function addWateringToSelectModifier(tab) {

    let tableau = [];
    console.log(tab)
    tab.forEach(item => {
        if (!tableau.includes(item.watering)) {
            tableau.push(item.watering)
        }

    })
    tableau.forEach((item) => {
        let option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        wateringModifier.appendChild(option);
    })
}


//verifier les champs dans le formilaire
let nameisvalid = false;

let spanname = document.createElement('span');
spanname.style = "color:red"
namePlant.addEventListener('input', () => {
    if (namePlant.value.trim().length <= 3) {
        spanname.textContent = "entrer le nom plus de 3 characters"
        namePlant.parentElement.append(spanname)
        nameisvalid = false;
        console.log(nameisvalid)
    } else {
        spanname.textContent = "";
        nameisvalid = true;
    }
})
console.log(nameisvalid)

let SCnameisvalid = false;

let spannameSc = document.createElement('span');
spannameSc.style = "color:red"
scientificName.addEventListener('input', () => {
    if (scientificName.value.trim().length <= 3) {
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
    if (price.value <= 0) {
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
    if (quantity.value <= 0) {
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
    if (category.value.length == 0) {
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
    if (exposition.value.length == 0) {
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
    if (watering.value.length == 0) {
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
    console.log(regex.test(image.value));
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











// search && filter && sort

function SearchParNmaeOrCategory(tab) {


    SearchInput.addEventListener('input', () => {
        let filterTable = [];
        let value = SearchInput.value.toLowerCase();

        if (!(value.trim() == 0)) {
            tab.forEach(() => {


                filterTable = tab.filter(item => item.name.toLowerCase().includes(value.trim()) || item.category.toLowerCase().includes(value.trim()) || item.scientificName.toLowerCase().includes(value.trim()))
            });
            console.log(filterTable)
            afficherCartes(filterTable);
        } else {
            afficherCartes(tab);
        }
    })

}

function selectParCategories(tab) {
    SelectionProduct.addEventListener('change', () => {
        let filterTable = [];
        let value = SelectionProduct.value.toLowerCase();
        if (value != "all categories") {
            tab.forEach(() => {
                filterTable = tab.filter(item => item.category.toLowerCase().includes(value.trim()))
            })
            afficherCartes(filterTable);
        } else {
            afficherCartes(tab);
        }

    })
}

function Sort(tab) {
    sorts.addEventListener('change', () => {
        let sortTab = [];
        console.log(tab);

        if (sorts.value == "Name: A-Z") {

            sortTab = tab.sort((a, b) => a.name.localeCompare(b.name))
            afficherCartes(sortTab);
        }
        else if (sorts.value == "Prix :Croissant") {
            // sortTab= tab.sort((a, b) => a.name.localeCompare(b.name))
            sortTab = tab.sort((a, b) => a.price - b.price)
            afficherCartes(sortTab);
        }
        else if (sorts.value == "Prix :Decroissant") {
            // sortTab= tab.sort((a, b) => a.name.localeCompare(b.name))
            sortTab = tab.sort((a, b) => b.price - a.price)
            afficherCartes(sortTab);
        }
        else if (sorts.value == "Stock") {
            // sortTab= tab.sort((a, b) => a.name.localeCompare(b.name))
            sortTab = tab.sort((a, b) => a.quantity - b.quantity)
            afficherCartes(sortTab);
        }
    })
}


//modifer
function modifier(array) {
    cartContainer.addEventListener('click', (e) => {
        let tagNameClicked = e.target.tagName;
        let textContentClicked = e.target.textContent;
        let classes = e.target.className;
        let parentdiv = e.target.closest('.buttonContainer');
        let id = parentdiv.dataset.id;
        console.log(id)
        if ((tagNameClicked == "BUTTON" || tagNameClicked == "I") && classes.includes("modifier")) {
            formmodifierContanair.className = "formmodifierContanair";
            modifierCarte(array, id);


        }
    })

}



//supprimer
function supprimer(array) {
    cartContainer.addEventListener('click', (e) => {
        let tagNameClicked = e.target.tagName;
        let textContentClicked = e.target.textContent;
        let classes = e.target.className;
        let parentdiv = e.target.closest('.buttonContainer');
        let id = parentdiv.dataset.id;
        console.log(id)
        if ((tagNameClicked == "BUTTON" || tagNameClicked == "I") && classes.includes("supprimer")) {
            array = array.filter(item => item.id != id);

            afficherCartes(array);


        }
    })

}


//add plante to the array
let errorSpan = document.createElement('span');
errorSpan.style = "color:red";

function submitform(array) {

    buttonAjoutPlante.addEventListener('click', (e) => {

        e.preventDefault()
        if (nameisvalid && SCnameisvalid && priceisvalid && Quantityisvalid && Categorieisvalid && Expoisvalid && Whaterisvalid && Imageisvalid) {
            const fd = new FormData(formAjoutPlante);
            const obj = Object.fromEntries(fd);
            let objet = {
                id: "plt-" + array.length,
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
            afficherCartes(array);
            errorSpan.textContent = ""
            Swal.fire({
                title: "Plante ajouter avec succes",
                icon: "success",
                draggable: true
            });

        } else {
            errorSpan.textContent = "vous n'east pas remplir toutes les champs"
            formAjoutPlante.append(errorSpan)
        }
    })

}




async function init() {
    data = await bringDataForCards();

    afficherCartes(data.plants);
    addCtegoriesToSelect(data.plants);
    SearchParNmaeOrCategory(data.plants);
    selectParCategories(data.plants);
    Sort(data.plants);


    addExpositionToSelect(data.plants);
    addCategoryToSelect(data.plants);
    addWateringToSelect(data.plants);

    addExpositionToSelectModifier(data.plants);
    addCategoryToSelectModifier(data.plants);
    addWateringToSelectModifier(data.plants);


    modifier(data.plants);
    supprimer(data.plants);
    submitform(data.plants);
    
}
init();