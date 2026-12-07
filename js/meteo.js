const meteoContainer = document.getElementById("meteoContainer");

const meteoInput = document.getElementById("villeSelect");
const villeSearch=document.getElementById("villeSearch")
const weatherIcone = document.getElementById("weatherIcone");
const villeNome = document.getElementById("villeNome");
const weatherStatus = document.getElementById("weatherStatus");
const Humidité = document.getElementById("Humidité");
const Vent = document.getElementById("Vent");
const temperature = document.getElementById("temperature");
const conseilleMssg = document.getElementById("conseille");
const pluie = document.getElementById("pluie");
const spanError = document.getElementById("spanError");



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

cities.forEach((item) => {
    let option = document.createElement('option');

    option.value = item;
    option.textContent = item;

    meteoInput.appendChild(option);
});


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


async function bringLogLatCity(param) {

    let api = `https://geocoding-api.open-meteo.com/v1/search?name=${param}&count=1&format=json`;

    try {

        let response = await fetch(api);

        if (!response.ok) {
            throw new Error("Erreur API Geocoding");
        }

        let data = await response.json();

        if (!data.results || data.results.length === 0) {
            throw new Error("Ville introuvable");
        }

        return {
            latitude: data.results[0].latitude,
            longitude: data.results[0].longitude
        };

    } catch (err) {
        console.error(err.message);
       
    }
}


async function bringwheatherData(params){
    const url = "https://api.open-meteo.com/v1/forecast";
    try{
        let responce = await axios.get(url,{params});
        let data = responce.data.current;
        
        return data;
       
       
    }catch(err){
        console.error(err);
    }

}

function addWhetherInfosAndConseilles(obj, param) {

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


function MostPriceValue(){
    Array.sort((a,b) => a.price - b.price).splice(0,3);
    return array
}