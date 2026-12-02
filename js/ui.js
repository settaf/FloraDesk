
import {cartContainer , formmodifierContanair,formModifier} from './script.js';
import {SelectionProduct} from './script.js';








export function afficherCartes(tab){
    cartContainer.innerHTML="";
    
    tab.forEach(item => {
        cartContainer.innerHTML+=`<div style="min-width: 50px;max-width:300px ;background-color: white; border-radius: 10px;" class="border">
                    <div style="width: 100%;position:relative" >
                        <div style="width: 100%;height: 100%;">
                            <img src="${item.image}" alt="${item.name}" style="border-radius: 10px;height:200px;width:100%">
                        </div>
                        <span style="position: absolute;z-index: 10;top:10px;left: 10px;height: 30px;padding: 5px;background-color: #22C55E;color:white;border-radius:20px;display:flex;justify-content:center;align-items:center">${item.category}</span>
                        
                    </div>
                    <div style="padding: 10px;">
                        <div class="display_flex_space_between">
                            <div>
                                <strong>${item.name}</strong>
                                <p class="p_margin_x gray_color">${item.scientificName}</p>
                            </div>  
                            <strong>${item.price} DH</strong>       
                        </div>
                        <div class="display_flex_space_between">
                            <p class="gray_color">Exposition</p>
                            <p class="gray_color">${item.exposition}</p>
                        </div>
                        <div class="display_flex_space_between">
                            <div class=" display_flex" style="height: 30px;padding: 5px; background-color: rgb(244, 238, 227);justify-content: center;border-radius: 20px;">${item.quantity} en stock</div>
                            <div data-id="${item.id}" class="buttonContainer">
                                <button style="background-color: white;border: 1px solid green;" class="modifier"><i class="ph ph-pencil-simple siz_20_px modifier"></i></button>
                                <button style="background-color: white; border : 1px solid red;" class="supprimer"><i class="ph ph-trash siz_20_px supprimer" ></i></button>
                            </div>

                        </div>
                    </div>
                </div>`
    });
}


export function addCtegoriesToSelect(tab) {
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
        SelectionProduct.appendChild(option);
    })
    

}

//complete de function modifier de fichier script.js

export function modifierCarte(array,id){
    let index=array.findIndex(item=>item.id==id);
    console.log(index)
    let name=formmodifierContanair.querySelector('input[name="name"]').value=array[index].name;
    let scientificName=formmodifierContanair.querySelector('input[name="scientificName"]').value=array[index].scientificName;
    let category=formmodifierContanair.querySelector('select[name="category"]').value=array[index].category;
    let exposition=formmodifierContanair.querySelector('select[name="exposition"]').value=array[index].exposition;
    let watering=formmodifierContanair.querySelector('select[name="watering"]').value=array[index].watering;
    let quantity=formmodifierContanair.querySelector('input[name="quantity"]').value=array[index].quantity;
    let price=formmodifierContanair.querySelector('input[name="price"]').value=array[index].price;
    let image=formmodifierContanair.querySelector('input[name="image"]').value=array[index].image;

    formmodifierContanair.addEventListener('click',(e)=>{
        e.preventDefault()
        
        let textContentClicked = e.target.textContent;
        let tag=e.target.tagName;
        console.log(textContentClicked)
        if(tag=="BUTTON" && textContentClicked=="modifier"){
            let fd = new FormData(formModifier);
            let objet =Object.fromEntries(fd);
            array[index].id=id;
            array[index].name=objet.name;
            array[index].scientificName=objet.scientificName;
            array[index].category=objet.category;
            array[index].exposition=objet.exposition;
            array[index].watering=objet.watering;
            array[index].quantity=objet.quantity;
            array[index].price=objet.price;
            array[index].image=objet.image;
            afficherCartes(array)
            formmodifierContanair.className = "formmodifierContanairNon";
        }
        if((tag=="BUTTON" || tag=="I")&& textContentClicked!="modifier"){
            formmodifierContanair.className = "formmodifierContanairNon";
        }
        
        
        
    })

}
