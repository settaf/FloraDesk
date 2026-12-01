//partie de lexport

import { bringDataForCards } from './api.js';
import { afficherCartes, addCtegoriesToSelect } from './ui.js';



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









let data = [];

//partie des functions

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

ajoutPlante.addEventListener('click',()=>{
    formAjoutPlante.className="form";
    aside.className = "hidden ";
    header.className = "header2"
    bodi.className = "bodyAfterCloseAside";
    main.classList.add("opcity")
})

//remplir les select dans le formulire

function addExpositionToSelect(tab){
    let exposition = formAjoutPlante.querySelector('select[name="exposition"]')
    let tableau=[];
    console.log(tab)
    tab.forEach(item => {
        if(!tableau.includes(item.exposition)){
            tableau.push(item.exposition)
        }

    })
    tableau.forEach((item)=>{
        let option = document.createElement('option');
        option.value=item; 
        option.textContent=item;
        exposition.appendChild(option);
    })
}

function addCategoryToSelect(tab){
    let category = formAjoutPlante.querySelector('select[name="category"]')
    let tableau=[];
    console.log(tab)
    tab.forEach(item => {
        if(!tableau.includes(item.category)){
            tableau.push(item.category)
        }

    })
    tableau.forEach((item)=>{
        let option = document.createElement('option');
        option.value=item; 
        option.textContent=item;
        category.appendChild(option);
    })
}

function addWateringToSelect(tab){
    let watering = formAjoutPlante.querySelector('select[name="watering"]')
    let tableau=[];
    console.log(tab)
    tab.forEach(item => {
        if(!tableau.includes(item.watering)){
            tableau.push(item.watering)
        }

    })
    tableau.forEach((item)=>{
        let option = document.createElement('option');
        option.value=item; 
        option.textContent=item;
        watering.appendChild(option);
    })
}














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






async function init() {
    data = await bringDataForCards();
    
    afficherCartes(data.plants);
    addCtegoriesToSelect(data.plants);
    SearchParNmaeOrCategory(data.plants);
    selectParCategories(data.plants);
    Sort(data.plants);
    addExpositionToSelect(data.plants);
    addCategoryToSelect(data.plants);
    addWateringToSelect(data.plants)
}
init();