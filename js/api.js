



export async function bringDataForCards(){
    let response = await fetch("./plants.json");
    if(!response.ok){
        let probleme =await response.json();
        return;
    }
    let data =await response.json();
    return data;
}