//partie de lexport

import { bringDataForCards } from './api.js';
import { afficherCartes, addCtegoriesToSelect } from './ui.js';



//partie de la declaration des variables

export const cartContainer = document.getElementById("cartContainer");
export const SelectionProduct = document.getElementById("SelectionProduct");
const SearchInput = document.getElementById("SearchInput");
const sorts = document.getElementById("sorts")








let data = [];

//partie des functions


function SearchParNmaeOrCategory(tab) {
    
    
    SearchInput.addEventListener('input', ()=>{
        let filterTable = [];
        let value = SearchInput.value.toLowerCase();
       
        if (!(value.trim() == 0)) {
            tab.forEach(() => {
                
                
                filterTable=tab.filter(item=> item.name.toLowerCase().includes(value.trim()) || item.category.toLowerCase().includes(value.trim()) || item.scientificName.toLowerCase().includes(value.trim()) )
            });
            console.log(filterTable)
            afficherCartes(filterTable);
        }else{
            afficherCartes(tab);
        }
    })

}

function selectParCategories(tab){
    SelectionProduct.addEventListener('change',()=>{
        let filterTable = [];
        let value = SelectionProduct.value.toLowerCase();
        if(value != "all categories"){
            tab.forEach(() => {
                filterTable=tab.filter(item=> item.category.toLowerCase().includes(value.trim()) )
            })
            afficherCartes(filterTable);
        }else{
            afficherCartes(tab);
        }

    })
}

function Sort(tab){
    sorts.addEventListener('change',()=>{
        let sortTab=[];
        console.log(tab);
        
        if(sorts.value == "Name: A-Z"){
            
            sortTab= tab.sort((a, b) => a.name.localeCompare(b.name) )
            afficherCartes(sortTab);
        }
        else if(sorts.value == "Prix :Croissant"){
            // sortTab= tab.sort((a, b) => a.name.localeCompare(b.name))
            sortTab= tab.sort((a, b) => a.price - b.price )
            afficherCartes(sortTab);
        }
        else if(sorts.value == "Prix :Decroissant"){
            // sortTab= tab.sort((a, b) => a.name.localeCompare(b.name))
            sortTab= tab.sort((a, b) => b.price - a.price )
            afficherCartes(sortTab);
        }
        else if(sorts.value == "Stock"){
            // sortTab= tab.sort((a, b) => a.name.localeCompare(b.name))
            sortTab= tab.sort((a, b) => a.quantity - b.quantity )
            afficherCartes(sortTab);
        }
    })
}




async function init() {
    data = await bringDataForCards();
    console.log(data);
    afficherCartes(data.plants);
    addCtegoriesToSelect(data.plants);
    SearchParNmaeOrCategory(data.plants);
    selectParCategories(data.plants);
    Sort(data.plants);
}
init();