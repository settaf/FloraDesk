
import { cartContainer, weatherIcone, villeNome, weatherStatus, Humidité, Vent, temperature, conseilleMssg } from './script.js';
import { SelectionProduct } from './script.js';








export function afficherCartes(tab) {
    cartContainer.innerHTML = "";

    tab.forEach(item => {
        cartContainer.innerHTML += `<div style="min-width: 50px;max-width:300px ;background-color: white; border-radius: 10px;" class="border">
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
        SelectionProduct.appendChild(option);
    })


}






// controler weather
const weatherCodes = {
    0: { texte: "Ciel dégagé", icone: "☀️" },
    1: { texte: "Plutôt dégagé", icone: "🌤️" },
    2: { texte: "Partiellement nuageux", icone: "⛅" },
    3: { texte: "Couvert", icone: "☁️" },
    45: { texte: "Brouillard", icone: "🌫️" },
    48: { texte: "Brouillard givrant", icone: "🌫️" },
    51: { texte: "Bruine légère", icone: "🌦️" },
    53: { texte: "Bruine modérée", icone: "🌦️" },
    55: { texte: "Bruine forte", icone: "🌦️" },
    56: { texte: "Bruine verglaçante légère", icone: "🌧️" },
    57: { texte: "Bruine verglaçante forte", icone: "🌧️" },
    61: { texte: "Pluie légère", icone: "🌧️" },
    63: { texte: "Pluie modérée", icone: "🌧️" },
    65: { texte: "Pluie forte", icone: "🌧️" },
    66: { texte: "Pluie verglaçante légère", icone: "🌧️" },
    67: { texte: "Pluie verglaçante forte", icone: "🌧️" },
    71: { texte: "Neige légère", icone: "🌨️" },
    73: { texte: "Neige modérée", icone: "🌨️" },
    75: { texte: "Neige forte", icone: "❄️" },
    77: { texte: "Grains de neige", icone: "❄️" },
    80: { texte: "Averses légères", icone: "🌦️" },
    81: { texte: "Averses modérées", icone: "🌧️" },
    82: { texte: "Averses violentes", icone: "⛈️" },
    85: { texte: "Averses de neige légères", icone: "🌨️" },
    86: { texte: "Averses de neige fortes", icone: "❄️" },
    95: { texte: "Orage", icone: "⛈️" },
    96: { texte: "Orage avec grêle légère", icone: "⛈️" },
    99: { texte: "Orage avec grêle forte", icone: "⛈️" }
};

export function addWhetherInfosAndConseilles(obj, param) {

    villeNome.textContent = param + ", Maroc";

    Humidité.textContent = obj.relative_humidity_2m + "%";

    Vent.textContent = obj.wind_speed_10m + " km/h";

    temperature.textContent = obj.temperature_2m + "°C";

    pluie.textContent = obj.rain + " mm";

    weatherStatus.textContent =
        weatherCodes[obj.weather_code]?.texte || "Status unknown";

    weatherIcone.textContent =
        weatherCodes[obj.weather_code]?.icone || "☀️";


    conseilleMssg.textContent = "Conditions normales : entretien habituel";

    conseilleMssg.style.color = "black";

    if (obj.weather_code >= 95) {

        conseilleMssg.textContent =
            "Orage : protéger vos plantes et rester à l'abri";

        conseilleMssg.style.color = "orange";

    }
    else if (obj.rain > 0) {

        conseilleMssg.textContent =
            "Risque de pluie : réduire l'arrosage extérieur";

        conseilleMssg.style.color = "gray";

    }
    else if (obj.wind_speed_10m > 40) {

        conseilleMssg.textContent =
            "Vent fort : protéger les plantes sensibles";

        conseilleMssg.style.color = "gray";

    }
    else if (obj.temperature_2m > 37) {

        conseilleMssg.textContent =
            "Forte chaleur : surveiller l'hydratation";

        conseilleMssg.style.color = "orange";

    }
    else if (obj.temperature_2m < 5) {

        conseilleMssg.textContent =
            "Froid : protéger les plantes sensibles";

        conseilleMssg.style.color = "blue";

    }

}