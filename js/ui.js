
import {cartContainer} from './script.js';
import {SelectionProduct} from './script.js';








export function afficherCartes(tab){
    cartContainer.innerHTML="";
    
    tab.forEach(item => {
        cartContainer.innerHTML+=`<div style="min-width: 50px;max-width:300px ;background-color: white; border-radius: 10px;" class="border">
                    <div style="width: 100%;position:relative">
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
                            <div>
                                <button style="background-color: white;border: 0;"><i class="ph ph-pencil-simple siz_20_px"></i></button>
                                <button style="background-color: white; border : 0;"><i class="ph ph-trash siz_20_px"></i></button>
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
    SelectionProduct.innerHTML="";
    tableau.forEach((item)=>{
        let option = document.createElement('option');
        option.value=item; 
        option.textContent=item;
        SelectionProduct.appendChild(option);
    })

}
