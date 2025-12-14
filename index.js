let div=document.createElement("div")
 function getData(){
    let input=document.getElementById("input");
    showWeather(input.value)
}
async function showWeather(city){
    const URL = 'https://open-weather13.p.rapidapi.com/city?city=Delhi&lang=EN';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '5766848dd1msheb43a1e2d093241p1e0d3cjsn7b3000e0c3a5',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(URL, options);
    if(!response.ok){
        throw new Error("somthing happened");
        
    }
	const result = await response.json();
	getWeather(result)
} catch (error) {
	console.log(error);
}
}
function getWeather(data){
    let div=document.getElementById("main")
    div.innerHTML=data.main.temp
}
