//partie de lexport

import {bringDataForCards} from './api.js';
import {afficherCartes,addCtegoriesToSelect} from './ui.js';



//partie de la declaration des variables

export const cartContainer = document.getElementById("cartContainer");
export const SelectionProduct= document.getElementById("SelectionProduct");











//partie des functions


let data =[];




async function init(){
    data =await bringDataForCards();
    console.log(data);
    afficherCartes(data.plants);
    addCtegoriesToSelect(data.plants);
}
init();