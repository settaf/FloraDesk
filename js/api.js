
export async function bringDataForCards(){
    let response = await fetch("./plants.json");
    if(!response.ok){
        let probleme =await response.json();
        return;
    }
    let data =await response.json();
    return data;
}


export async function bringLogLatCity(param){
    let api=`https://geocoding-api.open-meteo.com/v1/search?name=${param}&count=1&format=json`;

    try{
        let responce = await fetch(api);
        if(!responce.ok){
            let probleme = await responce.json();
            return probleme;
        }
        let data = await responce.json();
        let results = data.results;
        let obj= {
           latitude : results[0].latitude,
           longitude : results[0].longitude
        }
        return obj;
    }catch(err){
        console.error(err.message);
    }
    
}

export async function bringwheatherData(params){
    const url = "https://api.open-meteo.com/v1/forecast";
    try{
        let responce = await axios.get(url,{params});
        let data = responce.data.current;
        
        return data;
       
       
    }catch(err){
        console.error(err);
    }

}
